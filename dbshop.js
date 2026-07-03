const mysql = require('mysql2');

const connection = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'shopping2'
});

connection.connect((err) => {
    if (err) {
        console.error('Error connecting:', err);
        return;
    }
    console.log("Connected to MySQL successfully!");

    // Query 1: Get products
    connection.query("SELECT * FROM product", (err, results) => {
        if (err) throw err;
        console.log("Products Table:", results);
    });

    // Query 2: Get customers
    connection.query("SELECT * FROM customer", (err, results) => {
        if (err) throw err;
        console.log("Customers Table:", results);
        
        // Close connection after queries finish
        connection.end();
    });
});