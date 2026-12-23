import React from "react";
import { Link } from "react-router-dom";
import "./AcademyPages.css";

const tracks = [
  {
    title: "Full-Stack Software Engineering",
    duration: "16 Weeks",
    mode: "Live Online & Lagos Hybrid",
    priceNGN: "₦350,000",
    priceUSD: "$250 USD (Installments available)",
    description:
      "Master React, Node.js, databases, and cloud deployment by shipping real production applications.",
    highlights: [
      "Modern JavaScript & TypeScript",
      "REST APIs & Database Architecture",
      "Capstone Portfolio & Mock Interviews",
    ],
    featured: true,
  },
  {
    title: "Cybersecurity & Ethical Hacking",
    duration: "14 Weeks",
    mode: "Live Online",
    priceNGN: "₦300,000",
    priceUSD: "$215 USD (Installments available)",
    description:
      "Learn network defense, penetration testing, vulnerability assessment, and incident response.",
    highlights: [
      "Hands-on Lab Simulations",
      "Threat Detection & SIEM Tools",
      "Security Certification Prep",
    ],
    featured: false,
  },
  {
    title: "Product Design & Frontend UI",
    duration: "12 Weeks",
    mode: "Live Online",
    priceNGN: "₦220,000",
    priceUSD: "$160 USD (Installments available)",
    description:
      "Bridge UI/UX research in Figma with responsive, accessible frontend development.",
    highlights: [
      "Design Systems & Prototyping",
      "HTML5, CSS3 & React Fundamentals",
      "3 End-to-End Case Studies",
    ],
    featured: false,
  },
];

export default function Bootcamps() {
  return (
    <div className="za-page">
      <section className="za-hero">
        {/* <span className="za-badge">Intensive Career Tracks</span> */}
        <h1>Launch Your Tech Career with Zetta Bootcamps</h1>
        <p>
          Project-driven, mentor-led cohorts designed to take you from
          foundational skills to job-ready engineering and design roles.
        </p>
        <Link to="/apply" className="za-btn-primary">
          Apply for Next Cohort
        </Link>
      </section>

      <div className="za-container">
        <h2 className="za-section-title">Upcoming Bootcamp Tracks</h2>
        <p className="za-section-subtitle">
          Small cohort sizes, live code reviews, and flexible 2-part tuition
          installments.
        </p>

        <div className="za-grid">
          {tracks.map((track) => (
            <div
              key={track.title}
              className={`za-card ${track.featured ? "featured" : ""}`}
            >
              <div>
                <div className="za-meta">
                  <span className="za-pill">{track.duration}</span>
                  <span className="za-pill">{track.mode}</span>
                </div>
                <h3>{track.title}</h3>
                <div className="za-price-box">
                  <span className="za-price-ngn">{track.priceNGN}</span>
                  <span className="za-price-usd">{track.priceUSD}</span>
                </div>
                <p>{track.description}</p>
                <ul className="za-list">
                  {track.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <Link
                to="/apply"
                className="za-btn-primary"
                style={{ textAlign: "center" }}
              >
                Enroll Now
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
