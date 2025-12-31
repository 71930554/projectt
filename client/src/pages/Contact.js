import React, { useEffect, useState } from "react";
import axios from "axios";
import "../styles/Contact.css";


function Contact() {
  const [form, setForm] = useState({
    fname: "",
    email: "",
    message: "",
  });

  const [rows, setRows] = useState([]);
  const [error, setError] = useState("");

  
  useEffect(() => {
    const fetchMessages = async () => {
      try {
        const res = await axios.get("http://localhost:5000/contact");
        setRows(res.data);
      } catch (err) {
        console.log(err);
        setError("Cannot load messages (server not running?)");
      }
    };
    fetchMessages();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!form.fname || !form.email || !form.message) {
      setError("Please fill all fields.");
      return;
    }

    try {
      const res = await axios.post("http://localhost:5000/contact", form);

      const newRow = {
        id: res.data.id,
        fname: form.fname,
        email: form.email,
        message: form.message,
        created_at: res.data.created_at,
      };

      setRows([newRow, ...rows]);
      setForm({ fname: "", email: "", message: "" });
    } catch (err) {
      console.log(err);
      setError("Something went wrong: Network Error");
    }
  };

  return (
    <div className="contact-page">
      <h1>Contact Us</h1>

      <form className="contact-form" onSubmit={handleSubmit}>
        <label>Full Name</label>
        <input
          name="fname"
          value={form.fname}
          onChange={handleChange}
          placeholder="Enter full name..."
          type="text"
        />

        <label>Email</label>
        <input
          name="email"
          value={form.email}
          onChange={handleChange}
          placeholder="Enter email..."
          type="email"
        />

        <label>Message</label>
        <textarea
          name="message"
          value={form.message}
          onChange={handleChange}
          placeholder="Enter message..."
          rows="5"
        />

        <button type="submit">Send Message</button>
        {error && <p className="error">{error}</p>}
      </form>

      <h2 className="table-title">Messages Table</h2>

      <div className="table-wrap">
        <table className="contact-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Full Name</th>
              <th>Email</th>
              <th>Message</th>
              <th>Date</th>
            </tr>
          </thead>

          <tbody>
            {rows.length === 0 ? (
              <tr>
                <td colSpan="5" style={{ textAlign: "center" }}>
                  No messages yet.
                </td>
              </tr>
            ) : (
              rows.map((r) => (
                <tr key={r.id}>
                  <td>{r.id}</td>
                  <td>{r.fname}</td>
                  <td>{r.email}</td>
                  <td>{r.message}</td>
                  <td>
                    {r.created_at ? new Date(r.created_at).toLocaleString() : "-"}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Contact;
