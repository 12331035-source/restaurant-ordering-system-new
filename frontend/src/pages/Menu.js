import React from "react";
import menuData from "../data/menuData";
import "./style.css";


const Menu = ({ addToCart, user }) => { // pass `user` from Navbar or parent
  const handleAddToCart = (dish) => {
    if (!user) {
      alert("Please login first to order.");
      return;
    }

    // Optional: check if user has enough balance
    if (user.balance < dish.price) {
      alert("Insufficient balance to add this item!");
      return;
    }

    addToCart(dish); // add to cart
    alert(`${dish.name} added to cart!`);
  };

  return (
    <div className="menu-container">
      <h1 className="menu-title">Our Menu</h1>
      {user && <p>Balance: ${user.balance.toFixed(2)}</p>}
      <div className="menu-grid">
        {menuData.map((dish) => (
          <div key={dish.id} className="menu-card">
            <img src={dish.image} alt={dish.name} className="menu-img" />
            <h3>{dish.name}</h3>
            <p>{dish.description}</p>
            <p className="price">${dish.price.toFixed(2)}</p>
            <button
              className="btn"
              onClick={() => handleAddToCart(dish)}
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Menu;
