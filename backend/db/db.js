const { Pool } = require('pg');
require('dotenv').config();

const pool = new Pool({
    host: process.env.DB_HOST || 'localhost',
    port: parseInt(process.env.DB_PORT) || 5432,
    database: process.env.DB_NAME || 'placement_portal',
    user: process.env.DB_USER || 'postgres',
    password: process.env.DB_PASSWORD || 'password',
});

pool.connect((err, client, release) => {
    if (err) {
        console.error('❌ DB Connection Error:', err.stack);
    } else {
        console.log('✅ PostgreSQL connected successfully.');
        release();
    }
});

module.exports = pool;
