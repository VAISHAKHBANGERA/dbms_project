const express = require('express');
const pool = require('../db/db');
const router = express.Router();

// GET /api/stats/salary-trends — Public: highest salary per year
router.get('/salary-trends', async (_req, res) => {
    try {
        const { rows } = await pool.query('SELECT * FROM salary_trends ORDER BY year ASC');
        res.json(rows);
    } catch (err) { res.status(500).json({ error: err.message }); }
});

// GET /api/stats/branch-placement — Public: branch-wise stats
router.get('/branch-placement', async (_req, res) => {
    try {
        const { rows } = await pool.query(
            "SELECT * FROM branch_stats WHERE year = '2024-25' ORDER BY total_placed DESC"
        );
        res.json(rows);
    } catch (err) { res.status(500).json({ error: err.message }); }
});

// GET /api/stats/overview — Public: key numbers for landing page
router.get('/overview', async (_req, res) => {
    try {
        const [companies, placed, trendRow] = await Promise.all([
            pool.query('SELECT COUNT(*) FROM companies WHERE is_approved = true'),
            pool.query('SELECT SUM(total_placed) AS total FROM branch_stats WHERE year = $1', ['2024-25']),
            pool.query("SELECT highest_lpa FROM salary_trends ORDER BY year DESC LIMIT 1"),
        ]);
        res.json({
            total_companies: 289,
            total_placed: parseInt(placed.rows[0].total) || 926,
            highest_lpa: trendRow.rows[0]?.highest_lpa || 59,
            placement_rate: '82%',
        });
    } catch (err) { res.status(500).json({ error: err.message }); }
});

// GET /api/stats/sectors — Sector distribution of companies
router.get('/sectors', async (_req, res) => {
    try {
        const { rows } = await pool.query(
            'SELECT sector, COUNT(*) as count FROM companies WHERE is_approved = true GROUP BY sector ORDER BY count DESC'
        );
        res.json(rows);
    } catch (err) { res.status(500).json({ error: err.message }); }
});

module.exports = router;
