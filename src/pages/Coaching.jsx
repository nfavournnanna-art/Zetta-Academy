import React from "react";
import { Link } from "react-router-dom";
import "./AcademyPages.css";

const plans = [
  {
    title: "Single Strategy & Code Review",
    tag: "60 Minutes",
    priceNGN: "₦25,000",
    priceUSD: "$20 USD / session",
    description:
      "Ideal for debugging a stubborn project, reviewing your portfolio, or preparing for a technical interview.",
    features: [
      "Live screen-share pairing",
      "Actionable feedback & roadmap",
      "Session recording & notes",
    ],
    featured: false,
  },
  {
    title: "Monthly Career Accelerator",
    tag: "4 Sessions / Month",
    priceNGN: "₦85,000",
    priceUSD: "$65 USD / month",
    description:
      "Ongoing 1-on-1 mentorship to keep you accountable while learning full-stack development, design, or product management.",
    features: [
      "Weekly 60-minute 1-on-1 calls",
      "Async WhatsApp/Slack code support",
      "Custom learning milestones",
    ],
    featured: true,
  },
  {
    title: "Founder & Capstone Build",
    tag: "8 Sessions",
    priceNGN: "₦160,000",
    priceUSD: "$120 USD / package",
    description:
      "Dedicated architectural guidance to take your startup MVP or final-year software project from idea to live deployment.",
    features: [
      "System design & stack selection",
      "Deployment & CI/CD setup",
      "Security & performance review",
    ],
    featured: false,
  },
];

export default function Coaching() {
  return (
    <div className="za-page">
      <section className="za-hero">
        {/* <span className="za-badge">Personalized Mentorship</span> */}
        <h1>1-on-1 Technical & Career Coaching</h1>
        <p>
          Accelerate your growth with private sessions tailored to your exact
          codebase, career goals, and schedule.
        </p>
        <Link to="/apply" className="za-btn-primary">
          Book a Discovery Session
        </Link>
      </section>

      <div className="za-container">
        <h2 className="za-section-title">Choose Your Mentorship Format</h2>
        <p className="za-section-subtitle">
          Direct access to practicing engineers, product designers, and
          cybersecurity specialists.
        </p>

        <div className="za-grid">
          {plans.map((plan) => (
            <div
              key={plan.title}
              className={`za-card ${plan.featured ? "featured" : ""}`}
            >
              <div>
                <div className="za-meta">
                  <span className="za-pill">{plan.tag}</span>
                </div>
                <h3>{plan.title}</h3>
                <div className="za-price-box">
                  <span className="za-price-ngn">{plan.priceNGN}</span>
                  <span className="za-price-usd">{plan.priceUSD}</span>
                </div>
                <p>{plan.description}</p>
                <ul className="za-list">
                  {plan.features.map((feat) => (
                    <li key={feat}>{feat}</li>
                  ))}
                </ul>
              </div>
              <Link
                to="/apply"
                className="za-btn-primary"
                style={{ textAlign: "center" }}
              >
                Get Started
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
