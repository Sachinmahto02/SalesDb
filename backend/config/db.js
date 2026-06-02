const mysql = require("mysql2/promise");
require("dotenv").config();

const pool = mysql.createPool({
  host:            process.env.DB_HOST     || "localhost",
  port:            process.env.DB_PORT     || 3306,
  user:            process.env.DB_USER     || "root",
  password:        process.env.DB_PASSWORD || "",
  database:        process.env.DB_NAME     || "appdb",
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit:      0,
  // important: return plain objects not arrays
  namedPlaceholders: true,
});

// Test the connection on startup
pool.getConnection()
  .then(conn => {
    console.log("✅  MySQL connected successfully");
    conn.release();
  })
  .catch(err => {
    console.error("❌  MySQL connection failed:", err.message);
    console.error("    Check your .env file — DB_HOST, DB_USER, DB_PASSWORD, DB_NAME");
  });

module.exports = pool;
