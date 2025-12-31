export default function AlertList({ title, items, renderEmpty, renderItem }) {
  return (
    <div style={{ border: "1px solid #eee", borderRadius: 12, padding: 12 }}>
      <div style={{ display: "flex", justifyContent: "space-between", gap: 12 }}>
        <b>{title}</b>
        <span style={{ color: "#666" }}>{items.length}</span>
      </div>

      {items.length === 0 ? (
        <div style={{ color: "#999", marginTop: 8 }}>
          {renderEmpty || "No alerts 🎉"}
        </div>
      ) : (
        <div style={{ marginTop: 10, display: "grid", gap: 8 }}>
          {items.map(renderItem)}
        </div>
      )}
    </div>
  );
}
