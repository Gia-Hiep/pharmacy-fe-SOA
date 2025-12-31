import React from "react";

/**
 * Reusable Button Component
 * @param {Object} props
 * @param {string} props.variant - 'primary' | 'secondary' | 'danger' | 'outline'
 * @param {string} props.size - 'sm' | 'md' | 'lg'
 * @param {boolean} props.disabled
 * @param {React.ReactNode} props.children
 * @param {string} props.className
 */
export default function Button({
  variant = "primary",
  size = "md",
  disabled = false,
  children,
  className = "",
  ...props
}) {
  const baseStyles = {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: 600,
    border: "none",
    borderRadius: "var(--border-radius)",
    cursor: disabled ? "not-allowed" : "pointer",
    transition: "var(--transition)",
    fontFamily: "inherit",
  };

  const variants = {
    primary: {
      background: "var(--primary)",
      color: "#ffffff",
    },
    secondary: {
      background: "var(--gray-200)",
      color: "var(--gray-800)",
    },
    danger: {
      background: "var(--error)",
      color: "#ffffff",
    },
    outline: {
      background: "transparent",
      color: "var(--primary)",
      border: "1px solid var(--primary)",
    },
  };

  const sizes = {
    sm: {
      padding: "6px 12px",
      fontSize: "var(--font-size-sm)",
    },
    md: {
      padding: "10px 16px",
      fontSize: "var(--font-size-base)",
    },
    lg: {
      padding: "12px 20px",
      fontSize: "var(--font-size-lg)",
    },
  };

  const hoverStyles = disabled
    ? {}
    : {
        opacity: 0.9,
        transform: "translateY(-1px)",
        boxShadow: "var(--shadow-md)",
      };

  return (
    <button
      style={{
        ...baseStyles,
        ...variants[variant],
        ...sizes[size],
        ...(disabled ? { opacity: 0.6 } : {}),
      }}
      className={className}
      disabled={disabled}
      onMouseEnter={(e) => {
        if (!disabled) {
          Object.assign(e.target.style, hoverStyles);
        }
      }}
      onMouseLeave={(e) => {
        if (!disabled) {
          e.target.style.opacity = "";
          e.target.style.transform = "";
          e.target.style.boxShadow = "";
        }
      }}
      {...props}
    >
      {children}
    </button>
  );
}


