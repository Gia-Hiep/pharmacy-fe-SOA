import React, { useMemo } from "react";

export default function PrescriptionItemsTable({ items }) {
  const count = Array.isArray(items) ? items.length : 0;

  const styles = useMemo(
    () => ({
      card: {
        border: "1px solid #E6ECF5",
        borderRadius: 14,
        background: "#fff",
        overflow: "hidden",
        boxShadow: "0 10px 26px rgba(15, 23, 42, 0.08)",
      },
      header: {
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "14px 16px",
        borderBottom: "1px solid #EEF2F6",
        background: "#FFFFFF",
      },
      headerLeft: { display: "flex", alignItems: "center", gap: 12 },
      icon: {
        width: 36,
        height: 36,
        borderRadius: 999,
        background: "#EEF4FF",
        border: "1px solid #DCE7FF",
        display: "grid",
        placeItems: "center",
        color: "#2563EB",
        fontWeight: 900,
        fontSize: 14,
      },
      title: {
        margin: 0,
        fontSize: 18,
        fontWeight: 900,
        color: "#0F172A",
        letterSpacing: "-0.01em",
      },
      badge: {
        fontSize: 12,
        fontWeight: 900,
        color: "#334155",
        background: "#F1F5F9",
        border: "1px solid #E2E8F0",
        padding: "6px 10px",
        borderRadius: 999,
        whiteSpace: "nowrap",
      },

      tableWrap: { width: "100%", overflowX: "auto" },
      table: { width: "100%", borderCollapse: "collapse" },
      thead: { background: "#F8FAFC" },
      th: {
        padding: "12px 16px",
        fontSize: 12,
        fontWeight: 900,
        color: "#64748B",
        textTransform: "uppercase",
        letterSpacing: "0.06em",
        borderBottom: "1px solid #EEF2F6",
        textAlign: "left",
        whiteSpace: "nowrap",
      },
      td: {
        padding: "14px 16px",
        borderBottom: "1px solid #EEF2F6",
        fontSize: 14,
        fontWeight: 700,
        color: "#0F172A",
        verticalAlign: "top",
      },
      tdMuted: { color: "#64748B", fontWeight: 700, fontSize: 13 },
      codeLink: {
        color: "#2563EB",
        fontWeight: 900,
        textDecoration: "none",
      },
      qty: { fontWeight: 900, color: "#0F172A" },
      dosage: { color: "#475569", fontWeight: 700, lineHeight: 1.45 },

      footer: {
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 12,
        padding: "12px 16px",
        background: "#FFFFFF",
      },
      footerText: {
        color: "#64748B",
        fontSize: 13,
        fontWeight: 700,
      },
      footerActions: { display: "flex", gap: 10, alignItems: "center" },
      ghostBtn: {
        height: 34,
        padding: "0 12px",
        borderRadius: 10,
        border: "1px solid #E2E8F0",
        background: "#FFFFFF",
        color: "#334155",
        fontWeight: 800,
        fontSize: 13,
        cursor: "pointer",
        whiteSpace: "nowrap",
      },

      empty: {
        padding: "52px 16px 60px",
        textAlign: "center",
        background: "#FFFFFF",
      },
      emptyIcon: {
        width: 64,
        height: 64,
        borderRadius: 999,
        background: "#F1F5F9",
        border: "1px solid #E2E8F0",
        margin: "0 auto 14px",
        display: "grid",
        placeItems: "center",
        color: "#94A3B8",
        fontSize: 22,
      },
      emptyTitle: {
        margin: 0,
        fontSize: 18,
        fontWeight: 900,
        color: "#0F172A",
      },
      emptyDesc: {
        margin: "8px auto 16px",
        maxWidth: 520,
        color: "#64748B",
        fontSize: 14,
        fontWeight: 700,
        lineHeight: 1.5,
      },
      primarySoft: {
        height: 38,
        padding: "0 14px",
        borderRadius: 12,
        border: "1px solid #DCE7FF",
        background: "#EEF4FF",
        color: "#1D4ED8",
        fontWeight: 900,
        cursor: "pointer",
        display: "inline-flex",
        alignItems: "center",
        gap: 10,
      },
      plus: {
        width: 18,
        height: 18,
        borderRadius: 999,
        background: "#2563EB",
        color: "#fff",
        display: "grid",
        placeItems: "center",
        fontWeight: 900,
        lineHeight: 1,
      },

      css: `
        .rx-row:hover { background: #FAFBFF; }
        @media (max-width: 640px){
          .col-dosage { min-width: 320px; }
        }
      `,
    }),
    []
  );

  return (
    <section style={styles.card} aria-label="Danh sách thuốc">
      <style>{styles.css}</style>

      <header style={styles.header}>
        <div style={styles.headerLeft}>
          <div style={styles.icon} aria-hidden="true">
            ◐
          </div>
          <h3 style={styles.title}>Danh sách thuốc</h3>
        </div>

        <div style={styles.badge}>{count} Thuốc</div>
      </header>

      {count > 0 ? (
        <>
          <div style={styles.tableWrap}>
            <table style={styles.table}>
              <thead style={styles.thead}>
                <tr>
                  <th style={{ ...styles.th, width: 70 }}>#</th>
                  <th style={styles.th}>Mã thuốc</th>
                  <th style={{ ...styles.th, width: 130 }}>Số lượng</th>
                  <th className="col-dosage" style={styles.th}>
                    Hướng dẫn sử dụng
                  </th>
                </tr>
              </thead>

              <tbody>
                {items.map((it, idx) => {
                  const line = it.id ?? idx + 1;
                  const medId = it.medicineId ?? "-";
                  const qty = it.quantity ?? "-";
                  const dosage = it.dosageInstructions || "";

                  return (
                    <tr key={it.id || idx} className="rx-row">
                      <td style={{ ...styles.td, ...styles.tdMuted }}>
                        {line}
                      </td>

                      <td style={styles.td}>
                        <a
                          href="#"
                          onClick={(e) => e.preventDefault()}
                          style={styles.codeLink}
                        >
                          {String(medId).startsWith("MED-")
                            ? medId
                            : `MED-${medId}`}
                        </a>
                        <div style={styles.tdMuted}>
                          {it.medicineName || it.medicineDisplayName || ""}
                        </div>
                      </td>

                      <td style={styles.td}>
                        <span style={styles.qty}>{qty}</span>
                      </td>

                      <td style={styles.td}>
                        <div style={styles.dosage}>{dosage ? dosage : "-"}</div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <footer style={styles.footer}>
            <div style={styles.footerText}>
              Hiển thị tất cả {count} thuốc trong đơn này
            </div>

            <div style={styles.footerActions}>
              <button type="button" style={styles.ghostBtn}>
                Đơn trước
              </button>
              <button type="button" style={styles.ghostBtn}>
                Đơn sau
              </button>
            </div>
          </footer>
        </>
      ) : (
        <div style={styles.empty}>
          <div style={styles.emptyIcon} aria-hidden="true">
            💊
          </div>
          <h4 style={styles.emptyTitle}>Chưa có thuốc nào</h4>
          <p style={styles.emptyDesc}>
            Đơn thuốc này chưa có mục nào. Vui lòng kiểm tra lại mã đơn hoặc thêm thủ công.
          </p>

          {/* UI-only: không thay đổi logic (không có handler trong component gốc) */}
          <button type="button" style={styles.primarySoft}>
            <span style={styles.plus} aria-hidden="true">
              +
            </span>
            Thêm thuốc vào đơn
          </button>
        </div>
      )}
    </section>
  );
}
