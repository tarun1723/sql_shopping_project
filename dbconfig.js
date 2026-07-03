const mysql = require('mysql2');

// Database configuration
const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '', // Enter your actual MySQL password here if you have one
  database: 'employees' // Change to 'netcraft' if your tables are there
});

// Connect to database
connection.connect((err) => {
  if (err) {
    console.error('Error connecting to database:', err);
    return;
  }
  // This log belongs INSIDE the callback so it only runs on actual success
  console.log('Connected to MySQL database successfully.');
});

// Export connection
module.exports = connection;