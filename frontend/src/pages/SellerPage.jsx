import { useContext, useState } from "react";
import TicketContext from "../context/TicketContext";

const SellerPage = () => {
  const { tickets, postTicket, updateTicketStatus, notifications, clearNotifications, user } = useContext(TicketContext);
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [date, setDate] = useState("");
  const [seats, setSeats] = useState(1);
  const [amount, setAmount] = useState(100);

  const pendingTickets = tickets.filter(t => t.status==="pending");

  return (
    <div className="centered-container">
      <div className="page-container">
        <h2>Seller Dashboard - {user?.email}</h2>

        <div className="ticket-form">
          <h3>Post Ticket</h3>
          <input placeholder="From" value={from} onChange={e=>setFrom(e.target.value)} />
          <input placeholder="To" value={to} onChange={e=>setTo(e.target.value)} />
          <input type="date" value={date} onChange={e=>setDate(e.target.value)} />
          <input type="number" placeholder="Seats" value={seats} min="1" onChange={e=>setSeats(e.target.value)} />
          <input type="number" placeholder="Amount" value={amount} min="1" onChange={e=>setAmount(e.target.value)} />
          <button onClick={()=>postTicket({from,to,date,seats,amount})}>Post Ticket</button>
        </div>

        <h3>Pending Tickets</h3>
        {pendingTickets.length===0 && <p>No pending tickets</p>}
        {pendingTickets.map(t=>(
          <div key={t.id} className="ticket-card">
            <p>{t.from} → {t.to} | Date: {t.date} | Seats: {t.seats} | Amount: {t.amount}</p>
            <button onClick={()=>updateTicketStatus(t.id,"accepted")}>Accept</button>
            <button onClick={()=>updateTicketStatus(t.id,"rejected")}>Reject</button>
          </div>
        ))}

        <h3>Notifications</h3>
        {notifications.filter(n=>n.type==="seller").length===0 ? <p>No notifications</p> :
          notifications.filter(n=>n.type==="seller").map(n=><p key={n.id}>{n.message}</p>)
        }
        <button onClick={()=>clearNotifications("seller")}>Clear Notifications</button>
      </div>
    </div>
  );
};

export default SellerPage;
