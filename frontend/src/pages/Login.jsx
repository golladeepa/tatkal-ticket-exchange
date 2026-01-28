import { useState } from "react";
import "../styles/LoginPage.css";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [role, setRole] = useState("seller");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    if (role === "seller") {
      navigate("/seller");
    } else {
      navigate("/buyer");
    }
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <h2>Login</h2>

        <input type="text" placeholder="Username" />
        <input type="password" placeholder="Password" />

        <select value={role} onChange={(e) => setRole(e.target.value)}>
          <option value="seller">Seller</option>
          <option value="buyer">Buyer</option>
        </select>

        <button onClick={handleLogin}>Login</button>
      </div>
    </div>
  );
};

export default Login;
