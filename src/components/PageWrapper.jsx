import React from "react";

export default function PageWrapper({ title, children, fullWidth = false }) {
  return (
    <div
      style={{
        maxWidth: fullWidth ? "80%" : "600px",
        margin: fullWidth ? "40px auto" : "40px auto", // center horizontally
        background: "white",
        padding: "20px",
        borderRadius: "8px",
        boxShadow: "0px 4px 6px rgba(0,0,0,0.1)",
        boxSizing: "border-box",
      }}
    >
      <h2>{title}</h2>
      {children}
    </div>
  );
}
