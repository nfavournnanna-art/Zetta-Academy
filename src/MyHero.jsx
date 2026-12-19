import React from "react";
import StackIcon from "tech-stack-icons";
import HeroImage from "./assets/HeroImage.jpg";

function MyHero({ onGetStarted }) {
  const languages = [
    { name: "js", label: "JavaScript" },
    { name: "python", label: "Python" },
    { name: "reactjs", label: "React" },
    { name: "java", label: "Java" },
    { name: "csharp", label: "C#" },
    { name: "php", label: "PHP" },
    { name: "nodejs", label: "Node.js" },
    { name: "mongodb", label: "MongoDB" },
    { name: "django", label: "Django" },
    { name: "rust", label: "Rust" },
  ];

  const handleLearnMore = () => {
    const targetSection =
      document.getElementById("why-choose-us") ||
      document.getElementById("courses");

    if (targetSection) {
      targetSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="hero-container">
      <div className="hero-content">
        {/* <span className="hero-badge">Practical Tech & Creative Training</span> */}

        <h1 className="hero-title">
          Your Gateway to Tech and Creative
          <span className="highlight"> Mastery</span>
        </h1>

        <p className="hero-subtitle">
          Build job-ready skills through hands-on projects, expert mentorship,
          and industry-standard tools—designed to take you from beginner to
          builder.
        </p>

        <div className="hero-buttons">
          <button className="btn btn-primary" onClick={onGetStarted}>
            Get Started
          </button>
          <button className="btn btn-secondary" onClick={handleLearnMore}>
            Learn More
          </button>
        </div>

        <div className="hero-trust">
          <span>✦ Project-Based Learning</span>
          <span>✦ Expert Mentors</span>
          <span>✦ Career Support</span>
        </div>

        <div className="tech-icons-marquee">
          <div className="tech-icons-track">
            {[...languages, ...languages].map((lang, index) => (
              <div key={`${lang.name}-${index}`} className="tech-icon-item">
                <StackIcon name={lang.name} />
                <span className="tech-icon-label">{lang.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="hero-image-wrapper">
        <img
          src={HeroImage}
          alt="Students learning tech"
          className="hero-image"
        />
      </div>
    </section>
  );
}

export default MyHero;
