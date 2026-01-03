import React, { useState, useEffect } from "react";
import './style.css';

const OrderTracking = () => {
  const [currentOrder, setCurrentOrder] = useState(null);
  const [orderHistory, setOrderHistory] = useState([]);

  // Load orders from sessionStorage
  useEffect(() => {
    const latest = JSON.parse(sessionStorage.getItem("latestOrder"));
    const history = JSON.parse(sessionStorage.getItem("orderHistory")) || [];

    setOrderHistory(history);

    if (latest) {
      setCurrentOrder(latest);

      // Simulate order being ready after 5 seconds
      const timer = setTimeout(() => {
        const updatedOrder = { ...latest, status: "Ready!" };
        const newHistory = [updatedOrder, ...history];
        setOrderHistory(newHistory);
        setCurrentOrder(null);

        sessionStorage.setItem("orderHistory", JSON.stringify(newHistory));
        sessionStorage.removeItem("latestOrder");
      }, 5000);

      return () => clearTimeout(timer);
    }
  }, []);

  // Clear order history
  const handleClearHistory = () => {
    setOrderHistory([]);
    sessionStorage.removeItem("orderHistory");
  };

  return (
    <div className="order-tracking-container">
      <h2>Order Tracking & History</h2>

      {/* Current Order */}
      {currentOrder && (
        <div className="current-order-card">
          <h3>Current Order</h3>
          <p>Status: {currentOrder.status}</p>
          <ul>
            {currentOrder.items.map((item, i) => (
              <li key={i}>
                <img src={item.image} alt={item.name} className="order-item-img" />
                {item.name} ({item.type}) - ${item.price.toFixed(2)}
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Order History */}
      {orderHistory.length > 0 && (
        <div className="order-history-section">
          <h3>Order History</h3>
          <button className="clear-history-btn" onClick={handleClearHistory}>
            Clear History
          </button>
          {orderHistory.map((order, i) => (
            <div key={i} className="order-history-card">
              <p>Status: {order.status}</p>
              <ul>
                {order.items.map((item, j) => (
                  <li key={j}>
                    <img src={item.image} alt={item.name} className="order-item-img" />
                    {item.name} ({item.type}) - ${item.price.toFixed(2)}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}

      {!currentOrder && orderHistory.length === 0 && <p>No orders yet.</p>}
    </div>
  );
};

export default OrderTracking;
