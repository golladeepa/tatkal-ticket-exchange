import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/LoginPage.css";

const RegisterPage = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "", role: "buyer" });

  const register = async () => {
    const res = await fetch("https://tatkal-ticket-exchange.onrender.com/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    const data = await res.json();
    alert(data.message || data.error);
    if (res.ok) navigate("/");
  };

  return (
    <div className="login-page">
      <div className="login-box">
        <h2 className="title">Register</h2>

        <label>Name</label>
        <input
          placeholder="Enter your name"
          onChange={e => setForm({ ...form, name: e.target.value })}
        />

        <label>Email</label>
        <input
          placeholder="Enter your email"
          onChange={e => setForm({ ...form, email: e.target.value })}
        />

        <label>Password</label>
        <input
          type="password"
          placeholder="Create password"
          onChange={e => setForm({ ...form, password: e.target.value })}
        />

        <label>Role</label>
        <select onChange={e => setForm({ ...form, role: e.target.value })}>
          <option value="buyer">Buyer</option>
          <option value="seller">Seller</option>
        </select>

        <button onClick={register}>Register</button>

        <p
          style={{ textAlign: "center", marginTop: "15px", cursor: "pointer", color: "#444" }}
          onClick={() => navigate("/")}
        >
          Already have an account? Login
        </p>
      </div>
    </div>
  );
};

export default RegisterPage;
