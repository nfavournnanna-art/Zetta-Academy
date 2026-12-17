import React from "react";

export default function WhatsAppButton() {
  const phoneNumber = "2349055887315"; // Replace with your WhatsApp number (e.g. 2348012345678)
  const text = encodeURIComponent(
    "Hello Zetta Academy! I would like to ask about your tech courses.",
  );

  return (
    <a
      href={`https://wa.me{phoneNumber}?text=${text}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      style={{
        position: "fixed",
        bottom: "24px",
        right: "24px",
        backgroundColor: "#25D366",
        color: "#ffffff",
        padding: "12px 20px",
        borderRadius: "50px",
        fontWeight: "600",
        fontSize: "0.95rem",
        boxShadow: "0 6px 20px rgba(0, 0, 0, 0.35)",
        zIndex: 999,
        display: "flex",
        alignItems: "center",
        gap: "8px",
        textDecoration: "none",
      }}
    >
      <span>💬</span> Chat with Us
    </a>
  );
}
