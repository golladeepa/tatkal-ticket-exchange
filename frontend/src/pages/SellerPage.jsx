import { useState, useEffect, useContext } from "react";
import { useNavigate } from "react-router-dom";
import TicketContext from "../context/TicketContext";
import ChatBox from "../components/ChatBox";
import "../styles/SellerPage.css";

const SellerPage = () => {
  const { user } = useContext(TicketContext);
  const navigate = useNavigate();

  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [date, setDate] = useState("");
  const [seats, setSeats] = useState(1);
  const [price, setPrice] = useState(100);
  const [orders, setOrders] = useState([]);
  const [activeChat, setActiveChat] = useState(null);

  useEffect(() => {
    if (!user || user.role !== "seller") navigate("/");
  }, [user, navigate]);

  const postTicket = async () => {
    if (!from || !to || !date) return alert("Fill all fields");

    const res = await fetch("https://tatkal-ticket-exchange.onrender.com/api/tickets/post", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        sellerEmail: user.email.trim(),
        train: "Express",
        fromStation: from,
        toStation: to,
        date,
        seats,
        price
      })
    });

    const data = await res.json();
    alert(data.message);
  };

  const fetchOrders = async () => {
    if (!user) return;
    const res = await fetch(
      `https://tatkal-ticket-exchange.onrender.com/api/bookings/seller/${user.email.trim()}`
    );
    const data = await res.json();
    setOrders(data);
  };

  const acceptRequest = async (bookingId, ticketId) => {
    await fetch("https://tatkal-ticket-exchange.onrender.com/api/bookings/accept", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ bookingId, ticketId })
    });
    fetchOrders();
  };

  const confirmPayment = async (bookingId, ticketId) => {
    await fetch("https://tatkal-ticket-exchange.onrender.com/api/bookings/confirm", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ bookingId, ticketId })
    });
    fetchOrders();
  };

  const uploadTicket = async (bookingId, file) => {
    if (!file) return;
    const formData = new FormData();
    formData.append("ticket", file);

    await fetch(`https://tatkal-ticket-exchange.onrender.com/api/bookings/upload-ticket/${bookingId}`, {
      method: "POST",
      body: formData,
    });

    alert("Ticket PDF sent to buyer 🎟️");
    fetchOrders();
  };

  useEffect(() => {
    fetchOrders();
    const interval = setInterval(fetchOrders, 4000);
    return () => clearInterval(interval);
  }, [user]);

  return (
    <div className="seller-layout">

      {/* LEFT SIDE */}
      <div className="seller-left">
        <div className="seller-bg">
          <div className="seller-card">
            <h2 className="seller-title">Seller Dashboard</h2>
            <p className="seller-user">{user?.email}</p>

            <div className="seller-form">
              <label>From</label>
              <input value={from} onChange={e => setFrom(e.target.value)} />

              <label>To</label>
              <input value={to} onChange={e => setTo(e.target.value)} />

              <label>Date</label>
              <input type="date" value={date} onChange={e => setDate(e.target.value)} />

              <label>Seats</label>
              <input type="number" value={seats} onChange={e => setSeats(e.target.value)} />

              <label>Price</label>
              <input type="number" value={price} onChange={e => setPrice(e.target.value)} />

              <button className="seller-btn" onClick={postTicket}>Post Ticket</button>
            </div>

            <div className="section">
              <h3>Incoming Orders</h3>
              {orders.length === 0 && <p className="empty-text">No booking requests yet</p>}

              {orders.map(o => (
                <div key={o.bookingId} className="ticket-box">
                  <p><strong>{o.train}</strong></p>
                  <p>{o.fromStation} → {o.toStation}</p>
                  <p>Date: {o.date}</p>
                  <p>Buyer: {o.buyerEmail}</p>
                  <p>Status: <strong>{o.status}</strong></p>

                  {o.status === "pending" && (
                    <button className="accept" onClick={() => acceptRequest(o.bookingId, o.ticketId)}>
                      Accept Request
                    </button>
                  )}

                  {o.status === "paid" && (
                    <button className="accept" onClick={() => confirmPayment(o.bookingId, o.ticketId)}>
                      Payment Received
                    </button>
                  )}

                  {/* 🧾 Upload AFTER completed */}
                  {o.status === "completed" && (
                    <div style={{ marginTop: "8px" }}>
                      <input
                        type="file"
                        accept="application/pdf"
                        onChange={(e) => uploadTicket(o.bookingId, e.target.files[0])}
                      />
                    </div>
                  )}

                  {(o.status === "accepted" || o.status === "paid" || o.status === "completed") && (
                    <button className="seller-btn" onClick={() => setActiveChat(o)}>
                      Open Chat 💬
                    </button>
                  )}
                </div>
              ))}
            </div>

          </div>
        </div>
      </div>

      {/* RIGHT CHAT PANEL */}
      <div className={`chat-panel ${activeChat ? "open" : ""}`}>
        {activeChat ? (
          <>
            <div className="chat-header">
              <span>Chat with {activeChat.buyerEmail}</span>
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

export default SellerPage;
