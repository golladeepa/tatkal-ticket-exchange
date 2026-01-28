import React, { useState } from "react";
import API from "../api";

const TicketBooking = () => {
  const [source, setSource] = useState("");
  const [destination, setDestination] = useState("");
  const [date, setDate] = useState("");

  const userInfo = JSON.parse(localStorage.getItem("userInfo"));
  const config = { headers: { Authorization: `Bearer ${userInfo.token}` } };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await API.post("/tickets", { source, destination, date }, config);
    alert("Ticket booked!");
    setSource(""); setDestination(""); setDate("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input placeholder="Source" value={source} onChange={e=>setSource(e.target.value)} />
      <input placeholder="Destination" value={destination} onChange={e=>setDestination(e.target.value)} />
      <input type="date" value={date} onChange={e=>setDate(e.target.value)} />
      <button type="submit">Book Ticket</button>
    </form>
  );
};

export default TicketBooking;
