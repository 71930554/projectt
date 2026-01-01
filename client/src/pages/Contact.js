import React, { useEffect, useState } from "react";
import axios from "axios";
import "../styles/Contact.css";

const API_BASE = "http://localhost:8080";
const API = `${API_BASE}/contact`;

export default function Contact() {
  const [form, setForm] = useState({ fname: "", email: "", message: "" });
  const [messages, setMessages] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({ fname: "", email: "", message: "" });

  const fetchMessages = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await axios.get(API);
      setMessages(Array.isArray(res.data) ? res.data : []);
    } catch {
      setMessages([]);
      setError(`Cannot load messages. API not reachable: ${API_BASE}`);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMessages();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await axios.post(API, form);
      setForm({ fname: "", email: "", message: "" });
      fetchMessages();
    } catch {
      setError("Failed to send message");
    }
  };

  const startEdit = (m) => {
    setEditingId(m.id);
    setEditForm({
      fname: m.fname,
      email: m.email,
      message: m.message
    });
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditForm({ fname: "", email: "", message: "" });
  };

  const saveEdit = async (id) => {
    try {
      await axios.put(`${API}/${id}`, editForm);
      cancelEdit();
      fetchMessages();
    } catch {
      setError("Update failed");
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`${API}/${id}`);
      fetchMessages();
    } catch {
      setError("Delete failed");
    }
  };

  return (
    <div className="contact-page">
      <h1>Contact Us</h1>

      <form className="contact-form" onSubmit={handleSubmit}>
        <input
          name="fname"
          value={form.fname}
          onChange={handleChange}
          placeholder="Full Name"
          required
        />
        <input
          name="email"
          value={form.email}
          onChange={handleChange}
          placeholder="Email"
          required
        />
        <textarea
          name="message"
          value={form.message}
          onChange={handleChange}
          placeholder="Message"
          rows="4"
          required
        />
        <button type="submit">Send Message</button>
        {error && <p className="error">{error}</p>}
      </form>

      <h2>Messages Table</h2>

      {loading ? (
        <p>Loading...</p>
      ) : (
        <table className="messages-table">
          <thead>
            <tr>
              <th>Full Name</th>
              <th>Email</th>
              <th>Message</th>
              <th>Created At</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {messages.length === 0 ? (
              <tr>
                <td colSpan="5" style={{ textAlign: "center" }}>
                  No messages yet
                </td>
              </tr>
            ) : (
              messages.map((m) => (
                <tr key={m.id}>
                  <td>
                    {editingId === m.id ? (
                      <input
                        name="fname"
                        value={editForm.fname}
                        onChange={(e) =>
                          setEditForm({ ...editForm, fname: e.target.value })
                        }
                      />
                    ) : (
                      m.fname
                    )}
                  </td>
                  <td>
                    {editingId === m.id ? (
                      <input
                        name="email"
                        value={editForm.email}
                        onChange={(e) =>
                          setEditForm({ ...editForm, email: e.target.value })
                        }
                      />
                    ) : (
                      m.email
                    )}
                  </td>
                  <td>
                    {editingId === m.id ? (
                      <input
                        name="message"
                        value={editForm.message}
                        onChange={(e) =>
                          setEditForm({ ...editForm, message: e.target.value })
                        }
                      />
                    ) : (
                      m.message
                    )}
                  </td>
                  <td>{m.created_at || ""}</td>
                  <td>
                    {editingId === m.id ? (
                      <>
                        <button type="button" onClick={() => saveEdit(m.id)}>
                          Save
                        </button>
                        <button type="button" onClick={cancelEdit}>
                          Cancel
                        </button>
                      </>
                    ) : (
                      <>
                        <button type="button" onClick={() => startEdit(m)}>
                          Edit
                        </button>
                        <button type="button" onClick={() => handleDelete(m.id)}>
                          Delete
                        </button>
                      </>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      )}
    </div>
  );
}