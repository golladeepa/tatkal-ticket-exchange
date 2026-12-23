import { useState, useEffect, useContext } from "react";
import { useNavigate } from "react-router-dom";
import TicketContext from "../context/TicketContext";
import ChatBox from "../components/ChatBox";
import "../styles/BuyerPage.css";

const BuyerPage = () => {
  const { user } = useContext(TicketContext);
  const navigate = useNavigate();

  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [date, setDate] = useState("");
  const [tickets, setTickets] = useState([]);
  const [orders, setOrders] = useState([]);
  const [activeChat, setActiveChat] = useState(null);

  useEffect(() => {
    if (!user || user.role !== "buyer") navigate("/");
  }, [user, navigate]);

  const searchTickets = async () => {
    if (!from || !to || !date) return alert("Fill all fields");

    const res = await fetch(
      `https://tatkal-ticket-exchange.onrender.com/api/tickets/search?from=${from}&to=${to}&date=${date}`
    );
    const data = await res.json();
    setTickets(data);
  };

  const requestTicket = async (ticketId) => {
    const res = await fetch("https://tatkal-ticket-exchange.onrender.com/api/bookings/request", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ticketId, buyerEmail: user.email })
    });

    const data = await res.json();
    alert(data.message);
    fetchOrders();
  };

  const markAsPaid = async (bookingId) => {
    await fetch("https://tatkal-ticket-exchange.onrender.com/api/bookings/paid", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ bookingId })
    });

    fetchOrders();
  };

  const fetchOrders = async () => {
    if (!user) return;

    try {
      const res = await fetch(
        `https://tatkal-ticket-exchange.onrender.com/api/bookings/buyer/${user.email}`
      );

      const data = await res.json();

      if (Array.isArray(data)) {
        setOrders(data);
      } else {
        console.error("Orders response is not array:", data);
        setOrders([]);
      }
    } catch (err) {
      console.error("Fetch orders failed:", err);
      setOrders([]);
    }
  };

  useEffect(() => {
    fetchOrders();
    const interval = setInterval(fetchOrders, 5000);
    return () => clearInterval(interval);
  }, [user]);

  // 🧪 DEBUG: See what buyer receives
  useEffect(() => {
    console.log("🧾 Buyer Orders:", orders);
  }, [orders]);

  return (
    <div className="buyer-layout">

      <div className="buyer-left">
        <div className="buyer-bg">
          <div className="buyer-card">
            <h2 className="buyer-title">Buyer Dashboard</h2>
            <p className="buyer-user">{user?.email}</p>

            <div className="buyer-form">
              <label>From</label>
              <input value={from} onChange={e => setFrom(e.target.value)} />
              <label>To</label>
              <input value={to} onChange={e => setTo(e.target.value)} />
              <label>Date</label>
              <input type="date" value={date} onChange={e => setDate(e.target.value)} />
              <button className="buyer-btn" onClick={searchTickets}>
                Search Tickets
              </button>
            </div>

            <div className="section">
              <h3>Available Tickets</h3>
              {tickets.length === 0 ? (
                <p className="empty-text">Search to see available tickets</p>
              ) : (
                tickets.map(t => (
                  <div key={t.id} className="ticket-box">
                    <p>{t.fromStation} → {t.toStation}</p>
                    <p>Date: {t.date} | Seats: {t.seats}</p>
                    <p>Price: ₹{t.price}</p>
                    <button className="buyer-btn" onClick={() => requestTicket(t.id)}>
                      Request Ticket
                    </button>
                  </div>
                ))
              )}
            </div>

            <div className="section">
              <h3>My Orders</h3>
              {orders.length === 0 && <p className="empty-text">No active orders</p>}

              {orders.map(o => (
                <div key={o.bookingId} className="ticket-box">
                  <p>Status: <strong>{o.status}</strong></p>

                  {o.status === "accepted" && (
                    <button className="buyer-btn" onClick={() => markAsPaid(o.bookingId)}>
                      I Paid
                    </button>
                  )}

                  {o.status === "paid" && <p>Waiting for seller confirmation…</p>}
                  {o.status === "completed" && <p>✅ Ticket received</p>}

                  {(o.status === "accepted" || o.status === "paid" || o.status === "completed") && (
                    <button className="buyer-btn" onClick={() => setActiveChat(o)}>
                      Open Chat 💬
                    </button>
                  )}

                  {o.ticketPdf && (
                    <a
                      href={`https://tatkal-ticket-exchange.onrender.com/${o.ticketPdf}`}
                      target="_blank"
                      rel="noreferrer"
                      className="buyer-btn"
                      style={{ display: "inline-block", marginTop: "6px" }}
                    >
                      Download Ticket PDF 🎟️
                    </a>
                  )}
                </div>
              ))}
            </div>

          </div>
        </div>
      </div>

      <div className={`chat-panel ${activeChat ? "open" : ""}`}>
        {activeChat ? (
          <>
            <div className="chat-header">
              <span>Chat with Seller</span>
              <button onClick={() => setActiveChat(null)}>✕</button>
            </div>
            <ChatBox bookingId={activeChat.bookingId} userEmail={user.email} />
          </>
        ) : (
          <div className="chat-placeholder">Select an order to chat 💬</div>
        )}
      </div>

    </div>
  );
};

export default BuyerPage;
