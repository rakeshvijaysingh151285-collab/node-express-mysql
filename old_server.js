// server.js

const express = require('express');
const mysql = require('mysql2');
const app = express();

// Middleware to parse JSON bodies
app.use(express.json());

// MySQL connection
const db = mysql.createConnection({
  host: 'localhost', // Your MySQL host
  user: 'root',      // Your MySQL username
  password: '',      // Your MySQL password
  database: 'users_db' // The database you created
});

// Check MySQL connection
db.connect((err) => {
  if (err) {
    console.error('Database connection failed:', err.stack);
    return;
  }
  console.log('Connected to the database server.');
});

// API Routes

// GET request - Fetch all users
app.get('/api/users', (req, res) => {
  db.query('SELECT * FROM users', (err, results) => {
    if (err) {
      return res.status(500).json({ message: 'Error retrieving users' });
    }
    res.status(200).json(results);
  });
});

// GET request - Fetch a user by ID
app.get('/api/users/:id', (req, res) => {
  const { id } = req.params;
  db.query('SELECT * FROM users WHERE id = ?', [id], (err, results) => {
    if (err) {
      return res.status(500).json({ message: 'Error retrieving user' });
    }
    if (results.length === 0) {
      return res.status(404).json({ message: 'User not found' });
    }
    res.status(200).json(results[0]);
  });
});

// POST request - Add a new user
app.post('/api/users', (req, res) => {
  const { name, age } = req.body;
  const query = 'INSERT INTO users (name, age) VALUES (?, ?)';
  db.query(query, [name, age], (err, results) => {
    if (err) {
      return res.status(500).json({ message: 'Error adding user' });
    }
    const newUser = {
      id: results.insertId,
      name,
      age
    };
    res.status(201).json(newUser);
  });
});

// PUT request - Update a user by ID
app.put('/api/users/:id', (req, res) => {
  const { id } = req.params;
  const { name, age } = req.body;

  const query = 'UPDATE users SET name = ?, age = ? WHERE id = ?';
  db.query(query, [name, age, id], (err, results) => {
    if (err) {
      return res.status(500).json({ message: 'Error updating user' });
    }
    if (results.affectedRows === 0) {
      return res.status(404).json({ message: 'User not found' });
    }
    res.status(200).json({ message: 'User updated successfully' });
  });
});

// DELETE request - Delete a user by ID
app.delete('/api/users/:id', (req, res) => {
  const { id } = req.params;
  const query = 'DELETE FROM users WHERE id = ?';
  db.query(query, [id], (err, results) => {
    if (err) {
      return res.status(500).json({ message: 'Error deleting user' });
    }
    if (results.affectedRows === 0) {
      return res.status(404).json({ message: 'User not found' });
    }
    res.status(200).json({ message: 'User deleted successfully' });
  });
});

// Start the server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
