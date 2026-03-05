const express = require('express');
const pool = require('../db/db');
const { authenticateToken, requireRole } = require('../middleware/auth');
const router = express.Router();

// GET /api/admin/dashboard — Summary stats
router.get('/dashboard', authenticateToken, requireRole('admin'), async (req, res) => {
    try {
        const [students, companies, applications, placements] = await Promise.all([
            pool.query('SELECT COUNT(*) FROM students'),
            pool.query('SELECT COUNT(*) FROM companies WHERE is_approved = true'),
            pool.query('SELECT COUNT(*) FROM applications'),
            pool.query("SELECT COUNT(*) FROM placement_results WHERE selection_status = 'Selected'"),
        ]);
        res.json({
            total_students: parseInt(students.rows[0].count),
            total_companies: parseInt(companies.rows[0].count),
            total_applications: parseInt(applications.rows[0].count),
            total_placed: parseInt(placements.rows[0].count),
        });
    } catch (err) { res.status(500).json({ error: err.message }); }
});

// GET /api/admin/recruiters — All companies pending approval
router.get('/recruiters', authenticateToken, requireRole('admin'), async (req, res) => {
    try {
        const { rows } = await pool.query(`
      SELECT c.*, u.email FROM companies c
      LEFT JOIN users u ON u.user_id = c.user_id
      ORDER BY c.is_approved ASC, c.created_at DESC
    `);
        res.json(rows);
    } catch (err) { res.status(500).json({ error: err.message }); }
});

// PATCH /api/admin/recruiters/:id/approve — Approve or reject a company
router.patch('/recruiters/:id/approve', authenticateToken, requireRole('admin'), async (req, res) => {
    const { approved } = req.body;
    try {
        const { rows } = await pool.query(
            'UPDATE companies SET is_approved = $1 WHERE company_id = $2 RETURNING *',
            [approved, req.params.id]
        );
        res.json(rows[0]);
    } catch (err) { res.status(500).json({ error: err.message }); }
});

// GET /api/admin/students — All students with CGPA
router.get('/students', authenticateToken, requireRole('admin'), async (req, res) => {
    try {
        const { rows } = await pool.query(`
      SELECT s.student_id, s.usn, s.name, s.branch, s.backlogs, sc.cgpa, s.phone
      FROM students s JOIN student_cgpa sc ON s.student_id = sc.student_id
      ORDER BY sc.cgpa DESC
    `);
        res.json(rows);
    } catch (err) { res.status(500).json({ error: err.message }); }
});

module.exports = router;
