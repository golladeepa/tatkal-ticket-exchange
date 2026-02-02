const sqlite3 = require("sqlite3").verbose();
const path = require("path");

const dbPath = path.join(__dirname, "database", "tatkal.sqlite");
const db = new sqlite3.Database(dbPath);

db.serialize(() => {
  console.log("🧹 Clearing database...");

  db.run("DELETE FROM messages");
  db.run("DELETE FROM bookings");
  db.run("DELETE FROM tickets");
  db.run("DELETE FROM users");

  // Reset auto-increment IDs
  db.run("DELETE FROM sqlite_sequence");

  console.log("✅ Database cleared successfully");
});

db.close();
