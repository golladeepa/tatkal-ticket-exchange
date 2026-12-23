const express = require("express");
const cors = require("cors");
const http = require("http");
const { Server } = require("socket.io");
const db = require("./config/db");

const ticketRoutes = require("./routes/ticketRoutes");
const bookingRoutes = require("./routes/bookingRoutes");

const app = express();

/* ---------------- MIDDLEWARE ---------------- */
app.use(cors());
app.use(express.json());
app.use("/uploads", express.static("uploads"));


/* ---------------- HEALTH CHECK ---------------- */
app.get("/", (req, res) => {
  res.send("Tatkal Ticket Exchange Backend Running 🚀");
});

/* ---------------- API ROUTES ---------------- */
app.use("/api/tickets", ticketRoutes);
app.use("/api/bookings", bookingRoutes);

/* ---------------- SOCKET SERVER ---------------- */
const server = http.createServer(app);

const io = new Server(server, {
  cors: { origin: "*" },
});

/* ---------------- REAL-TIME CHAT ---------------- */
io.on("connection", (socket) => {
  console.log("🔌 User connected:", socket.id);

  // Join booking room
  socket.on("joinRoom", (bookingId) => {
    socket.join("room_" + bookingId);
  });

  // Send message
  socket.on("sendMessage", ({ bookingId, senderEmail, message, timestamp }) => {
  if (!bookingId || !senderEmail || !message) return;

  const time = timestamp || Date.now();

  db.run(
    `INSERT INTO messages (bookingId, senderEmail, message, timestamp)
     VALUES (?, ?, ?, ?)`,
    [bookingId, senderEmail, message, time],
    (err) => {
      if (err) {
        console.error("DB message insert error:", err.message);
        return;
      }

      socket.to("room_" + bookingId).emit("receiveMessage", {
        bookingId,
        senderEmail,
        message,
        timestamp: time,
      });
    }
  );
});


  socket.on("disconnect", () => {
    console.log("❌ User disconnected:", socket.id);
  });
});

/* ---------------- START SERVER ---------------- */
const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
