const express = require("express");
const router = express.Router();
const db = require("../database");

// REGISTER
router.post("/register", (req, res) => {
  const { username, password } = req.body;

  const query = `INSERT INTO users (username, password) VALUES (?, ?)`;

  db.run(query, [username, password], function (err) {
    if (err) {
      return res.status(400).json({ error: "User already exists" });
    }
    res.status(201).json({ message: "User registered successfully" });
  });
});

// LOGIN
router.post("/login", (req, res) => {
  const { username, password } = req.body;

  const query = `SELECT * FROM users WHERE username = ? AND password = ?`;

  db.get(query, [username, password], (err, user) => {
    if (err) {
      return res.status(500).json({ error: "Server error" });
    }

    if (!user) {
      return res.status(400).json({ error: "Invalid credentials" });
    }

    res.json({ token: "sqlite-login-token" });
  });
});

module.exports = router;
