import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import './style.css';

const Cart = ({ cart, setCart, user, setUser }) => {
  const [delivery, setDelivery] = useState({ fullName: "", address: "", phone: "" });
  const navigate = useNavigate();
  const total = cart.reduce((sum, item) => sum + item.price, 0);

  const isFormValid = () => delivery.fullName && delivery.address && delivery.phone;

  const handleChange = (e) => setDelivery({ ...delivery, [e.target.name]: e.target.value });

  const handleCheckout = () => {
    if (!user) return alert("Please login first");
    if (!cart.length) return alert("Cart is empty");
    if (!isFormValid()) return alert("Fill delivery info");
    if (user.balance < total) return alert("Insufficient balance");

    // Update user balance
    const updatedUser = { ...user, balance: user.balance - total };
    setUser(updatedUser);
    sessionStorage.setItem("user", JSON.stringify(updatedUser));

    // Save latest order only
    const latestOrder = {
      items: cart,
      total,
      delivery,
      status: "Preparing..."
    };
    sessionStorage.setItem("latestOrder", JSON.stringify(latestOrder));

    // Clear cart
    setCart([]);
    setDelivery({ fullName: "", address: "", phone: "" });

    navigate("/order-tracking");
  };

  return (
    <div className="cart-container">
      <h2>Your Cart</h2>
      <div className="cart-grid">
        {cart.map((item, i) => (
          <div key={i} className="cart-card">
            <img src={item.image} alt={item.name} className="cart-item-img" />
            <div className="cart-info">
              <h3>{item.name}</h3>
              <p>{item.type}</p>
              <p className="price">${item.price.toFixed(2)}</p>
            </div>
          </div>
        ))}
      </div>

      <h3>Total: ${total.toFixed(2)}</h3>

      <div className="checkout-form">
        <input name="fullName" placeholder="Full Name" value={delivery.fullName} onChange={handleChange} />
        <input name="address" placeholder="Address" value={delivery.address} onChange={handleChange} />
        <input name="phone" placeholder="Phone" value={delivery.phone} onChange={handleChange} />
        <button onClick={handleCheckout}>Place Order</button>
      </div>
    </div>
  );
};

export default Cart;
