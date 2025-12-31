import React, { useMemo } from "react";

export default function InvoiceItemsTable({ items }) {
  const rows = Array.isArray(items) ? items : [];
  const hasItems = rows.length > 0;

  const styles = useMemo(
    () => ({
      card: {
        border: "1px solid #E6EDF7",
        background: "#FFFFFF",
        borderRadius: 14,
        overflow: "hidden",
        boxShadow: "0 10px 28px rgba(15, 23, 42, 0.05)",
        fontFamily: "system-ui",
        marginTop: 12,
      },

      header: {
        padding: "14px 16px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        borderBottom: "1px solid #EEF2F6",
      },
      headerLeft: { display: "flex", alignItems: "center", gap: 12 },
      icon: {
        width: 36,
        height: 36,
        borderRadius: 12,
        background: "#EEF5FF",
        color: "#2563EB",
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        flex: "0 0 auto",
      },
      titleWrap: { display: "grid", gap: 2 },
      title: {
        margin: 0,
        fontSize: 16,
        fontWeight: 950,
        color: "#0F172A",
        letterSpacing: "-0.01em",
      },
      subtitle: {
        margin: 0,
        fontSize: 13.5,
        color: "#64748B",
        fontWeight: 650,
      },

      tableWrap: { width: "100%", overflowX: "auto" },
      table: { width: "100%", borderCollapse: "separate", borderSpacing: 0 },

      theadRow: {
        background: "#F8FAFC",
        borderBottom: "1px solid #EEF2F6",
      },
      th: {
        padding: "12px 14px",
        fontSize: 12,
        fontWeight: 950,
        letterSpacing: "0.08em",
        textTransform: "uppercase",
        color: "#64748B",
        textAlign: "left",
        whiteSpace: "nowrap",
        borderBottom: "1px solid #EEF2F6",
      },

      tr: { background: "#FFFFFF" },
      td: {
        padding: "14px 14px",
        borderBottom: "1px solid #F1F5F9",
        verticalAlign: "middle",
        fontSize: 14,
        color: "#0F172A",
      },

      // column-specific
      colLine: { width: 90, color: "#64748B", fontWeight: 800 },
      monoBadge: {
        display: "inline-flex",
        alignItems: "center",
        height: 26,
        padding: "0 10px",
        borderRadius: 999,
        background: "#F1F5F9",
        border: "1px solid #E2E8F0",
        color: "#334155",
        fontWeight: 900,
        fontSize: 12,
        letterSpacing: "0.02em",
      },

      qtyPill: {
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        minWidth: 64,
        height: 34,
        padding: "0 10px",
        borderRadius: 10,
        background: "#F8FAFC",
        border: "1px solid #E2E8F0",
        color: "#0F172A",
        fontWeight: 900,
      },

      money: { fontVariantNumeric: "tabular-nums", whiteSpace: "nowrap" },
      moneyBold: {
        fontVariantNumeric: "tabular-nums",
        whiteSpace: "nowrap",
        fontWeight: 950,
        color: "#0F172A",
      },

      // empty state
      empty: {
        padding: "44px 16px 54px",
        textAlign: "center",
      },
      emptyIconWrap: {
        width: 72,
        height: 72,
        borderRadius: 999,
        background: "#F8FAFC",
        border: "1px solid #EEF2F6",
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        color: "#94A3B8",
        marginBottom: 12,
      },
      emptyTitle: {
        margin: "4px 0 6px",
        fontSize: 18,
        fontWeight: 950,
        color: "#0F172A",
      },
      emptyText: {
        margin: 0,
        color: "#64748B",
        fontWeight: 650,
        fontSize: 14,
        lineHeight: 1.45,
      },

      // footer summary
      footer: {
        display: "flex",
        justifyContent: "flex-end",
        gap: 14,
        padding: "14px 16px",
        borderTop: "1px solid #EEF2F6",
        background: "#FFFFFF",
      },
      footerLabel: { color: "#334155", fontWeight: 900 },
      footerValue: { color: "#2563EB", fontWeight: 950, fontSize: 18 },
    }),
    []
  );

  const totalQty = hasItems
    ? rows.reduce((sum, it) => sum + (Number(it.qty) || 0), 0)
    : 0;

  const totalMoney = hasItems
    ? rows.reduce((sum, it) => sum + (Number(it.lineTotal) || 0), 0)
    : 0;

  const fmtMoney = (v) => {
    if (v == null || v === "") return "";
    const n = Number(v);
    if (!Number.isFinite(n)) return String(v);
    // keep simple formatting; do not assume currency
    return n.toLocaleString(undefined, {
      minimumFractionDigits: 0,
      maximumFractionDigits: 2,
    });
  };

  return (
    <section style={styles.card} aria-label="Chi tiết hóa đơn">
      <header style={styles.header}>
        <div style={styles.headerLeft}>
          <span style={styles.icon} aria-hidden="true">
            <ClipboardIcon />
          </span>
          <div style={styles.titleWrap}>
            <h3 style={styles.title}>Chi tiết hóa đơn</h3>
            <p style={styles.subtitle}>Đơn hàng mới</p>
          </div>
        </div>
      </header>

      {!hasItems ? (
        <div style={styles.empty}>
          <div style={styles.emptyIconWrap} aria-hidden="true">
            <EmptyBoxIcon />
          </div>
          <div style={styles.emptyTitle}>Chưa có sản phẩm nào</div>
          <p style={styles.emptyText}>
            Hóa đơn này chưa có sản phẩm. Quét mã vạch hoặc tìm kiếm thuốc để tạo đơn.
          </p>
        </div>
      ) : (
        <>
          <div style={styles.tableWrap}>
            <table style={styles.table}>
              <thead>
                <tr style={styles.theadRow}>
                  <th style={{ ...styles.th, width: 100 }}>STT</th>
                  <th style={styles.th}>Mã thuốc</th>
                  <th style={{ ...styles.th, width: 160, textAlign: "center" }}>
                    Số lượng
                  </th>
                  <th style={{ ...styles.th, width: 170, textAlign: "right" }}>
                    Đơn giá
                  </th>
                  <th style={{ ...styles.th, width: 180, textAlign: "right" }}>
                    Tổng dòng
                  </th>
                </tr>
              </thead>

              <tbody>
                {rows.map((it, idx) => {
                  const lineNo = String(idx + 1).padStart(2, "0");
                  return (
                    <tr key={it.id || idx} style={styles.tr}>
                      <td style={{ ...styles.td, ...styles.colLine }}>
                        {lineNo}
                      </td>

                      <td style={styles.td}>
                        <span style={styles.monoBadge}>
                          {String(it.medicineId ?? "")}
                        </span>
                      </td>

                      <td style={{ ...styles.td, textAlign: "center" }}>
                        <span style={styles.qtyPill}>{it.qty}</span>
                      </td>

                      <td
                        style={{
                          ...styles.td,
                          textAlign: "right",
                          ...styles.money,
                        }}
                      >
                        {fmtMoney(it.unitPrice)}
                      </td>

                      <td
                        style={{
                          ...styles.td,
                          textAlign: "right",
                          ...styles.moneyBold,
                        }}
                      >
                        {fmtMoney(it.lineTotal)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <footer style={styles.footer}>
            <div style={styles.footerLabel}>Tổng SL: {totalQty}</div>
            <div style={styles.footerValue}>${fmtMoney(totalMoney)}</div>
          </footer>
        </>
      )}
    </section>
  );
}

/* ===== UI-only icons ===== */
function ClipboardIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M9 5h6m-6 4h6m-6 4h4"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M8 3h8a2 2 0 0 1 2 2v16H6V5a2 2 0 0 1 2-2Z"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path
        d="M9 3.5A1.5 1.5 0 0 1 10.5 2h3A1.5 1.5 0 0 1 15 3.5V5H9V3.5Z"
        stroke="currentColor"
        strokeWidth="2"
      />
    </svg>
  );
}

function EmptyBoxIcon() {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M7 8h10M8 3h8M6 8V20a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V8"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M10 12h4"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}
