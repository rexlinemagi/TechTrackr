const express = require('express');
const cors = require('cors');
const db = require('./db');

const entriesRoutes = require('./routes/entries');
const authRoutes = require('./routes/auth');
const resourcesRoutes = require('./routes/resources');

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

app.use('/api/entries', entriesRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/resources', resourcesRoutes);

app.get('/', (req, res) => {
  res.send('Hello from your TechTrackr API!');
});

app.listen(PORT, () => {
  console.log(`🚀 Server is running on port ${PORT}`);
});