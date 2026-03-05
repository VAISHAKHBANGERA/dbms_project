const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const pool = require('../db/db');
const router = express.Router();

// POST /api/auth/register
router.post('/register', async (req, res) => {
    const { email, password, role, name, usn, branch } = req.body;
    try {
        const existing = await pool.query('SELECT * FROM users WHERE email = $1', [email]);
        if (existing.rows.length > 0) return res.status(409).json({ error: 'Email already registered.' });

        const hash = await bcrypt.hash(password, 10);
        const { rows } = await pool.query(
            'INSERT INTO users (email, password, role) VALUES ($1, $2, $3) RETURNING *',
            [email, hash, role]
        );
        const user = rows[0];

        // Create role-specific profile
        if (role === 'student') {
            await pool.query(
                'INSERT INTO students (user_id, usn, name, branch) VALUES ($1, $2, $3, $4)',
                [user.user_id, usn, name, branch]
            );
        } else if (role === 'recruiter') {
            await pool.query(
                'INSERT INTO companies (user_id, company_name, is_approved) VALUES ($1, $2, false)',
                [user.user_id, name]
            );
        }

        const token = jwt.sign(
            { userId: user.user_id, email: user.email, role: user.role },
            process.env.JWT_SECRET,
            { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
        );

        res.status(201).json({ token, user: { id: user.user_id, email: user.email, role: user.role, name } });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: err.message });
    }
});

// POST /api/auth/login
router.post('/login', async (req, res) => {
    const { email, password } = req.body;
    try {
        const { rows } = await pool.query('SELECT * FROM users WHERE email = $1', [email]);
        if (rows.length === 0) return res.status(404).json({ error: 'User not found.' });

        const user = rows[0];
        const valid = await bcrypt.compare(password, user.password);
        if (!valid) return res.status(401).json({ error: 'Invalid credentials.' });

        // Get profile name
        let name = email;
        if (user.role === 'student') {
            const s = await pool.query('SELECT name FROM students WHERE user_id = $1', [user.user_id]);
            if (s.rows.length > 0) name = s.rows[0].name;
        } else if (user.role === 'recruiter') {
            const c = await pool.query('SELECT company_name FROM companies WHERE user_id = $1', [user.user_id]);
            if (c.rows.length > 0) name = c.rows[0].company_name;
        } else {
            name = 'Admin';
        }

        const token = jwt.sign(
            { userId: user.user_id, email: user.email, role: user.role },
            process.env.JWT_SECRET,
            { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
        );

        res.json({ token, user: { id: user.user_id, email: user.email, role: user.role, name } });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;
