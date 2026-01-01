const express = require("express");
const mysql = require("mysql");
const cors = require("cors");

const app = express();
const port = 8080;

app.use(cors({
  origin: "http://localhost:3000",
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type"],
  credentials: false
}));

app.options("*", cors());

app.use(express.json());

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "Realstate_db"
});

db.connect(err => {
  if (err) {
    console.error(err);
    return;
  }
  console.log("MySQL connected");
});

app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

app.post("/contact", (req, res) => {
  const { fullName, email, message } = req.body;

  const q = "INSERT INTO messages (fullName, email, message) VALUES (?, ?, ?)";
  db.query(q, [fullName, email, message], (err) => {
    if (err) {
      return res.status(500).json(err);
    }
    res.json({ success: true });
  });
});

app.get("/contact", (req, res) => {
  db.query("SELECT * FROM messages ORDER BY id DESC", (err, data) => {
    if (err) {
      return res.status(500).json(err);
    }
    res.json(data);
  });
});

app.listen(port, () => {
  console.log("Server running on port " + port);
});