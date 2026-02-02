const express = require("express");
const router = express.Router();
const { requestTicket, getSellerRequests, acceptBooking } = require("../controllers/bookingController");

router.post("/request", requestTicket);
router.get("/seller/:email", getSellerRequests);
router.post("/accept", acceptBooking);

module.exports = router;
