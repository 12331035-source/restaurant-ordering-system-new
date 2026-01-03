import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { API_BASE } from "../api";
import "../pages/style.css";

const Navbar = ({ cartCount, user, setUser }) => {
  const [showLogin, setShowLogin] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setMessage("");

    try {
      const response = await fetch(`${API_BASE}/api/users/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        setMessage(data.message || "Login failed");
        return;
      }

      setUser(data.user);
      sessionStorage.setItem("user", JSON.stringify(data.user));

      setShowLogin(false);
      navigate("/menu");
    } catch (err) {
      console.error(err);
      setMessage("Server error");
    }
  };

  const handleLogout = () => {
    setUser(null);
    sessionStorage.removeItem("user");
  };

  return (
    <nav className="navbar">
      <div className="nav-logo">
        <Link to="/">hadi's Restaurant</Link>
      </div>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/menu">Menu</Link>
        <Link to="/cart">Cart ({cartCount})</Link>
        <Link to="/order-tracking">Order Tracking</Link>
        <Link to="/contact">Contact</Link>

        {user ? (
          <>
            <span className="nav-user">
              Hello, {user.username} (${user.balance.toFixed(2)})
            </span>
            <button onClick={handleLogout} className="nav-button">
              Logout
            </button>
          </>
        ) : (
          <button onClick={() => setShowLogin(true)} className="nav-button">
            Login
          </button>
        )}
      </div>

      {showLogin && !user && (
        <div className="login-modal">
          <form onSubmit={handleLogin} className="login-form">
            <h3>Login</h3>

            <input
              type="text"
              placeholder="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />

            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <button type="submit">Login</button>
            <button type="button" onClick={() => setShowLogin(false)}>
              Cancel
            </button>

            {message && <p className="login-message">{message}</p>}
          </form>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
