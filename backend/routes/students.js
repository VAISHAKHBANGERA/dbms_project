const express = require('express');
const pool = require('../db/db');
const { authenticateToken, requireRole } = require('../middleware/auth');
const router = express.Router();

// GET /api/students — Admin only
router.get('/', authenticateToken, requireRole('admin'), async (_req, res) => {
    try {
        const { rows } = await pool.query(`
      SELECT s.*, sc.cgpa
      FROM student_cgpa sc
      JOIN students s ON s.student_id = sc.student_id
      ORDER BY s.student_id DESC
    `);
        res.json(rows);
    } catch (err) { res.status(500).json({ error: err.message }); }
});

// GET /api/students/me — Own profile
router.get('/me', authenticateToken, requireRole('student'), async (req, res) => {
    try {
        const { rows } = await pool.query(
            'SELECT s.*, sc.cgpa FROM students s JOIN student_cgpa sc ON s.student_id = sc.student_id WHERE s.user_id = $1',
            [req.user.userId]
        );
        if (rows.length === 0) return res.status(404).json({ error: 'Student profile not found.' });
        res.json(rows[0]);
    } catch (err) { res.status(500).json({ error: err.message }); }
});

// GET /api/students/:id
router.get('/:id', authenticateToken, async (req, res) => {
    try {
        const { rows } = await pool.query(
            'SELECT s.*, sc.cgpa FROM students s JOIN student_cgpa sc ON s.student_id = sc.student_id WHERE s.student_id = $1',
            [req.params.id]
        );
        if (rows.length === 0) return res.status(404).json({ error: 'Student not found.' });
        res.json(rows[0]);
    } catch (err) { res.status(500).json({ error: err.message }); }
});

// PUT /api/students/me — Update own profile
router.put('/me', authenticateToken, requireRole('student'), async (req, res) => {
    const { name, phone, branch, backlogs, sem1, sem2, sem3, sem4, sem5, sem6, sem7, sem8, resume_url } = req.body;
    try {
        const { rows } = await pool.query(`
      UPDATE students SET
        name=$1, phone=$2, branch=$3, backlogs=$4,
        sem1=$5, sem2=$6, sem3=$7, sem4=$8,
        sem5=$9, sem6=$10, sem7=$11, sem8=$12,
        resume_url=$13
      WHERE user_id=$14
      RETURNING *
    `, [name, phone, branch, backlogs, sem1, sem2, sem3, sem4, sem5, sem6, sem7, sem8, resume_url, req.user.userId]);
        res.json(rows[0]);
    } catch (err) { res.status(500).json({ error: err.message }); }
});

// GET /api/students/me/eligible-jobs — Check eligibility against criteria
router.get('/me/eligible-jobs', authenticateToken, requireRole('student'), async (req, res) => {
    try {
        const { rows: [student] } = await pool.query(
            'SELECT s.*, sc.cgpa FROM students s JOIN student_cgpa sc ON s.student_id = sc.student_id WHERE s.user_id = $1',
            [req.user.userId]
        );
        if (!student) return res.status(404).json({ error: 'Profile not found' });

        const { rows } = await pool.query(`
      SELECT c.*, ec.min_cgpa, ec.max_backlogs, ec.ctc_offered, ec.drive_date, ec.registration_deadline
      FROM companies c
      JOIN eligibility_criteria ec ON ec.company_id = c.company_id
      JOIN eligible_branches eb ON eb.criteria_id = ec.criteria_id
      WHERE c.is_approved = true
        AND ec.min_cgpa <= $1
        AND ec.max_backlogs >= $2
        AND eb.branch = $3
    `, [student.cgpa, student.backlogs, student.branch]);

        res.json(rows);
    } catch (err) { res.status(500).json({ error: err.message }); }
});

module.exports = router;
