import React from "react";
import { useNavigate, useParams } from "react-router-dom";

const SERVICE_DATA = {
  "web-design": {
    badge: "Digital Solutions",
    title: "Web Design & UI/UX Development",
    subtitle:
      "Fast, mobile-first websites and modern interfaces engineered to convert visitors into loyal customers.",
    features: [
      {
        heading: "Custom Responsive Websites",
        text: "Tailored React and modern web builds that look sharp across phones, tablets, and desktops.",
      },
      {
        heading: "UI/UX Wireframing & Prototyping",
        text: "Clean user flows, accessible layouts, and cohesive brand design systems.",
      },
      {
        heading: "Speed & Conversion Optimization",
        text: "Lightweight assets, clear call-to-actions, and smooth interactive components.",
      },
    ],
    whatsappText:
      "Hello Zetta Academy! I would like to inquire about your Web Design & UI/UX services.",
  },
  "cloud-hosting": {
    badge: "Infrastructure & DevOps",
    title: "Cloud Hosting & Deployment",
    subtitle:
      "Reliable, secure, and scalable hosting setups so your applications stay online and load fast globally.",
    features: [
      {
        heading: "Managed Cloud Deployment",
        text: "End-to-end setup on AWS, Vercel, Netlify, DigitalOcean, or custom VPS servers.",
      },
      {
        heading: "SSL Security & Domain Configuration",
        text: "Free HTTPS certificates, custom DNS routing, and automated backup pipelines.",
      },
      {
        heading: "CI/CD & Performance Monitoring",
        text: "Automated Git deployments with zero-downtime updates and uptime alerts.",
      },
    ],
    whatsappText:
      "Hello Zetta Academy! I need help with Cloud Hosting & Deployment for my project.",
  },
  seo: {
    badge: "Growth & Visibility",
    title: "SEO & Search Optimization",
    subtitle:
      "Technical SEO, speed tuning, and keyword strategy to help your business rank higher on Google.",
    features: [
      {
        heading: "Technical SEO & Core Web Vitals",
        text: "Site structure audits, meta tags, schema markup, and mobile speed improvements.",
      },
      {
        heading: "On-Page & Local Search Strategy",
        text: "Targeted keyword optimization to attract high-intent clients in Nigeria and beyond.",
      },
      {
        heading: "Analytics & Search Console Setup",
        text: "Full tracking with Google Search Console and monthly ranking progress reports.",
      },
    ],
    whatsappText:
      "Hello Zetta Academy! I would like to request an SEO Optimization audit for my website.",
  },
};

function ServicePage() {
  const { serviceId } = useParams();
  const navigate = useNavigate();
  const content = SERVICE_DATA[serviceId] || SERVICE_DATA["web-design"];

  const handleWhatsAppQuote = () => {
    // Replace with your official Zetta Academy WhatsApp number (no + or spaces)
    const whatsappNumber = "2348000000000";
    const text = encodeURIComponent(content.whatsappText);
    window.open(
      `https://wa.me{whatsappNumber}?text=${text}`,
      "_blank",
      "noopener,noreferrer",
    );
  };

  return (
    <section className="service-detail-section">
      <div className="service-detail-hero">
        <span className="service-detail-badge">{content.badge}</span>
        <h1 className="service-detail-title">{content.title}</h1>
        <p className="service-detail-subtitle">{content.subtitle}</p>

        <div className="service-detail-actions">
          <button
            type="button"
            className="btn btn-primary"
            onClick={handleWhatsAppQuote}
          >
            Request a Quote on WhatsApp
          </button>
          <button
            type="button"
            className="btn btn-secondary service-detail-contact"
            onClick={() => navigate("/contact")}
          >
            Send an Inquiry
          </button>
        </div>
      </div>

      <div className="service-detail-grid">
        {content.features.map((item, idx) => (
          <div key={idx} className="service-detail-card">
            <span className="service-detail-number">0{idx + 1}</span>
            <h3>{item.heading}</h3>
            <p>{item.text}</p>
          </div>
        ))}
      </div>

      <div className="service-detail-footer">
        <button
          type="button"
          className="back-btn"
          onClick={() => navigate("/")}
        >
          ← Back to Homepage
        </button>
      </div>
    </section>
  );
}

export default ServicePage;
