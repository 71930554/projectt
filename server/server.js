const express = require("express");
const mysql = require("mysql");
const cors = require("cors");

const app = express();
const port = 5000;

app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "realstate_db",
});

db.connect((err) => {
  if (err) {
    console.error("MySQL connection failed:", err);
  } else {
    console.log("MySQL connected successfully");
  }
});

app.get("/contact", (req, res) => {
  const q = `
    SELECT id, fname, email, message, created_at
    FROM contact_messages
    ORDER BY id DESC
  `;

  db.query(q, (err, data) => {
    if (err) {
      console.log(err);
      return res.json(err);
    }
    return res.json(data);
  });
});

// POST new message
app.post("/contact", (req, res) => {
  const { fname, email, message } = req.body;

  const q = `
    INSERT INTO contact_messages (fname, email, message)
    VALUES (?, ?, ?)
  `;

  db.query(q, [fname, email, message], (err, result) => {
    if (err) {
      console.log(err);
      return res.json(err);
    }

    // رجّع id + created_at مثل ما تحتاج بالفرونت
    const q2 = "SELECT id, created_at FROM contact_messages WHERE id = ?";
    db.query(q2, [result.insertId], (err2, data2) => {
      if (err2) {
        console.log(err2);
        return res.json(err2);
      }
      return res.json({
        id: data2[0].id,
        created_at: data2[0].created_at,
      });
    });
  });
});


app.post("/login", (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json("Username and password are required");
  }

  const q = "SELECT id, username FROM users WHERE username = ? AND password = ?";
  db.query(q, [username, password], (err, data) => {
    if (err) return res.status(500).json(err);

    if (data.length === 0) {
      return res.status(401).json("Invalid credentials");
    }

    return res.json(data[0]);
  });
});


app.listen(port, () => {
  console.log("Server running on port " + port);
});
