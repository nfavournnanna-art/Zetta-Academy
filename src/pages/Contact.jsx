import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./CourseDetails.css";
import "./FormPages.css";

export default function Contact() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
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

        {sent ? (
          <div className="success-message">
            <strong>Message Sent!</strong>
            <p style={{ marginTop: "6px" }}>
              Thank you for contacting Zetta Academy. Our support team will
              reply shortly.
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
                className="form-input"
                placeholder="Enter your name"
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Email Address</label>
              <input
                type="email"
                className="form-input"
                placeholder="Enter your email"
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Message</label>
              <textarea
                className="form-textarea"
                placeholder="How can we help you?"
                required
              ></textarea>
            </div>

            <div className="course-actions">
              <button
                type="submit"
                className="apply-course-btn"
                style={{ border: "none", cursor: "pointer" }}
              >
                Send Message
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
