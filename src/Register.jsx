import React, { useState } from "react";
import "./Register.css"

function Register({ onBack }) {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    course: "Web Development (React & Node.js)",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className="register-section">
      <div className="register-card">
        <button type="button" className="back-btn" onClick={onBack}>
          ← Back to Home
        </button>

        {submitted ? (
          <div className="register-success">
            <h2>Registration Received!</h2>
            <p>
              Thank you, <strong>{formData.fullName}</strong>. Our admissions
              team will contact you shortly regarding{" "}
              <strong>{formData.course}</strong>.
            </p>
            <button className="btn btn-primary" onClick={onBack}>
              Return to Homepage
            </button>
          </div>
        ) : (
          <>
            <h2>Enroll at Zetta Academy</h2>
            <p>Fill out the form below to reserve your spot.</p>

            <form onSubmit={handleSubmit} className="register-form">
              <label>
                Full Name
                <input
                  type="text"
                  name="fullName"
                  required
                  placeholder="Enter your full name"
                  value={formData.fullName}
                  onChange={handleChange}
                />
              </label>

              <label>
                Email Address
                <input
                  type="email"
                  name="email"
                  required
                  placeholder="you@example.com"
                  value={formData.email}
                  onChange={handleChange}
                />
              </label>

              <label>
                Phone / WhatsApp Number
                <input
                  type="tel"
                  name="phone"
                  required
                  placeholder="+234 800 000 0000"
                  value={formData.phone}
                  onChange={handleChange}
                />
              </label>

              <label>
                Preferred Track
                <select
                  name="course"
                  value={formData.course}
                  onChange={handleChange}
                >
                  <option>Frontend Development (HTML, CSS, JS, React)</option>
                  <option>Backend Development (Python, Django, Node.js)</option>
                  <option>Full-Stack Web Development</option>
                  <option>Java / C# Software Engineering</option>
                </select>
              </label>

              <button type="submit" className="btn btn-primary">
                Complete Registration
              </button>
            </form>
          </>
        )}
      </div>
    </section>
  );
}

export default Register;
