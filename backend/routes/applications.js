const express = require('express');
const pool = require('../db/db');
const { authenticateToken, requireRole } = require('../middleware/auth');
const router = express.Router();

// POST /api/applications — Student applies to a company
router.post('/', authenticateToken, requireRole('student'), async (req, res) => {
    const { company_id } = req.body;
    try {
        const studentRes = await pool.query('SELECT * FROM students WHERE user_id = $1', [req.user.userId]);
        if (studentRes.rows.length === 0) return res.status(404).json({ error: 'Student profile not found' });
        const student = studentRes.rows[0];

        const { rows } = await pool.query(
            'INSERT INTO applications (student_id, company_id, application_date, status) VALUES ($1, $2, CURRENT_DATE, $3) RETURNING *',
            [student.student_id, company_id, 'Applied']
        );
        res.status(201).json(rows[0]);
    } catch (err) {
        if (err.code === '23505') return res.status(409).json({ error: 'You have already applied to this company.' });
        res.status(500).json({ error: err.message });
    }
});

// GET /api/applications/mine — Student's own applications
router.get('/mine', authenticateToken, requireRole('student'), async (req, res) => {
    try {
        const studentRes = await pool.query('SELECT student_id FROM students WHERE user_id = $1', [req.user.userId]);
        const { rows } = await pool.query(`
      SELECT a.*, c.company_name, c.job_role, c.sector
      FROM applications a
      JOIN companies c ON c.company_id = a.company_id
      WHERE a.student_id = $1
      ORDER BY a.application_date DESC
    `, [studentRes.rows[0].student_id]);
        res.json(rows);
    } catch (err) { res.status(500).json({ error: err.message }); }
});

// GET /api/applications/company — Recruiter sees applicants for their company
router.get('/company', authenticateToken, requireRole('recruiter'), async (req, res) => {
    try {
        const compRes = await pool.query('SELECT company_id FROM companies WHERE user_id = $1', [req.user.userId]);
        if (compRes.rows.length === 0) return res.status(404).json({ error: 'Company not found' });

        const { rows } = await pool.query(`
      SELECT a.*, s.name, s.usn, s.branch, sc.cgpa, s.resume_url, s.phone
      FROM applications a
      JOIN students s ON s.student_id = a.student_id
      JOIN student_cgpa sc ON sc.student_id = s.student_id
      WHERE a.company_id = $1
      ORDER BY sc.cgpa DESC
    `, [compRes.rows[0].company_id]);
        res.json(rows);
    } catch (err) { res.status(500).json({ error: err.message }); }
});

// PATCH /api/applications/:id/status — Recruiter updates application status
router.patch('/:id/status', authenticateToken, requireRole('recruiter', 'admin'), async (req, res) => {
    const { status } = req.body;
    const validStatuses = ['Applied', 'Shortlisted', 'Test Scheduled', 'Interview Scheduled', 'Selected', 'Rejected', 'On Hold'];
    if (!validStatuses.includes(status)) return res.status(400).json({ error: 'Invalid status' });

    try {
        const { rows } = await pool.query(
            'UPDATE applications SET status = $1 WHERE application_id = $2 RETURNING *',
            [status, req.params.id]
        );
        // If Selected, create/update placement result
        if (status === 'Selected') {
            const app = rows[0];
            const compInfo = await pool.query(
                'SELECT ec.ctc_offered FROM eligibility_criteria ec WHERE ec.company_id = $1',
                [app.company_id]
            );
            const ctc = compInfo.rows[0]?.ctc_offered || 0;
            await pool.query(`
        INSERT INTO placement_results (application_id, student_id, company_id, selection_status, ctc_offered)
        VALUES ($1,$2,$3,'Selected',$4)
        ON CONFLICT (application_id) DO UPDATE SET selection_status='Selected', ctc_offered=$4
      `, [app.application_id, app.student_id, app.company_id, ctc]);
        }
        res.json(rows[0]);
    } catch (err) { res.status(500).json({ error: err.message }); }
});

// GET /api/applications — Admin: all applications
router.get('/', authenticateToken, requireRole('admin'), async (req, res) => {
    try {
        const { rows } = await pool.query(`
      SELECT a.*, s.name AS student_name, s.usn, s.branch, sc.cgpa, c.company_name
      FROM applications a
      JOIN students s ON s.student_id = a.student_id
      JOIN student_cgpa sc ON sc.student_id = s.student_id
      JOIN companies c ON c.company_id = a.company_id
      ORDER BY a.application_date DESC
    `);
        res.json(rows);
    } catch (err) { res.status(500).json({ error: err.message }); }
});

module.exports = router;
