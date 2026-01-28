import { createContext, useState } from "react";

const TicketContext = createContext();

export const TicketProvider = ({ children }) => {
  const [tickets, setTickets] = useState([]); // {id, user, details, status}
  const [notifications, setNotifications] = useState([]);

  // Buyer submits ticket
  const addTicket = (ticket) => {
    setTickets((prev) => [...prev, ticket]);
    setNotifications((prev) => [...prev, `Ticket submitted by ${ticket.user}`]);
  };

  // Seller accepts/rejects
  const updateTicketStatus = (id, status) => {
    setTickets((prev) =>
      prev.map((t) => (t.id === id ? { ...t, status } : t))
    );
    setNotifications((prev) => [...prev, `Ticket ${id} ${status}`]);
  };

  const clearNotifications = () => setNotifications([]);

  return (
    <TicketContext.Provider
      value={{ tickets, addTicket, updateTicketStatus, notifications, clearNotifications }}
    >
      {children}
    </TicketContext.Provider>
  );
};

export default TicketContext;
