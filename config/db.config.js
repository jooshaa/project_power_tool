const mysql = require('mysql2');
require('dotenv').config();


const connection = mysql.createConnection({
    host: process.env.HOST,
    user: process.env.USERNAME,
    password: process.env.PASSWORD,
    database: process.env.DB,
});
connection.connect((err) => {
    if (err) {
        console.error("❌ DB connection failed:", err.message);
        process.exit(1);
    }
    console.log("✅ successfully connected to db");
});

module.exports = connection

