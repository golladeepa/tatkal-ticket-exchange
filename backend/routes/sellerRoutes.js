const express = require("express");
const router = express.Router();
const ConfirmedTicket = require("../models/ConfirmedTicket");

router.post("/accept-ticket", async (req, res) => {
  try {
    const ticket = new ConfirmedTicket(req.body);
    await ticket.save();
    res.json({ message: "Ticket Confirmed & Saved" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
