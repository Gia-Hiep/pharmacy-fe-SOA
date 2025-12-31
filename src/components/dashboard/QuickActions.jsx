import { Link } from "react-router-dom";

export default function QuickActions() {
  const btn = {
    display: "inline-block",
    border: "1px solid #eee",
    padding: "10px 12px",
    borderRadius: 10,
    textDecoration: "none",
    color: "inherit",
  };

  return (
    <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
      <Link to="/admin/users/" style={btn}>👥 Users</Link>
      <Link to="/catalog/medicines" style={btn}>💊 Medicines</Link>
      <Link to="/purchase/purchases" style={btn}>📦 Purchases</Link>
      <Link to="/inventory/alerts" style={btn}>⚠️ Inventory Alerts</Link>
    </div>
  );
}
