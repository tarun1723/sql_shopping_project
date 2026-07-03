const connection = require('./dbconfig');

// Example: Query the database
function getEmployees() {
  const query = 'SELECT * FROM employees';
  connection.query(query, (err, results) => {
    if (err) {
      console.error('Error executing query:', err);
      return;
    }
    // Moved INSIDE the callback
    console.log('Employees:', results); 
  });
}

// Example: Query with specific ID
function getEmployeeById(id) {
  const query = 'SELECT * FROM employees WHERE id = ?';
  connection.query(query, [id], (err, results) => {
    if (err) {
      console.error('Error executing query:', err); // Fixed: put log BEFORE return
      return; 
    }
    // Moved INSIDE the callback
    console.log('Employee:', results);
  });
}

// Example: Insert new employee
function addEmployee(name, email, department) {
  const query = 'INSERT INTO employees (name, email, department) VALUES (?, ?, ?)';
  connection.query(query, [name, email, department], (err, result) => {
    if (err) {
      console.error('Error executing query:', err); // Fixed: put log BEFORE return
      return;
    }
    // Moved INSIDE the callback
    console.log('Employee added successfully. ID:', result.insertId);
  });
}

// Main execution
console.log('SQL Connection Test');
console.log('===================');

// Trigger the functions to actually test them:
getEmployees();