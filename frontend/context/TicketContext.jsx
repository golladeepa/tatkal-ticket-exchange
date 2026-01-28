import React, { createContext, useState } from "react";

const TicketContext = createContext();

export const TicketProvider = ({ children }) => {
  const [user, setUser] = useState(null); // {email, role}
  const [tickets, setTickets] = useState([]); // all tickets

  // Login user
  const login = (email, role) => {
    setUser({ email, role });
  };

  // Seller posts a ticket
  const postTicket = (ticket) => {
    setTickets(prev => [...prev, { ...ticket, status: "available", id: Date.now() }]);
  };

  // Buyer books a ticket
  const bookTicket = (id, buyerEmail) => {
    setTickets(prev => prev.map(t => t.id === id ? { ...t, status: "booked", buyer: buyerEmail } : t));
  };

  // Seller accepts/rejects a booked ticket
  const updateTicketStatus = (id, status) => {
    setTickets(prev => prev.map(t => t.id === id ? { ...t, status } : t));
  };

  return (
    <TicketContext.Provider value={{
      user, login, tickets, postTicket, bookTicket, updateTicketStatus
    }}>
      {children}
    </TicketContext.Provider>
  );
};

export default TicketContext;
