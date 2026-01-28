const { Ticket } = require("../models/Ticket");

const bookTicket = async (req, res) => {
    const { source, destination, date } = req.body;
    const ticket = await Ticket.create({
        userId: req.user.id,
        source,
        destination,
        date
    });
    res.status(201).json(ticket);
};

const getTickets = async (req, res) => {
    const tickets = await Ticket.findAll({ where: { userId: req.user.id } });
    res.json(tickets);
};

module.exports = { bookTicket, getTickets };
