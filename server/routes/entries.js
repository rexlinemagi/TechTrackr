const express = require('express');
const router = express.Router();
const db = require('../db');

// Helper: Check if two dates are the same day
const isSameDay = (d1, d2) => {
  return d1.getFullYear() === d2.getFullYear() &&
         d1.getMonth() === d2.getMonth() &&
         d1.getDate() === d2.getDate();
};

// Helper: Calculate days between two dates
const daysBetween = (d1, d2) => {
  const msPerDay = 1000 * 60 * 60 * 24;
  const utc1 = Date.UTC(d1.getFullYear(), d1.getMonth(), d1.getDate());
  const utc2 = Date.UTC(d2.getFullYear(), d2.getMonth(), d2.getDate());
  return Math.floor((utc2 - utc1) / msPerDay);
};

// --- NEW ROUTE: GET UNIQUE TAGS ---
router.get('/tags', async (req, res) => {
  try {
    // Select all tag strings
    const sql = "SELECT DISTINCT tags FROM entries WHERE tags IS NOT NULL AND tags != ''";
    const [rows] = await db.query(sql);

    // Use a Set to store unique tags (automatically removes duplicates)
    const uniqueTags = new Set();

    rows.forEach(row => {
      // Split "react, css" -> ["react", " css"] -> trim -> ["react", "css"]
      const tagsArray = row.tags.split(',').map(t => t.trim().toLowerCase());
      tagsArray.forEach(tag => {
        if (tag) uniqueTags.add(tag);
      });
    });

    // Convert Set back to Array and sort A-Z
    res.json(Array.from(uniqueTags).sort());
  } catch (err) {
    console.error('Error fetching tags:', err);
    res.status(500).send('Server error');
  }
});

// GET ALL ENTRIES
router.get('/', async (req, res) => {
  try {
    const sql = "SELECT * FROM entries ORDER BY entry_date DESC";
    const [results] = await db.query(sql);
    res.json(results);
  } catch (err) {
    console.error('Error fetching entries:', err);
    res.status(500).send('Server error');
  }
});

// GET HOME SUMMARY
router.get('/home-summary', async (req, res) => {
  try {
    const countSql = "SELECT COUNT(*) AS totalEntries FROM entries";
    const [countResult] = await db.query(countSql);
    const totalEntries = countResult[0].totalEntries;

    const recentSql = "SELECT * FROM entries ORDER BY entry_date DESC, created_at DESC LIMIT 3";
    const [recentEntries] = await db.query(recentSql);

    const tagsSql = "SELECT tags FROM entries WHERE tags IS NOT NULL AND tags != ''";
    const [tagRows] = await db.query(tagsSql);
    const tagCounts = {};
    tagRows.forEach(row => {
      row.tags.split(',').forEach(tag => {
        const trimmedTag = tag.trim().toLowerCase(); 
        if (trimmedTag) tagCounts[trimmedTag] = (tagCounts[trimmedTag] || 0) + 1;
      });
    });

    let favoriteTech = 'N/A';
    let maxCount = 0;
    for (const tag in tagCounts) {
      if (tagCounts[tag] > maxCount) {
        maxCount = tagCounts[tag];
        favoriteTech = tag.charAt(0).toUpperCase() + tag.slice(1);
      }
    }
    
    const topTags = Object.entries(tagCounts)
      .sort(([, countA], [, countB]) => countB - countA)
      .slice(0, 3)
      .map(([tag, count]) => ({
        tag: tag.charAt(0).toUpperCase() + tag.slice(1),
        count: count
      }));

    const datesSql = "SELECT DISTINCT entry_date FROM entries ORDER BY entry_date DESC";
    const [dateRows] = await db.query(datesSql);
    let currentStreak = 0;
    if (dateRows.length > 0) {
      const today = new Date();
      const yesterday = new Date();
      yesterday.setDate(today.getDate() - 1);
      
      const firstEntryDate = new Date(dateRows[0].entry_date);

      if (isSameDay(firstEntryDate, today) || isSameDay(firstEntryDate, yesterday)) {
        currentStreak = 1; 
        for (let i = 0; i < dateRows.length - 1; i++) {
          const current = new Date(dateRows[i].entry_date);
          const next = new Date(dateRows[i+1].entry_date);
          
          const diff = daysBetween(next, current);
          if (diff === 1) {
            currentStreak++; 
          } else if (diff > 1) {
            break; 
          }
        }
      }
    }

    res.json({ totalEntries, recentEntries, favoriteTech, currentStreak, topTags, maxTagCount: maxCount });

  } catch (err) {
    console.error('Error fetching home summary:', err);
    res.status(500).send('Server error');
  }
});

// GET ANALYTICS SUMMARY
router.get('/analytics-summary', async (req, res) => {
  try {
    const moodSql = "SELECT mood, COUNT(*) as count FROM entries GROUP BY mood";
    const [moodResults] = await db.query(moodSql);

    const tagsSql = "SELECT tags FROM entries WHERE tags IS NOT NULL AND tags != ''";
    const [tagRows] = await db.query(tagsSql);
    const tagCounts = {};
    tagRows.forEach(row => {
      row.tags.split(',').forEach(tag => {
        const trimmedTag = tag.trim().toLowerCase();
        if (trimmedTag) tagCounts[trimmedTag] = (tagCounts[trimmedTag] || 0) + 1;
      });
    });

    const dailySql = `
      SELECT 
        DATE_FORMAT(entry_date, '%Y-%m-%d') as day_label, 
        COUNT(*) as count 
      FROM entries 
      WHERE entry_date > NOW() - INTERVAL 7 DAY 
      GROUP BY day_label 
      ORDER BY day_label ASC
    `;
    const [dailyResults] = await db.query(dailySql);

    res.json({
      moodBreakdown: moodResults,
      technologyUsage: tagCounts,
      dailyEntries: dailyResults 
    });
  } catch (err) {
    console.error('Error fetching analytics summary:', err);
    res.status(500).send('Server error');
  }
});

// CREATE ENTRY
router.post('/', async (req, res) => {
  try {
    const { title, description, entry_date, tags, mood, techStack } = req.body;
    const sql = "INSERT INTO entries (title, description, entry_date, tags, mood, techStack) VALUES (?, ?, ?, ?, ?, ?)";
    const values = [title, description, entry_date, tags, mood, techStack];
    const [result] = await db.query(sql, values);
    res.status(201).json({ id: result.insertId, message: 'Entry created successfully!' });
  } catch (err) {
    console.error('Error creating entry:', err);
    res.status(500).send('Server error');
  }
});

// UPDATE ENTRY
router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, entry_date, tags, mood, techStack } = req.body;
    const sql = "UPDATE entries SET title = ?, description = ?, entry_date = ?, tags = ?, mood = ?, techStack = ? WHERE id = ?";
    const values = [title, description, entry_date, tags, mood, techStack, id];
    const [result] = await db.query(sql, values);
    if (result.affectedRows === 0) {
      return res.status(404).send('Entry not found');
    }
    res.json({ message: 'Entry updated successfully!' });
  } catch (err) {
    console.error('Error updating entry:', err);
    res.status(500).send('Server error');
  }
});

// DELETE ENTRY
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const sql = "DELETE FROM entries WHERE id = ?";
    const [result] = await db.query(sql, [id]);
    if (result.affectedRows === 0) {
      return res.status(404).send('Entry not found');
    }
    res.json({ message: 'Entry deleted successfully!' });
  } catch (err) {
    console.error('Error deleting entry:', err);
    res.status(500).send('Server error');
  }
});

module.exports = router;