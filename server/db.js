const mysql = require('mysql2/promise');

const pool = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: 'sylvia',
  database: 'techtrackr_db'
});

module.exports = pool;