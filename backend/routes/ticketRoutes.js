const express = require("express");
const router = express.Router();
const { postTicket, searchTickets, getSellerTickets } = require("../controllers/ticketController");
const authMiddleware = require("../middleware/authMiddleware");

router.post("/post", postTicket);
router.get("/search", searchTickets);
router.get("/seller/:email", getSellerTickets);
router.post("/post", authMiddleware, postTicket);

module.exports = router;
