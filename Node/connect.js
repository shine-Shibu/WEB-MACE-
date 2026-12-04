const mysql = require('mysql2/promise');

async function connectdb() {
    let conn;

    try {
        conn = await mysql.createConnection({
            host: 'localhost',
            user: 'root',
            password: 'Manager@123',
            database: 'collegedb'
           
        });

        console.log("Connected Successfully");
        return conn;

    } catch (e) {
        console.error("Database error:", e);
    }

    return conn;
}

module.exports = connectdb;
