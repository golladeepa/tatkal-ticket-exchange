const express = require("express");
const sqlite3 = require("sqlite3").verbose();
const bodyParser = require("body-parser");
const cors = require("cors");
const ExcelJS = require("exceljs");

const app = express();
const PORT = 3000;

app.use(cors());
app.use(bodyParser.json());

const db = new sqlite3.Database("./tickets.db", (err) => {
  if (err) console.error(err.message);
  else console.log("Connected to SQLite database.");
});

db.run(`
CREATE TABLE IF NOT EXISTS tickets (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  buyer TEXT,
  seller TEXT,
  ticket TEXT,
  amount REAL,
  status TEXT
)`);

app.post("/book", (req, res) => {
  const { buyer, ticket, amount } = req.body;
  if (!buyer || !ticket || !amount) {
    return res.status(400).json({ error: "Missing fields" });
  }

  db.run(
    `INSERT INTO tickets (buyer, ticket, amount, status)
     VALUES (?, ?, ?, ?)`,
    [buyer, ticket, amount, "pending"],
    function (err) {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ message: "Booking requested", ticketId: this.lastID });
    }
  );
});

app.post("/accept", (req, res) => {
  const { ticketId, seller } = req.body;
  if (!ticketId || !seller) {
    return res.status(400).json({ error: "Missing fields" });
  }

  db.run(
    `UPDATE tickets SET status = ?, seller = ? WHERE id = ?`,
    ["confirmed", seller, ticketId],
    function (err) {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ message: "Ticket confirmed" });
    }
  );
});

app.get("/dashboard", (req, res) => {
  db.all(
    `SELECT * FROM tickets WHERE status = ?`,
    ["confirmed"],
    (err, rows) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json(rows);
    }
  );
});

app.get("/total", (req, res) => {
  db.get(
    `SELECT SUM(amount) AS total FROM tickets WHERE status='confirmed'`,
    [],
    (err, row) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ total: row.total || 0 });
    }
  );
});

app.get("/export", (req, res) => {
  const workbook = new ExcelJS.Workbook();
  const sheet = workbook.addWorksheet("Tickets");

  sheet.columns = [
    { header: "ID", key: "id" },
    { header: "Buyer", key: "buyer" },
    { header: "Seller", key: "seller" },
    { header: "Ticket", key: "ticket" },
    { header: "Amount", key: "amount" },
    { header: "Status", key: "status" }
  ];

  db.all(`SELECT * FROM tickets WHERE status='confirmed'`, [], (err, rows) => {
    if (err) return res.status(500).send(err.message);

    rows.forEach((row) => sheet.addRow(row));

    res.setHeader(
      "Content-Type",
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
    );
    res.setHeader(
      "Content-Disposition",
      "attachment; filename=tickets.xlsx"
    );

    workbook.xlsx.write(res).then(() => res.end());
  });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
