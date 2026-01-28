const express = require("express");
const Ticket = require("../models/Ticket");
const router = express.Router();

// SELLER: Add ticket
router.post("/add", async (req, res) => {
  const ticket = await Ticket.create(req.body);
  res.json(ticket);
});

// BUYER: Get all available tickets
router.get("/all", async (req, res) => {
  const tickets = await Ticket.find({ status: "AVAILABLE" });
  res.json(tickets);
});

module.exports = router;
