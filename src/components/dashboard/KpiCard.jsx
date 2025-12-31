import { Link } from "react-router-dom";

export default function KpiCard({ title, value, hint, to }) {
  const box = (
    <div
      style={{
        border: "1px solid #eee",
        borderRadius: 12,
        padding: 16,
        minWidth: 190,
        cursor: to ? "pointer" : "default",
      }}
    >
      <div style={{ fontSize: 13, color: "#666" }}>{title}</div>
      <div style={{ fontSize: 26, fontWeight: 700 }}>{value}</div>
      {hint && <div style={{ fontSize: 12, color: "#999" }}>{hint}</div>}
    </div>
  );

  return to ? (
    <Link to={to} style={{ textDecoration: "none", color: "inherit" }}>
      {box}
    </Link>
  ) : (
    box
  );
}
