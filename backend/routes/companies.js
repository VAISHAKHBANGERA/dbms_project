const express = require('express');
const pool = require('../db/db');
const { authenticateToken, requireRole } = require('../middleware/auth');
const router = express.Router();

// GET /api/companies — Public: list all approved companies
router.get('/', async (req, res) => {
    try {
        const { sector, search } = req.query;
        let query = `
      SELECT c.*, ec.min_cgpa, ec.max_backlogs, ec.ctc_offered, ec.drive_date, ec.registration_deadline
      FROM companies c
      LEFT JOIN eligibility_criteria ec ON ec.company_id = c.company_id
      WHERE c.is_approved = true
    `;
        const params = [];
        if (sector) { params.push(sector); query += ` AND c.sector = $${params.length}`; }
        if (search) { params.push(`%${search}%`); query += ` AND (c.company_name ILIKE $${params.length} OR c.job_role ILIKE $${params.length})`; }
        query += ' ORDER BY c.company_name ASC';

        const { rows } = await pool.query(query, params);
        res.json(rows);
    } catch (err) { res.status(500).json({ error: err.message }); }
});

// GET /api/companies/:id
router.get('/:id', async (req, res) => {
    try {
        const { rows } = await pool.query(`
      SELECT c.*, ec.min_cgpa, ec.max_backlogs, ec.ctc_offered, ec.drive_date
      FROM companies c
      LEFT JOIN eligibility_criteria ec ON ec.company_id = c.company_id
      WHERE c.company_id = $1
    `, [req.params.id]);
        if (rows.length === 0) return res.status(404).json({ error: 'Company not found' });

        const branches = await pool.query(
            'SELECT branch FROM eligible_branches eb JOIN eligibility_criteria ec ON eb.criteria_id = ec.criteria_id WHERE ec.company_id = $1',
            [req.params.id]
        );
        res.json({ ...rows[0], eligible_branches: branches.rows.map(b => b.branch) });
    } catch (err) { res.status(500).json({ error: err.message }); }
});

// POST /api/companies — Recruiter registers their company with eligibility criteria
router.post('/', authenticateToken, requireRole('recruiter'), async (req, res) => {
    const { company_name, job_role, sector, location, website, min_cgpa, max_backlogs, ctc_offered, drive_date, registration_deadline, eligible_branches } = req.body;
    const client = await pool.connect();
    try {
        await client.query('BEGIN');

        // Update or insert company
        const compRow = await client.query(
            'UPDATE companies SET company_name=$1, job_role=$2, sector=$3, location=$4, website=$5 WHERE user_id=$6 RETURNING *',
            [company_name, job_role, sector, location, website, req.user.userId]
        );
        const company = compRow.rows[0];

        // Upsert eligibility criteria
        const critRow = await client.query(`
      INSERT INTO eligibility_criteria (company_id, min_cgpa, max_backlogs, ctc_offered, drive_date, registration_deadline, job_role)
      VALUES ($1, $2, $3, $4, $5, $6, $7)
      ON CONFLICT (company_id) DO UPDATE SET
        min_cgpa=$2, max_backlogs=$3, ctc_offered=$4, drive_date=$5, registration_deadline=$6, job_role=$7
      RETURNING *
    `, [company.company_id, min_cgpa || 6.0, max_backlogs || 0, ctc_offered, drive_date, registration_deadline, job_role]);
        const criteria = critRow.rows[0];

        // Replace eligible branches
        await client.query('DELETE FROM eligible_branches WHERE criteria_id = $1', [criteria.criteria_id]);
        for (const branch of (eligible_branches || [])) {
            await client.query('INSERT INTO eligible_branches (criteria_id, branch) VALUES ($1, $2)', [criteria.criteria_id, branch]);
        }

        await client.query('COMMIT');
        res.status(201).json({ company, criteria, eligible_branches });
    } catch (err) {
        await client.query('ROLLBACK');
        res.status(500).json({ error: err.message });
    } finally { client.release(); }
});

// GET /api/companies/me — Recruiter's own company
router.get('/me/profile', authenticateToken, requireRole('recruiter'), async (req, res) => {
    try {
        const { rows } = await pool.query('SELECT * FROM companies WHERE user_id = $1', [req.user.userId]);
        if (rows.length === 0) return res.status(404).json({ error: 'Company profile not found' });
        res.json(rows[0]);
    } catch (err) { res.status(500).json({ error: err.message }); }
});

module.exports = router;
