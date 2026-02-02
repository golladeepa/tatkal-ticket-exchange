import React, { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import TicketContext from "../context/TicketContext";
import "../styles/LoginPage.css";

const LoginPage = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("seller");

  const { login } = useContext(TicketContext);
  const navigate = useNavigate();

  const handleLogin = () => {
    login(email, "dummy", role); // store user in context

    if (role === "seller") navigate("/seller");
    else navigate("/buyer");
  };

  return (
    <div className="login-page">
      <div className="login-box">
        <h2 className="title">Login / Register</h2>

        <input
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <select value={role} onChange={(e) => setRole(e.target.value)}>
          <option value="seller">Seller</option>
          <option value="buyer">Buyer</option>
        </select>

        <button onClick={handleLogin}>Continue</button>
      </div>
    </div>
  );
};

export default LoginPage;
