import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./CourseDetails.css";
import "./FormPages.css";

export default function Contact() {
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const response = await fetch(
        "https://zetta-web.nfavournnanna" + ".workers.dev/api/contact",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData),
        },
      );

      const data = await response.json();

      if (data.success) {
        setSent(true);
      } else {
        setError(data.message || "Could not send message. Please try again.");
      }
    } catch (err) {
      setError(
        "Could not connect to server. Make sure your backend is running.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="course-page">
      <div className="course-card">
        <h1 className="course-title">Contact Us</h1>
        <p className="course-description">
          Have questions about our tech bootcamps, corporate training, or web
          services? Reach out to us anytime.
        </p>

        {/* Contact Details Cards */}
        <div className="contact-info-grid">
          <div className="contact-item">
            <h4>📍 Location</h4>
            <p>Abakaliki, Ebonyi State, Nigeria</p>
          </div>
          <div className="contact-item">
            <h4>📞 Phone / WhatsApp</h4>
            <p>+234 800 000 0000</p>
          </div>
          <div className="contact-item">
            <h4>✉️ Email</h4>
            <p>admissions@zettaacademy.com</p>
          </div>
        </div>

        {error && (
          <div
            style={{
              backgroundColor: "rgba(239, 68, 68, 0.15)",
              border: "1px solid #ef4444",
              color: "#fca5a5",
              padding: "12px",
              borderRadius: "8px",
              marginBottom: "16px",
              fontSize: "0.9rem",
            }}
          >
            {error}
          </div>
        )}

        {sent ? (
          <div className="success-message">
            <strong>Message Sent, {formData.name}!</strong>
            <p style={{ marginTop: "6px" }}>
              Thank you for contacting Zetta Academy. Our support team will
              reply to <strong>{formData.email}</strong> shortly.
            </p>
            <div style={{ marginTop: "16px" }}>
              <Link to="/" className="apply-course-btn">
                Back to Home
              </Link>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label">Your Name</label>
              <input
                type="text"
                name="name"
                className="form-input"
                placeholder="Enter your name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Email Address</label>
              <input
                type="email"
                name="email"
                className="form-input"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Message</label>
              <textarea
                name="message"
                className="form-textarea"
                placeholder="How can we help you?"
                value={formData.message}
                onChange={handleChange}
                required
              ></textarea>
            </div>

            <div className="course-actions">
              <button
                type="submit"
                className="apply-course-btn"
                style={{ border: "none", cursor: "pointer" }}
                disabled={loading}
              >
                {loading ? "Sending..." : "Send Message"}
              </button>
              <Link to="/" className="back-home-link">
                ← Back to Home
              </Link>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
