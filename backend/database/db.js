// database/db.js
const { Sequelize, DataTypes } = require("sequelize");

// Initialize SQLite
const sequelize = new Sequelize({
  dialect: "sqlite",
  storage: "database.sqlite", // this file will be created automatically
  logging: console.log // optional: see SQL queries in console
});

// Define User model
const User = sequelize.define("User", {
  name: { type: DataTypes.STRING, allowNull: false },
  email: { type: DataTypes.STRING, allowNull: false, unique: true },
  password: { type: DataTypes.STRING, allowNull: false }
});

// Connect database
const connectDB = async () => {
  try {
    await sequelize.authenticate();
    console.log("✅ SQLite database connected");
  } catch (err) {
    console.error("❌ Unable to connect to SQLite:", err);
  }
};

module.exports = { sequelize, User, connectDB };
