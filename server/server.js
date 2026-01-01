const express = require("express");
const mysql = require("mysql");
const cors = require("cors");

const app = express();
const port = 8080;

app.use(cors({
  origin: [/^http:\/\/localhost:\d+$/],
  credentials: true
}));

app.use(express.json());

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "realstate_db"
});

db.connect(err => {
  if (err) {
    console.log(err);
    return;
  }
  console.log("DB connected");
});

app.post("/login", (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ message: "Missing fields" });
  }

  const sql = "SELECT id, username, email, password FROM users WHERE username = ? LIMIT 1";
  db.query(sql, [username], (err, rows) => {
    if (err) return res.status(500).json({ message: "DB error" });
    if (rows.length === 0) {
      return res.status(401).json({ message: "Invalid username or password" });
    }

    const user = rows[0];
    if (user.password !== password) {
      return res.status(401).json({ message: "Invalid username or password" });
    }

    res.json({
      id: user.id,
      username: user.username,
      email: user.email
    });
  });
});

app.get("/contact", (req, res) => {
  const sql = "SELECT * FROM contact_messages ORDER BY id DESC";
  db.query(sql, (err, result) => {
    if (err) return res.status(500).json({ message: "DB error" });
    res.json(result);
  });
});

app.post("/contact", (req, res) => {
  const { fname, email, message } = req.body;

  if (!fname || !email || !message) {
    return res.status(400).json({ message: "Missing fields" });
  }

  const sql = "INSERT INTO contact_messages (fname, email, message) VALUES (?, ?, ?)";
  db.query(sql, [fname, email, message], (err, result) => {
    if (err) return res.status(500).json({ message: "DB error" });

    res.json({
      id: result.insertId,
      fname,
      email,
      message
    });
  });
});

app.listen(port, () => {
  console.log("Server running on port " + port);
});