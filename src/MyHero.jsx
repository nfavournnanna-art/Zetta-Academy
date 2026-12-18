import React from "react";
import StackIcon from "tech-stack-icons";
import HeroImage from "./assets/HeroImage.jpg";

function MyHero() {
  const languages = [
    { name: "js", label: "JavaScript" },
    { name: "python", label: "Python" },
    { name: "reactjs", label: "React" },
    { name: "java", label: "Java" },
    { name: "csharp", label: "C#" },
    { name: "php", label: "PHP" },
    { name: "nodejs", label: "NodeJs" },
    { name: "mongodb", label: "MongoDB" },
    { name: "django", label: "Django" },
    { name: "rust", label: "Rust" },
  ];

  return (
    <section className="hero-container">
      <div className="hero-content">
        <h1 className="hero-title">
          Your Gateway to Tech and Creative
          <span className="highlight"> Mastery</span>
        </h1>

        <div className="hero-buttons">
          <button className="btn btn-primary">Get Started</button>
          <button className="btn btn-secondary">Learn More</button>
        </div>

        <div className="tech-icons-marquee">
          <div className="tech-icons-track">
            {[...languages, ...languages].map((lang, index) => (
              <div
                key={`${lang.name}-${index}`}
                className="tech-icon-item"
                title={lang.label}
              >
                <StackIcon name={lang.name} />
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="hero-image-wrapper">
        <img src={HeroImage} alt="Hero image" className="hero-image" />
      </div>
    </section>
  );
}

export default MyHero;
