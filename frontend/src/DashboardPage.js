import React, { useState } from "react";

export default function DashboardPage({ tickets, setTickets, currentUser }) {
  const [form, setForm] = useState({
    from: "",
    to: "",
    train: "",
  });

  // SELLER POSTS TICKET
  const postTicket = () => {
    setTickets([
      ...tickets,
      {
        id: Date.now(),
        ...form,
        seller: currentUser.name,
        buyer: "",
        status: "Available",
      },
    ]);
    alert("Ticket posted");
  };

  // SELLER SEES BUYER REQUEST
  const pendingTickets = tickets.filter(
    (t) => t.seller === currentUser.name && t.status === "Pending"
  );

  const acceptTicket = (id) => {
    setTickets(
      tickets.map((t) =>
        t.id === id ? { ...t, status: "Confirmed" } : t
      )
    );
  };

  return (
    <div>
      <h2>Seller Dashboard</h2>

      <input placeholder="From" onChange={(e) => setForm({ ...form, from: e.target.value })} />
      <input placeholder="To" onChange={(e) => setForm({ ...form, to: e.target.value })} />
      <input placeholder="Train" onChange={(e) => setForm({ ...form, train: e.target.value })} />
      <button onClick={postTicket}>Post Ticket</button>

      <h3>Pending Requests</h3>
      {pendingTickets.map((t) => (
        <div key={t.id}>
          {t.buyer} requested {t.from} → {t.to}
          <button onClick={() => acceptTicket(t.id)}>Accept</button>
        </div>
      ))}
    </div>
  );
}
