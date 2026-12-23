const mysql = require('mysql2/promise');

module.exports = mysql.createPool({
    host: '127.0.0.1',
    port: 3306,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: 'learning_platform',
});
