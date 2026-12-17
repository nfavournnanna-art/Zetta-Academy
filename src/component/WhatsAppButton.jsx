import React from "react";

export default function WhatsAppButton() {
  // Make sure "api." is right after "https://" on the line below:
  const url = new URL("https://whatsapp.com");
  url.searchParams.set("phone", "2349055887315");
  url.searchParams.set(
    "text",
    "Hello Zetta Academy! I would like to ask about your tech courses.",
  );

  return (
    <a
      href={url.toString()}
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
