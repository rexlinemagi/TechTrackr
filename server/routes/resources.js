const express = require('express');
const router = express.Router();
const db = require('../db');

// GET UNIQUE CATEGORIES ---
router.get('/categories', async (req, res) => {
  try {
    const sql = "SELECT DISTINCT category FROM resources WHERE category IS NOT NULL AND category != ''";
    const [rows] = await db.query(sql);

    // Map rows to just an array of strings like ['tutorial', 'video']
    const categories = rows.map(row => row.category).sort();
    
    res.json(categories);
  } catch (err) {
    console.error('Error fetching categories:', err);
    res.status(500).send('Server error');
  }
});

// GET ALL RESOURCES
router.get('/', async (req, res) => {
  try {
    const sql = "SELECT * FROM resources ORDER BY created_at DESC";
    const [results] = await db.query(sql);
    res.json(results);
  } catch (err) {
    console.error('Error fetching resources:', err);
    res.status(500).send('Server error');
  }
});

// ADD RESOURCE
router.post('/', async (req, res) => {
  try {
    const { title, url, category, tags, saved } = req.body;
    // Ensure tags is a string
    const tagsString = Array.isArray(tags) ? tags.join(',') : tags;
    
    const sql = "INSERT INTO resources (title, url, category, tags, saved) VALUES (?, ?, ?, ?, ?)";
    const values = [title, url, category, tagsString, saved || false];
    
    const [result] = await db.query(sql, values);
    res.status(201).json({ id: result.insertId, message: 'Resource created successfully!' });
  } catch (err) {
    console.error('Error creating resource:', err);
    res.status(500).send('Server error');
  }
});

// TOGGLE SAVED STATUS
router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { saved } = req.body; // Expecting boolean

    // Convert boolean true/false to MySQL 1/0
    const savedValue = saved ? 1 : 0;

    const sql = "UPDATE resources SET saved = ? WHERE id = ?";
    const [result] = await db.query(sql, [savedValue, id]);

    if (result.affectedRows === 0) {
      return res.status(404).send('Resource not found');
    }
    res.json({ message: 'Resource updated successfully!' });
  } catch (err) {
    console.error('Error updating resource:', err);
    res.status(500).send('Server error');
  }
});

// DELETE RESOURCE
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const sql = "DELETE FROM resources WHERE id = ?";
    const [result] = await db.query(sql, [id]);

    if (result.affectedRows === 0) {
      return res.status(404).send('Resource not found');
    }
    res.json({ message: 'Resource deleted successfully!' });
  } catch (err) {
    console.error('Error deleting resource:', err);
    res.status(500).send('Server error');
  }
});

module.exports = router;