import React, { useState, useContext, useEffect } from "react";
import TicketContext from "../context/TicketContext";
import { useNavigate } from "react-router-dom";
import "./BuyerPage.css";

const BuyerPage = () => {
  const { user, tickets, bookTicket } = useContext(TicketContext);
  const navigate = useNavigate();

  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [date, setDate] = useState("");

  useEffect(() => {
    if (!user || user.role !== "buyer") navigate("/");
  }, [user, navigate]);

  const filteredTickets = tickets.filter(t =>
    t.status === "available" &&
    (from ? t.from.includes(from) : true) &&
    (to ? t.to.includes(to) : true) &&
    (date ? t.date === date : true)
  );

  return (
    <div className="buyer-container">
      <h1>Buyer Dashboard - {user?.email}</h1>

      <div className="ticket-form">
        <input placeholder="From" value={from} onChange={e => setFrom(e.target.value)} />
        <input placeholder="To" value={to} onChange={e => setTo(e.target.value)} />
        <input type="date" value={date} onChange={e => setDate(e.target.value)} />
      </div>

      <h2>Available Tickets</h2>
      {filteredTickets.length === 0 ? <p>No tickets found.</p> :
        filteredTickets.map(t => (
          <div key={t.id} className={`ticket-card ${t.status}`}>
            <p><strong>From:</strong> {t.from} → <strong>To:</strong> {t.to}</p>
            <p><strong>Date:</strong> {t.date} | <strong>Seats:</strong> {t.seats}</p>
            <p><strong>Amount:</strong> ${t.amount}</p>
            <button onClick={() => bookTicket(t.id, user.email)}>Book Ticket</button>
          </div>
        ))
      }

      <h2>My Bookings</h2>
      {tickets.filter(t => t.buyer === user.email).length === 0 ? <p>No bookings yet.</p> :
        tickets.filter(t => t.buyer === user.email).map(t => (
          <div key={t.id} className={`ticket-card ${t.status}`}>
            <p><strong>From:</strong> {t.from} → <strong>To:</strong> {t.to}</p>
            <p><strong>Date:</strong> {t.date} | <strong>Seats:</strong> {t.seats}</p>
            <p><strong>Status:</strong> {t.status}</p>
          </div>
        ))
      }
    </div>
  );
};

export default BuyerPage;
