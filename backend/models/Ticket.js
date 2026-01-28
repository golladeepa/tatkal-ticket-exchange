const { DataTypes } = require("sequelize");
const { sequelize } = require("./User");

const Ticket = sequelize.define("Ticket", {
    userId: { type: DataTypes.INTEGER, allowNull: false },
    source: { type: DataTypes.STRING, allowNull: false },
    destination: { type: DataTypes.STRING, allowNull: false },
    date: { type: DataTypes.DATEONLY, allowNull: false },
    bookedAt: { type: DataTypes.DATE, defaultValue: DataTypes.NOW }
});

module.exports = { Ticket };
