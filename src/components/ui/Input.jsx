import React from "react";

/**
 * Reusable Input Component
 */
export default function Input({
  label,
  error,
  className = "",
  ...props
}) {
  return (
    <div className={className} style={{ marginBottom: "var(--spacing-md)" }}>
      {label && (
        <label
          style={{
            display: "block",
            marginBottom: "6px",
            fontSize: "var(--font-size-sm)",
            fontWeight: 600,
            color: "var(--gray-700)",
          }}
        >
          {label}
        </label>
      )}
      <input
        style={{
          width: "100%",
          padding: "10px 12px",
          borderRadius: "var(--border-radius)",
          border: `1px solid ${error ? "var(--error)" : "var(--border-color)"}`,
          fontSize: "var(--font-size-base)",
          outline: "none",
          transition: "var(--transition)",
        }}
        onFocus={(e) => {
          e.target.style.borderColor = error ? "var(--error)" : "var(--primary)";
          e.target.style.boxShadow = `0 0 0 2px ${
            error ? "rgba(239, 68, 68, 0.15)" : "rgba(30, 94, 255, 0.15)"
          }`;
        }}
        onBlur={(e) => {
          e.target.style.borderColor = error ? "var(--error)" : "var(--border-color)";
          e.target.style.boxShadow = "";
        }}
        {...props}
      />
      {error && (
        <div
          style={{
            marginTop: "4px",
            fontSize: "var(--font-size-xs)",
            color: "var(--error)",
          }}
        >
          {error}
        </div>
      )}
    </div>
  );
}


