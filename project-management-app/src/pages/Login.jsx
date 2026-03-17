// src/pages/Login.jsx
import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { login } from "../store/slices/authSlice";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const users = useSelector((state) => state.users.list); // ✅ FIX

  const handleSubmit = (e) => {
    e.preventDefault();

    const existingUser = users.find(
      (u) => u.email === email && u.password === password
    );

    if (!existingUser) {
      setError("Invalid email or password");
      return;
    }

    dispatch(
      login({
        email: existingUser.email,
        name: existingUser.name, // ✅ FIX: send name
        role: existingUser.role,
      })
    );

    navigate("/dashboard");
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>Login</h2>
        {error && <p style={styles.error}>{error}</p>}
        <form onSubmit={handleSubmit} style={styles.form}>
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
          <button type="submit" style={styles.button}>Login</button>
        </form>
        <p>Don't have an account? <a href="/signup">Sign Up</a></p>
      </div>
    </div>
  );
}

const styles = {
  container: { display: "flex", justifyContent: "center", alignItems: "center", height: "100vh", background: "#121212" },
  card: { padding: "40px", borderRadius: "8px", background: "#1e1e1e", width: "350px", textAlign: "center" },
  title: { marginBottom: "20px", color: "#fff" },
  form: { display: "flex", flexDirection: "column", gap: "15px" },
  input: { padding: "10px", borderRadius: "4px", border: "1px solid #333", background: "#2c2c2c", color: "#fff" },
  button: { padding: "10px", background: "#007bff", border: "none", borderRadius: "4px", color: "#fff", cursor: "pointer" },
  error: { color: "#ff6b6b" },
};
