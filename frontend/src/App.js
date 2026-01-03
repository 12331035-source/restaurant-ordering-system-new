import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Menu from "./pages/Menu";
import Cart from "./pages/Cart";
import OrderTracking from "./pages/OrderTracking";
import Contact from "./pages/Contact";

function App() {
  const [cart, setCart] = useState([]);
  const [user, setUser] = useState(JSON.parse(sessionStorage.getItem("user")) || null);

  const addToCart = (item) => {
    if (!user) {
      alert("Please login first to order.");
      return;
    }

    // Optional: check balance per item
    if (user.balance < item.price) {
      alert("Insufficient balance for this item!");
      return;
    }

    setCart((prev) => [...prev, item]);
    alert(`${item.name} added to cart!`);
  };

  // Update user state from sessionStorage when changed (after login/logout)
  useEffect(() => {
    const storedUser = JSON.parse(sessionStorage.getItem("user"));
    setUser(storedUser);
  }, []);

  return (
    <Router>
      <Navbar cartCount={cart.length} user={user} setUser={setUser} />

      <div style={{ minHeight: "80vh", padding: "20px" }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/menu" element={<Menu addToCart={addToCart} user={user} />} />
        <Route
  path="/cart"
  element={
    <Cart
      cart={cart}
      setCart={setCart}
      user={user}
      setUser={setUser}
    />
  }
/>

          <Route path="/order-tracking" element={<OrderTracking />} />
          <Route path="/contact" element={<Contact user={user} />} />
        </Routes>
      </div>

      <Footer />
    </Router>
  );
}

export default App;
