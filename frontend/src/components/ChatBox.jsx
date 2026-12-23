import { useEffect, useState, useRef } from "react";
import { io } from "socket.io-client";

const socket = io("https://tatkal-ticket-exchange.onrender.com", {
  transports: ["websocket"],
});

const ChatBox = ({ bookingId, userEmail, onClose }) => {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);
  const messagesEndRef = useRef(null);

  /* 🔌 JOIN ROOM */
  useEffect(() => {
    if (!bookingId) return;

    socket.emit("joinRoom", bookingId);

    const handleReceive = (msg) => {
      if (msg.bookingId !== bookingId) return;

      setMessages((prev) => {
        const exists = prev.some(
          (m) =>
            m.timestamp === msg.timestamp &&
            m.senderEmail === msg.senderEmail &&
            m.message === msg.message
        );
        return exists ? prev : [...prev, msg];
      });
    };

    socket.on("receiveMessage", handleReceive);

    return () => {
      socket.off("receiveMessage", handleReceive);
    };
  }, [bookingId]);

  /* 🔽 AUTO SCROLL */
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  /* 📤 SEND MESSAGE */
  const sendMessage = () => {
    if (!message.trim() || !bookingId) return;

    const msgData = {
      bookingId,
      senderEmail: userEmail,
      message,
      timestamp: Date.now(),
    };

    // show instantly
    setMessages((prev) => [...prev, msgData]);

    socket.emit("sendMessage", msgData);
    setMessage("");
  };

  const formatTime = (ts) =>
    new Date(ts).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

  return (
    <div style={styles.wrapper}>
      <div style={styles.header}>
        <span>Chat</span>
        {onClose && (
          <button style={styles.closeBtn} onClick={onClose}>
            ✕
          </button>
        )}
      </div>

      <div style={styles.messages}>
        {messages.map((m, i) => {
          const isMe = m.senderEmail === userEmail;
          return (
            <div
              key={i}
              style={{
                ...styles.bubble,
                alignSelf: isMe ? "flex-end" : "flex-start",
                background: isMe ? "#dcf8c6" : "#fff",
              }}
            >
              <div>{m.message}</div>
              <div style={styles.time}>{formatTime(m.timestamp)}</div>
            </div>
          );
        })}
        <div ref={messagesEndRef} />
      </div>

      <div style={styles.inputRow}>
        <input
          style={styles.input}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Type a message"
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
        />
        <button style={styles.sendBtn} onClick={sendMessage}>
          Send
        </button>
      </div>
    </div>
  );
};

/* 🎨 STYLES */
const styles = {
  wrapper: {
    display: "flex",
    flexDirection: "column",
    height: "100%",
    background: "#e5ddd5",
  },
  header: {
    background: "#075e54",
    color: "white",
    padding: "10px",
    fontWeight: "bold",
    display: "flex",
    justifyContent: "space-between",
  },
  closeBtn: {
    background: "transparent",
    border: "none",
    color: "white",
    cursor: "pointer",
  },
  messages: {
    flex: 1,
    padding: "10px",
    display: "flex",
    flexDirection: "column",
    gap: "8px",
    overflowY: "auto",
  },
  bubble: {
    maxWidth: "70%",
    padding: "8px 12px",
    borderRadius: "12px",
    fontSize: "14px",
    display: "flex",
    flexDirection: "column",
  },
  time: {
    fontSize: "10px",
    color: "#666",
    textAlign: "right",
    marginTop: "3px",
  },
  inputRow: {
    display: "flex",
    padding: "8px",
    background: "#f0f0f0",
    gap: "6px",
  },
  input: {
    flex: 1,
    padding: "8px 12px",
    borderRadius: "20px",
    border: "1px solid #ccc",
  },
  sendBtn: {
    padding: "8px 14px",
    borderRadius: "20px",
    border: "none",
    background: "#25d366",
    color: "white",
    fontWeight: "bold",
  },
};

export default ChatBox;
