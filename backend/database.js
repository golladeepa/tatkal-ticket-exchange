const sqlite3 = require("sqlite3").verbose();

const db = new sqlite3.Database("./tatkal.db", (err) => {
  if (err) {
    console.error("DB error:", err.message);
  } else {
    console.log("✅ SQLite connected");
  }
});

// Create users table
db.run(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT UNIQUE,
    password TEXT
  )
`);

module.exports = db;
