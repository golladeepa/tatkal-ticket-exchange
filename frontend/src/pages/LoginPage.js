import React, { useState } from "react";

const LoginPage = () => {
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("buyer");

  const handleLogin = () => {
    alert(`Logged in as ${role}: ${email}`);
  };

  return (
    <div style={{ padding: "50px" }}>
      <h1>Login Page</h1>

      <input
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <br /><br />

      <select value={role} onChange={(e) => setRole(e.target.value)}>
        <option value="buyer">Buyer</option>
        <option value="seller">Seller</option>
      </select>
      <br /><br />

      <button onClick={handleLogin}>Login</button>
    </div>
  );
};

export default LoginPage;
