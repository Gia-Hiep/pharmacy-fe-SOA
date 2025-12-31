import React from "react";

/**
 * Badge Component for status indicators and roles
 * @param {string} variant - 'default' | 'success' | 'warning' | 'error' | 'info' | 'role-admin' | 'role-pharmacist' | 'role-cashier' | 'role-inventory' | 'status-active' | 'status-disabled' | 'status-onleave'
 * @param {boolean} showDot - Show dot indicator (for status badges)
 */
export default function Badge({
  children,
  variant = "default",
  showDot = false,
}) {
  const variants = {
    default: {
      background: "var(--gray-200)",
      color: "var(--gray-800)",
    },
    success: {
      background: "#d1fae5",
      color: "#065f46",
    },
    warning: {
      background: "#fef3c7",
      color: "#92400e",
    },
    error: {
      background: "#fee2e2",
      color: "#991b1b",
    },
    info: {
      background: "#dbeafe",
      color: "#1e40af",
    },
    // Role variants
    "role-admin": {
      background: "#ede9fe",
      color: "#6d28d9",
    },
    "role-pharmacist": {
      background: "#cffafe",
      color: "#0e7490",
    },
    "role-cashier": {
      background: "#fef3c7",
      color: "#d97706",
    },
    "role-inventory": {
      background: "#fce7f3",
      color: "#be185d",
    },
    // Status variants with dot
    "status-active": {
      background: "#d1fae5",
      color: "#065f46",
      dotColor: "#10b981",
    },
    "status-disabled": {
      background: "#fee2e2",
      color: "#991b1b",
      dotColor: "#ef4444",
    },
    "status-onleave": {
      background: "#fef3c7",
      color: "#92400e",
      dotColor: "#f59e0b",
    },
  };

  const style = variants[variant] || variants.default;

  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: "6px",
        padding: "4px 10px",
        borderRadius: "12px",
        fontSize: "var(--font-size-xs)",
        fontWeight: 600,
        textTransform: "uppercase",
        letterSpacing: "0.5px",
        background: style.background,
        color: style.color,
      }}
    >
      {showDot && style.dotColor && (
        <span
          style={{
            width: "6px",
            height: "6px",
            borderRadius: "50%",
            backgroundColor: style.dotColor,
            display: "inline-block",
          }}
        />
      )}
      {children}
    </span>
  );
}
