import React from "react";

/**
 * Reusable Table Component
 */
export default function Table({ columns, data, emptyMessage = "No data", loading = false }) {
  return (
    <div
      style={{
        overflowX: "auto",
        borderRadius: "var(--border-radius)",
        border: "1px solid var(--border-color)",
        backgroundColor: "var(--bg-primary)",
      }}
    >
      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
        }}
      >
        <thead>
          <tr style={{ backgroundColor: "var(--gray-50)" }}>
            {columns.map((col, idx) => (
              <th
                key={idx}
                style={{
                  padding: "12px 16px",
                  textAlign: col.align || "left",
                  fontSize: "var(--font-size-sm)",
                  fontWeight: 600,
                  color: "var(--gray-700)",
                  borderBottom: "1px solid var(--border-color)",
                }}
              >
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {loading ? (
            <tr>
              <td
                colSpan={columns.length}
                style={{
                  padding: "var(--spacing-xl)",
                  textAlign: "center",
                  color: "var(--gray-500)",
                }}
              >
                Loading...
              </td>
            </tr>
          ) : data.length === 0 ? (
            <tr>
              <td
                colSpan={columns.length}
                style={{
                  padding: "var(--spacing-xl)",
                  textAlign: "center",
                  color: "var(--gray-500)",
                }}
              >
                {emptyMessage}
              </td>
            </tr>
          ) : (
            data.map((row, rowIdx) => (
              <tr
                key={rowIdx}
                style={{
                  borderBottom: "1px solid var(--gray-100)",
                  transition: "var(--transition)",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = "var(--gray-50)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = "";
                }}
              >
                {columns.map((col, colIdx) => (
                  <td
                    key={colIdx}
                    style={{
                      padding: "12px 16px",
                      fontSize: "var(--font-size-base)",
                      color: "var(--gray-900)",
                    }}
                  >
                    {col.render ? col.render(row, rowIdx) : row[col.key]}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}


