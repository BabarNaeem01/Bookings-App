const express = require('express');
const cors = require('cors');
const mysql = require('mysql2/promise');
require('dotenv').config();

const app = express();
app.use(cors());

const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASS || '',
  database: process.env.DB_NAME || 'practice_db',
  port: Number(process.env.DB_PORT || 3306),
  waitForConnections: true,
  connectionLimit: 10,
});

app.get('/bookings', async (_req, res) => {
  try {
    const [rows] = await pool.query('SELECT guest_name, room_no, check_in FROM bookings');
    res.json(rows);
  } catch (err) {
    console.error('Error fetching bookings', err);
    res.status(500).json({ error: 'Database error' });
  }
});

const PORT = process.env.PORT || 4005;
app.listen(PORT, () => {
  console.log(`Bookings backend running on http://localhost:${PORT}`);
});
