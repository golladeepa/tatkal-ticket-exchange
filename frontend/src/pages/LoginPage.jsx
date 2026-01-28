import { useContext, useState } from "react";
import TicketContext from "../context/TicketContext";
import { useNavigate } from "react-router-dom";

const LoginPage = () => {
  const { login } = useContext(TicketContext);
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("buyer");

  const handleLogin = () => {
    if (!email || !password) return alert("Enter email & password");
    login(email, password, role);
    navigate(role === "buyer" ? "/buyer" : "/seller");
  };

  return (
    <div className="centered-container">
      <div className="login-form">
        <h2>Login</h2>
        <input placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
        <input type="password" placeholder="Password" value={password} onChange={e=>setPassword(e.target.value)} />
        <select value={role} onChange={e=>setRole(e.target.value)}>
          <option value="buyer">Buyer</option>
          <option value="seller">Seller</option>
          <option value="user">User</option>
        </select>
        <button onClick={handleLogin}>Login</button>
      </div>
    </div>
  );
};

export default LoginPage;
