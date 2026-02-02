const db = require("../config/db");

// Seller posts ticket
exports.postTicket = (req, res) => {
  const { sellerEmail, train, fromStation, toStation, date, seats, price } = req.body;

  db.run(
    `INSERT INTO tickets (sellerEmail, train, fromStation, toStation, date, seats, price)
     VALUES (?, ?, ?, ?, ?, ?, ?)`,
    [sellerEmail, train, fromStation, toStation, date, seats, price],
    function (err) {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ message: "Ticket posted successfully" });
    }
  );
};

// Buyer searches available tickets
exports.searchTickets = (req, res) => {
  const { from, to, date } = req.query;

  db.all(
    `SELECT * FROM tickets
     WHERE fromStation=? AND toStation=? AND date=? AND status='available'`,
    [from, to, date],
    (err, rows) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json(rows);
    }
  );
};

// Seller can view their own tickets
exports.getSellerTickets = (req, res) => {
  const email = req.params.email;

  db.all(
    `SELECT * FROM tickets WHERE sellerEmail=?`,
    [email],
    (err, rows) => res.json(rows)
  );
};
