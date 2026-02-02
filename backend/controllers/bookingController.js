const db = require("../config/db");


// 🟢 BUYER SENDS REQUEST
exports.requestTicket = (req, res) => {
  const { ticketId, buyerEmail } = req.body;

  if (!ticketId || !buyerEmail) {
    return res.status(400).json({ error: "Missing ticketId or buyerEmail" });
  }

  db.get(`SELECT id, status FROM tickets WHERE id=?`, [ticketId], (err, ticket) => {
    if (err) return res.status(500).json({ error: err.message });
    if (!ticket) return res.status(404).json({ error: "Ticket not found" });

    if (ticket.status !== "available") {
      return res.status(400).json({ error: "Ticket already requested or sold" });
    }

    // 🔒 Lock ticket for this buyer
    db.run(`UPDATE tickets SET status='requested' WHERE id=?`, [ticketId], (err) => {
      if (err) return res.status(500).json({ error: err.message });

      // 📦 Create booking request
      db.run(
        `INSERT INTO bookings (ticketId, buyerEmail, status)
         VALUES (?, ?, 'pending')`,
        [ticketId, buyerEmail],
        function (err) {
          if (err) return res.status(500).json({ error: err.message });

          console.log("✅ Booking created:", this.lastID);
          res.json({ message: "Request sent to seller", bookingId: this.lastID });
        }
      );
    });
  });
};



// 🟢 SELLER ACCEPTS REQUEST
exports.acceptRequest = (req, res) => {
  const { bookingId, ticketId } = req.body;

  db.run(`UPDATE bookings SET status='accepted' WHERE id=?`, [bookingId], function(err){
    if (err) return res.status(500).json({ error: err.message });

    db.run(`UPDATE tickets SET status='locked' WHERE id=?`, [ticketId], function(err){
      if (err) return res.status(500).json({ error: err.message });

      res.json({ message: "Request accepted" });
    });
  });
};



// 🟢 BUYER MARKS PAYMENT DONE
exports.markAsPaid = (req, res) => {
  const { bookingId } = req.body;

  db.run(`UPDATE bookings SET status='paid' WHERE id=?`, [bookingId], err => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: "Payment marked as done" });
  });
};



// 🟢 SELLER CONFIRMS PAYMENT
exports.confirmPayment = (req, res) => {
  const { bookingId, ticketId } = req.body;

  db.run(`UPDATE bookings SET status='completed' WHERE id=?`, [bookingId]);
  db.run(`UPDATE tickets SET status='sold' WHERE id=?`, [ticketId]);

  res.json({ message: "Ticket sold successfully" });
};



// 🟢 SELLER FETCHES ONLY PENDING REQUESTS
exports.getSellerRequests = (req, res) => {
  const sellerEmail = req.params.email.trim().toLowerCase();

  db.all(
    `SELECT b.id AS bookingId,
            b.status,
            t.id AS ticketId,
            t.train,
            t.fromStation,
            t.toStation,
            t.date,
            t.price,
            b.buyerEmail
     FROM bookings b
     JOIN tickets t ON b.ticketId = t.id
     WHERE LOWER(TRIM(t.sellerEmail)) = ?
     ORDER BY b.id DESC`,
    [sellerEmail],
    (err, rows) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json(rows);
    }
  );
};



// 🟢 BUYER FETCHES HIS ORDERS
exports.getBuyerOrders = (req, res) => {
  const buyerEmail = req.params.email.trim().toLowerCase();

  db.all(
    `SELECT 
        b.id AS bookingId,
        b.status,
        b.ticketPdf,
        t.id AS ticketId,
        t.train,
        t.fromStation,
        t.toStation,
        t.date,
        t.price
     FROM bookings b
     JOIN tickets t ON b.ticketId = t.id
     WHERE LOWER(TRIM(b.buyerEmail)) = ?
     ORDER BY b.id DESC`,
    [buyerEmail],
    (err, rows) => {
      if (err) {
        console.error("Buyer orders fetch error:", err.message);
        return res.status(500).json({ error: err.message });
      }
      res.json(rows);
    }
  );
};

// 🟢 SELLER UPLOADS TICKET PDF
exports.uploadTicketPdf = (req, res) => {
  const bookingId = req.params.bookingId;
  const filePath = req.file?.path;

  if (!filePath) return res.status(400).json({ error: "No file uploaded" });

  db.run(
    `UPDATE bookings SET ticketPdf=? WHERE id=?`,
    [filePath, bookingId],
    (err) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ message: "Ticket PDF uploaded successfully 🎟️" });
    }
  );
};

