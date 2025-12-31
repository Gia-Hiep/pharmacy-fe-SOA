import React from "react";

/**
 * Reusable Card Component
 */
export default function Card({ title, children, className = "", style = {} }) {
  return (
    <div
      className={className}
      style={{
        backgroundColor: "var(--bg-primary)",
        borderRadius: "var(--border-radius-lg)",
        boxShadow: "var(--shadow-sm)",
        border: "1px solid var(--border-color)",
        overflow: "hidden",
        ...style,
      }}
    >
      {title && (
        <div
          style={{
            padding: "var(--spacing-md) var(--spacing-lg)",
            borderBottom: "1px solid var(--border-color)",
            backgroundColor: "var(--gray-50)",
          }}
        >
          <h3 style={{ margin: 0, fontSize: "var(--font-size-lg)", fontWeight: 600 }}>
            {title}
          </h3>
        </div>
      )}
      <div style={{ padding: title ? "var(--spacing-lg)" : "var(--spacing-lg)" }}>
        {children}
      </div>
    </div>
  );
}


