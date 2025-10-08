// server.js
const express = require('express');
const cors = require('cors');
const db = require('./db');

const app = express();
const port = 3000;

// Middleware
app.use(cors()); // Allows requests from your frontend
app.use(express.json()); // Parses incoming JSON requests

// --- API ROUTES ---

// GET all products
app.get('/api/products', async (req, res) => {
  try {
    const { rows } = await db.query('SELECT * FROM products');
    res.json(rows);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

app.listen(port, () => {
  console.log(`🚀 Server running on http://localhost:${port}`);
});

// server.js

// GET a single product by ID
app.get('/api/products/:id', async (req, res) => {
  try {
    const { id } = req.params; // Get the ID from the URL parameter
    const { rows } = await db.query('SELECT * FROM products WHERE id = $1', [id]);

    if (rows.length === 0) {
      return res.status(404).json({ msg: 'Product not found' });
    }

    res.json(rows[0]); // Send back the single product object, not an array
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});