const mysql = require('mysql2');

const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'Maha@1234', // use your MySQL root password
  database: 'bus_reservation'
});

db.connect(err => {
  if (err) {
    console.error('DB connection failed:', err.stack);
    return;
  }
  console.log('✅ Connected to MySQL Database');
});

module.exports = db;
