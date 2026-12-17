import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./FormPages.css";

export default function Login() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setMessage("Welcome back! Redirecting to your dashboard...");
    setTimeout(() => navigate("/"), 1500);
  };

  return (
    <div className="form-page-wrapper">
      <div className="form-card" style={{ maxWidth: "480px" }}>
        <h1 className="form-page-title">Student Log In</h1>
        <p className="form-page-subtitle">
          Welcome back to Zetta Academy. Sign in to access your classes and
          materials.
        </p>

        {message && <div className="alert-success">{message}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Email Address</label>
            <input
              type="email"
              name="email"
              className="form-input"
              placeholder="you@example.com"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Password</label>
            <input
              type="password"
              name="password"
              className="form-input"
              placeholder="Enter your password"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>

          <div
            className="form-actions"
            style={{ flexDirection: "column", alignItems: "stretch" }}
          >
            <button type="submit" className="submit-btn">
              Log In
            </button>
          </div>
        </form>

        <p
          style={{
            marginTop: "24px",
            textAlign: "center",
            color: "#94a3b8",
            fontSize: "0.95rem",
          }}
        >
          Don't have an account yet?{" "}
          <Link to="/signup" style={{ color: "#38bdf8", fontWeight: "600" }}>
            Sign Up
          </Link>
        </p>
      </div>
    </div>
  );
}
