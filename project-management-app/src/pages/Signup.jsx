// src/pages/Signup.jsx
import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { addUser } from "../store/slices/usersSlice";  // ✅ FIXED
import { useNavigate } from "react-router-dom";

export default function Signup() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [error, setError] = useState("");

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    try {
      dispatch(
        addUser({
          name,
          email,
          password,
          role: "user",
        })
      );

      alert("Signup successful! Please login now.");
      navigate("/login");
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>Sign Up</h2>
        {error && <p style={styles.error}>{error}</p>}
        <form onSubmit={handleSubmit} style={styles.form}>
          <input
            type="text"
            placeholder="Your Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            style={styles.input}
          />
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            style={styles.input}
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            style={styles.input}
          />
          <button type="submit" style={styles.button}>
            Sign Up
          </button>
        </form>
        <p>
          Already have an account? <a href="/login">Login</a>
        </p>
      </div>
    </div>
  );
}

const styles = {
  container: { display: "flex", justifyContent: "center", alignItems: "center", height: "100vh", background: "#121212" },
  card: { padding: "40px", borderRadius: "8px", background: "#1e1e1e", width: "350px", textAlign: "center", boxShadow: "0 4px 12px rgba(0,0,0,0.5)" },
  title: { marginBottom: "20px", color: "#fff" },
  form: { display: "flex", flexDirection: "column", gap: "15px" },
  input: { padding: "10px", borderRadius: "4px", border: "1px solid #333", background: "#2c2c2c", color: "#fff" },
  button: { padding: "10px", borderRadius: "4px", border: "none", background: "#007bff", color: "#fff", cursor: "pointer" },
  error: { color: "#ff6b6b" },
};
