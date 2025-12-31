import React, { useState } from "react";
import axios from "axios";
import "../styles/login.css";
import { useNavigate } from "react-router-dom";

function Login() {
  const [form, setForm] = useState({ username: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!form.username || !form.password) {
      setError("Please enter username and password");
      return;
    }

    try {
      setLoading(true);

     
      const res = await axios.post("http://localhost:5000/login", form);

      
      localStorage.setItem("user", JSON.stringify(res.data));

      alert("Logged in as " + res.data.username);

      
      navigate("/"); 
    } catch (err) {
      
      if (err.response && err.response.status === 401) {
        setError("Invalid username or password");
      } else {
        setError("Network/Server error (is server running on 5000?)");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page login-page">
    <h1>Login</h1>

    <form className="login-form" onSubmit={handleSubmit}>
    <label>
      Username
      <input
            type="text"
            name="username"
            value={form.username}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          Password
          <input
            type="password"
            name="password"
            value={form.password}
            onChange={handleChange}
            required
          />
        </label>

      <button
          type="submit"
          className="btn btn-primary rounded-pill px-4"
          disabled={loading}
        >
        {loading ? "Logging in..." : "Login"}
        </button>

        {error && <p style={{ color: "red", marginTop: 10 }}>{error}</p>}
      </form>
    </div>
  );
}

export default Login;
