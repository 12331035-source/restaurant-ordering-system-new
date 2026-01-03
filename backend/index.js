const express = require("express");
const cors = require("cors");
const db = require("./db");

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

// ---------------------
// Test route
// ---------------------
app.get("/", (req, res) => {
  res.send("Backend is running");
});

// ---------------------
// LOGIN ROUTE
// ---------------------
app.post("/api/users/login", (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ message: "Username and password required" });
  }

  const sql = `
    SELECT id, username, balance
    FROM users
    WHERE username = ? AND password = ?
    LIMIT 1
  `;

  db.query(sql, [username, password], (err, results) => {
    if (err) return res.status(500).json({ message: "Database error" });
    if (results.length === 0) return res.status(401).json({ message: "Invalid credentials" });

    const user = results[0];
    res.json({
      user: {
        id: user.id,
        username: user.username,
        balance: Number(user.balance)
      }
    });
  });
});

// ---------------------
// CHECKOUT ROUTE
// ---------------------
app.post("/api/orders/checkout", (req, res) => {
  const { userId, total, cartItems, delivery } = req.body;

  if (!userId || !total || !cartItems || !delivery) {
    return res.status(400).json({ message: "Missing order data" });
  }

  const { fullName, address, phone } = delivery;
  if (!fullName || !address || !phone) {
    return res.status(400).json({ message: "Delivery info incomplete" });
  }

  // 1️⃣ Check user balance
  db.query("SELECT balance FROM users WHERE id = ?", [userId], (err, results) => {
    if (err) return res.status(500).json({ message: "Database error" });
    if (results.length === 0) return res.status(404).json({ message: "User not found" });

    const currentBalance = Number(results[0].balance);
    if (currentBalance < total) return res.status(400).json({ message: "Insufficient balance" });

    const newBalance = currentBalance - total;

    // 2️⃣ Update balance
    db.query("UPDATE users SET balance = ? WHERE id = ?", [newBalance, userId], (err) => {
      if (err) return res.status(500).json({ message: "Failed to update balance" });

      // 3️⃣ Save order to DB (optional)
      const orderSql = `
        INSERT INTO orders (user_id, items, total, delivery_name, delivery_address, delivery_phone)
        VALUES (?, ?, ?, ?, ?, ?)
      `;
      db.query(
        orderSql,
        [
          userId,
          JSON.stringify(cartItems),
          total,
          fullName,
          address,
          phone
        ],
        (err, result) => {
          if (err) return res.status(500).json({ message: "Failed to save order" });

          res.json({ message: "Order placed successfully", newBalance });
        }
      );
    });
  });
});

// ---------------------
// GET USER ORDERS
// ---------------------
app.get("/api/orders/:userId", (req, res) => {
  const userId = req.params.userId;

  db.query(
    "SELECT * FROM orders WHERE user_id = ? ORDER BY created_at DESC",
    [userId],
    (err, results) => {
      if (err) return res.status(500).json({ message: "Database error" });

      // Parse JSON items
      const orders = results.map((order) => ({
        ...order,
        items: JSON.parse(order.items)
      }));

      res.json({ orders });
    }
  );
});

// ---------------------
// START SERVER
// ---------------------
app.listen(PORT, () => {
  console.log(`Backend running at http://localhost:${PORT}`);
});
// ---------------------
// CONTACT ROUTE
// ---------------------
app.post("/api/contact", (req, res) => {
  const { name, email, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ message: "All fields are required" });
  }

  const sql = "INSERT INTO contacts (name, email, message) VALUES (?, ?, ?)";
  db.query(sql, [name, email, message], (err, result) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ message: "Database error" });
    }

    res.json({ message: "Message sent successfully!" });
  });
});


