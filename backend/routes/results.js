const express = require('express');
const pool = require('../db/db');
const { authenticateToken, requireRole } = require('../middleware/auth');
const router = express.Router();

// GET /api/results/mine — Student placement results
router.get('/mine', authenticateToken, requireRole('student'), async (req, res) => {
    try {
        const { rows } = await pool.query(`
      SELECT pr.*, c.company_name, c.job_role, c.sector
      FROM placement_results pr
      JOIN students s ON s.student_id = pr.student_id
      JOIN companies c ON c.company_id = pr.company_id
      WHERE s.user_id = $1
      ORDER BY pr.offer_date DESC
    `, [req.user.userId]);
        res.json(rows);
    } catch (err) { res.status(500).json({ error: err.message }); }
});

// GET /api/results — Admin: all results
router.get('/', authenticateToken, requireRole('admin'), async (req, res) => {
    try {
        const { rows } = await pool.query(`
      SELECT pr.*, s.name AS student_name, s.usn, s.branch, c.company_name, c.sector
      FROM placement_results pr
      JOIN students s ON s.student_id = pr.student_id
      JOIN companies c ON c.company_id = pr.company_id
      WHERE pr.selection_status = 'Selected'
      ORDER BY pr.ctc_offered DESC
    `);
        res.json(rows);
    } catch (err) { res.status(500).json({ error: err.message }); }
});

module.exports = router;
