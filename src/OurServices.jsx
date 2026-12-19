import React from "react";
import { useNavigate } from "react-router-dom";

function OurServices() {
  const navigate = useNavigate();

  const services = [
    {
      badge: "Flagship",
      title: "Immersive Bootcamps",
      details: [
        "Full-Stack Software Engineering",
        "UI/UX Design Systems",
        "Data Science & AI Engineering",
      ],
      cta: "Explore Cohorts",
      actionType: "apply",
    },
    {
      badge: "B2B Solutions",
      title: "Enterprise Upskilling",
      details: [
        "Custom Corporate Training",
        "Tech Stack Transitioning",
        "Team Efficiency Audits",
      ],
      cta: "Get Enterprise Quote",
      actionType: "whatsapp",
      message:
        "Hello Zetta Academy! I would like to request an Enterprise Upskilling quote for our team.",
    },
    {
      badge: "1-on-1 Coaching",
      title: "Elite Mentorship",
      details: [
        "Weekly Code Reviews",
        "Career Mapping & Strategy",
        "Technical Interview Prep",
      ],
      cta: "Book a Mentor",
      actionType: "apply",
    },
  ];

  const handleButtonClick = (service) => {
    if (service.actionType === "whatsapp") {
      // Replace with your Zetta Academy WhatsApp number (e.g., 2348012345678)
      const whatsappNumber = "2348000000000";
      const text = encodeURIComponent(service.message);
      window.open(
        `https://wa.me{whatsappNumber}?text=${text}`,
        "_blank",
        "noopener,noreferrer",
      );
      return;
    }

    // Navigates straight to your <Route path="/apply" element={<Apply />} /> page
    navigate("/apply");
  };

  return (
    <section id="services" className="services-section">
      <div className="services-header">
        <h2 className="services-title">Our Services</h2>
        <p className="services-subtitle">
          Comprehensive, tailored pipelines engineered to scale technical talent
          and creative expertise.
        </p>
      </div>

      <div className="service-layout">
        {services.map((service, index) => (
          <div className="service-column" key={index}>
            <span className="service-badge">{service.badge}</span>
            <h3 className="service-column-title">{service.title}</h3>

            <ul className="service-list">
              {service.details.map((detail, idx) => (
                <li key={idx} className="service-item">
                  <span className="checkmark">✦</span>
                  <span>{detail}</span>
                </li>
              ))}
            </ul>

            <button
              type="button"
              className="service-button"
              onClick={() => handleButtonClick(service)}
            >
              {service.cta}
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}

export default OurServices;
