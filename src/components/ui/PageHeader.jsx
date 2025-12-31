import React from "react";
import Button from "./Button";

/**
 * Page Header Component with title and action button
 */
export default function PageHeader({ title, actionLabel, onAction, actionTo }) {
  const Link = require("react-router-dom").Link;

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: "var(--spacing-lg)",
      }}
    >
      <h2 style={{ margin: 0, fontSize: "var(--font-size-2xl)", fontWeight: 600 }}>
        {title}
      </h2>
      {actionLabel && (
        actionTo ? (
          <Link to={actionTo}>
            <Button variant="primary">
              {actionLabel}
            </Button>
          </Link>
        ) : (
          <Button variant="primary" onClick={onAction}>
            {actionLabel}
          </Button>
        )
      )}
    </div>
  );
}


