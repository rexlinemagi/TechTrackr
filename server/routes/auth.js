const express = require('express');
const db = require('../db');
const router = express.Router();

router.post('/register', async (req, res) => {
  try {
    const { username, email, password } = req.body;

    const checkUserSql = "SELECT * FROM users WHERE email = ? OR username = ?";
    const [existingUsers] = await db.query(checkUserSql, [email, username]);

    if (existingUsers.length > 0) {
      return res.status(400).json({ message: "Username or email already exists." });
    }

    const insertSql = "INSERT INTO users (username, email, password) VALUES (?, ?, ?)";
    await db.query(insertSql, [username, email, password]);
    res.status(201).json({ message: "User registered successfully!" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

router.post('/login', async (req, res) => {
  try {
    const { username, password } = req.body;
    const sql = "SELECT * FROM users WHERE username = ?";
    const [results] = await db.query(sql, [username]);

    if (results.length === 0) {
      return res.status(400).json({ message: "Wrong username or password." });
    }

    const user = results[0];
    if (user.password !== password) {
      return res.status(400).json({ message: "Wrong username or password." });
    }
    
    res.json({ message: "Login successful!", username: user.username });
    
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;