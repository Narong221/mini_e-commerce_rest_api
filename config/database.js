const mysql = require("mysql2/promise");


const pool = mysql.createPool({
    host: "localhost",
    user: "root",
    password: "",
    database: "SW1_DB",
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 2
});

async function testDatabase() {
    try {
        const connection = await pool.getConnection();

        console.log("MySQL connected successfully");

        connection.release();
    } catch (error) {
        console.error("MySQL connection failed:", error.message);
    }
}

testDatabase();

module.exports = pool;