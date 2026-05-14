require('dotenv').config();
const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const mysql = require('mysql2/promise');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

const pool = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

app.use(express.static(path.join(__dirname)));

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'waitlist.html'));
});

app.post('/api/waitlist', async (req, res) => {
  const { name, email } = req.body;

  if (!name || !email) {
    return res.status(400).json({ error: 'Name and email are required' });
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({ error: 'Invalid email format' });
  }

  try {
    const conn = await pool.getConnection();

    const result = await conn.query(
      'INSERT INTO waitlist (name, email, created_at) VALUES (?, ?, NOW())',
      [name, email]
    );

    conn.release();

    res.status(201).json({
      success: true,
      message: 'Successfully added to waitlist',
      id: result[0].insertId
    });
  } catch (error) {
    console.error('Database error:', error);

    if (error.code === 'ER_DUP_ENTRY') {
      return res.status(409).json({ error: 'This email is already on the waitlist' });
    }

    res.status(500).json({ error: 'Failed to add to waitlist' });
  }
});

app.get('/api/waitlist', async (req, res) => {
  const adminKey = req.headers['x-admin-key'];
  if (adminKey !== process.env.ADMIN_KEY) {
    return res.status(401).json({ error: 'Unauthorized' });
  }

  try {
    const conn = await pool.getConnection();
    const [rows] = await conn.query('SELECT id, name, email, created_at FROM waitlist ORDER BY created_at DESC');
    conn.release();

    res.json(rows);
  } catch (error) {
    console.error('Database error:', error);
    res.status(500).json({ error: 'Failed to fetch waitlist' });
  }
});

app.listen(PORT, () => {
  console.log(`✓ Lytick backend running on http://localhost:${PORT}`);
  console.log(`✓ Database: ${process.env.DB_NAME} @ ${process.env.DB_HOST}`);
});
