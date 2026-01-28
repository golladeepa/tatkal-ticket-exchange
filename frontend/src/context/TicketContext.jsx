import { createContext, useState } from "react";

const TicketContext = createContext();

export const TicketProvider = ({ children }) => {
  const [user, setUser] = useState(null); // logged-in user
  const [tickets, setTickets] = useState([]); // all tickets
  const [notifications, setNotifications] = useState([]); // notifications

  // LOGIN
  const login = (email, password, role) => {
    // Password ignored for now
    setUser({ email, role });
  };

  const logout = () => {
    setUser(null);
  };

  // SELLER POSTS TICKET
  const postTicket = (ticket) => {
    const newTicket = { ...ticket, id: Date.now(), status: "available" };
    setTickets(prev => [...prev, newTicket]);
  };

  // BUYER BOOKS TICKET
  const bookTicket = (id) => {
    setTickets(prev =>
      prev.map(t => t.id === id ? { ...t, status: "pending", buyer: user.email } : t)
    );
    setNotifications(prev => [
      ...prev,
      { id: Date.now(), type: "seller", message: `New booking request by ${user.email}` }
    ]);
  };

  // SELLER ACCEPT / REJECT
  const updateTicketStatus = (id, status) => {
    const ticket = tickets.find(t => t.id === id);
    if (!ticket) return;
    setTickets(prev =>
      prev.map(t => t.id === id ? { ...t, status } : t)
    );
    setNotifications(prev => [
      ...prev,
      { id: Date.now(), type: "buyer", message: `Your ticket ${ticket.from}→${ticket.to} is ${status}` }
    ]);
  };

  // CLEAR NOTIFICATIONS
  const clearNotifications = (type) => {
    setNotifications(prev => prev.filter(n => n.type !== type));
  };

  return (
    <TicketContext.Provider value={{
      user,
      tickets,
      notifications,
      login,
      logout,
      postTicket,
      bookTicket,
      updateTicketStatus,
      clearNotifications
    }}>
      {children}
    </TicketContext.Provider>
  );
};

export default TicketContext;
