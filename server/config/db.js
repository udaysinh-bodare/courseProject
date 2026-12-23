const fs = require("fs");
const path = require("path");
const mysql = require("mysql2");

const pool = mysql.createPool({
  host: process.env.TIDB_HOST,
  port: Number(process.env.TIDB_PORT || 4000),
  user: process.env.TIDB_USER,
  password: process.env.TIDB_PASSWORD,
  database: process.env.TIDB_DATABASE,

  ssl: {
    ca: fs.readFileSync(
      path.join(__dirname, "../cert/isrgrootx1 (1).pem")
    )
  },

  waitForConnections: true,
  connectionLimit: 10
});
pool.getConnection((err, connection) => {
  if (err) {
    console.error("TiDB Connection Failed:", err.message);
    return;
  }

  console.log("TiDB Connected Successfully!");

  connection.release();
});

module.exports = pool;