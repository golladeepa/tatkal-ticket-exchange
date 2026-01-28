import React from "react";
import "./BuyList.css";

const dummyTickets = [
  { id: 1, event: "Tatkal Ticket", price: 500, status: "Pending" },
  { id: 2, event: "Special Ticket", price: 1200, status: "Confirmed" },
  { id: 3, event: "VIP Ticket", price: 3000, status: "Rejected" },
];

const BuyList = () => {
  return (
    <div className="buylist-container">
      {dummyTickets.map(ticket => (
        <div key={ticket.id} className="ticket-card">
          <h3 className="ticket-event">{ticket.event}</h3>
          <p className="ticket-price">Price: ₹{ticket.price}</p>
          <span className={`ticket-status ${ticket.status.toLowerCase()}`}>
            {ticket.status}
          </span>
        </div>
      ))}
    </div>
  );
};

export default BuyList;
