const express = require("express");
const router = express.Router();
const ConfirmedTicket = require("../models/ConfirmedTicket");

router.get("/confirmed-tickets", async (req, res) => {
  const tickets = await ConfirmedTicket.find();
  res.json(tickets);
});

module.exports = router;
