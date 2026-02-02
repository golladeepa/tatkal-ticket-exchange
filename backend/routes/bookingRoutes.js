const express = require("express");
const router = express.Router();
const multer = require("multer");
const path = require("path");
const fs = require("fs");

const {
  requestTicket,
  acceptRequest,
  markAsPaid,
  confirmPayment,
  getSellerRequests,
  getBuyerOrders,
  uploadTicketPdf
} = require("../controllers/bookingController");

/* 📁 Ensure uploads folder exists */
const uploadDir = "uploads";
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir);
}

/* 📁 Multer Storage Config */
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    cb(null, "ticket_" + Date.now() + path.extname(file.originalname));
  }
});

const upload = multer({ storage });

/* 🎟 Booking Routes */
router.post("/request", requestTicket);
router.post("/accept", acceptRequest);
router.post("/paid", markAsPaid);
router.post("/confirm", confirmPayment);

router.get("/seller/:email", getSellerRequests);
router.get("/buyer/:email", getBuyerOrders);

/* 📄 Upload Ticket PDF */
router.post("/upload-ticket/:bookingId", upload.single("ticket"), uploadTicketPdf);

module.exports = router;
