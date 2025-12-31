import React, { useMemo } from "react";

export default function PaymentsTable({ payments }) {
  const rows = Array.isArray(payments) ? payments : [];
  const hasRows = rows.length > 0;

  const styles = useMemo(
    () => ({
      card: {
        border: "1px solid #E6EDF7",
        background: "#fff",
        borderRadius: 14,
        overflow: "hidden",
        boxShadow: "0 10px 28px rgba(15, 23, 42, 0.05)",
        fontFamily: "system-ui",
        marginTop: 14,
      },

      header: {
        padding: "16px 16px",
        borderBottom: "1px solid #EEF2F6",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      },
      title: {
        margin: 0,
        fontSize: 18,
        fontWeight: 950,
        color: "#0F172A",
        letterSpacing: "-0.01em",
      },

      tableWrap: { width: "100%", overflowX: "auto" },
      table: { width: "100%", borderCollapse: "separate", borderSpacing: 0 },

      theadRow: { background: "#F8FAFC" },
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

      td: {
        padding: "14px 14px",
        borderBottom: "1px solid #F1F5F9",
        verticalAlign: "middle",
        fontSize: 14,
        color: "#0F172A",
      },

      // cells
      noCol: { width: 90, color: "#64748B", fontWeight: 900 },
      methodCell: { display: "flex", alignItems: "center", gap: 12 },
      methodIconWrap: (bg, fg) => ({
        width: 34,
        height: 34,
        borderRadius: 999,
        background: bg,
        color: fg,
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        flex: "0 0 auto",
      }),
      methodText: { display: "grid", gap: 2 },
      methodMain: { fontWeight: 900, color: "#0F172A" },
      methodSub: { fontSize: 12.5, color: "#94A3B8", fontWeight: 700 },

      money: { fontVariantNumeric: "tabular-nums", whiteSpace: "nowrap" },
      moneyBold: {
        fontVariantNumeric: "tabular-nums",
        whiteSpace: "nowrap",
        fontWeight: 950,
      },

      statusPill: (tone) => {
        const toneMap = {
          success: {
            bg: "#ECFDF3",
            bd: "#BBF7D0",
            fg: "#166534",
            dot: "#22C55E",
          },
          warning: {
            bg: "#FFF7ED",
            bd: "#FED7AA",
            fg: "#9A3412",
            dot: "#F59E0B",
          },
          danger: {
            bg: "#FEF2F2",
            bd: "#FECACA",
            fg: "#991B1B",
            dot: "#EF4444",
          },
          neutral: {
            bg: "#F1F5F9",
            bd: "#E2E8F0",
            fg: "#334155",
            dot: "#94A3B8",
          },
        };
        const t = toneMap[tone] || toneMap.neutral;
        return {
          display: "inline-flex",
          alignItems: "center",
          gap: 8,
          padding: "6px 10px",
          borderRadius: 999,
          background: t.bg,
          border: `1px solid ${t.bd}`,
          color: t.fg,
          fontWeight: 900,
          fontSize: 13,
          whiteSpace: "nowrap",
        };
      },
      dot: (color) => ({
        width: 7,
        height: 7,
        borderRadius: 999,
        background: color,
        boxShadow: `0 0 0 3px rgba(0,0,0,0.04)`,
      }),

      codeBadge: {
        display: "inline-flex",
        alignItems: "center",
        height: 28,
        padding: "0 10px",
        borderRadius: 8,
        background: "#F8FAFC",
        border: "1px solid #E2E8F0",
        color: "#0F172A",
        fontWeight: 900,
        fontSize: 12.5,
        fontFamily:
          "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
        whiteSpace: "nowrap",
      },

      footer: {
        padding: "12px 16px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        color: "#64748B",
        fontWeight: 650,
        fontSize: 13,
        background: "#FFFFFF",
      },

      empty: { padding: "14px 14px", color: "#64748B" },
    }),
    []
  );

  const getMethodMeta = (methodRaw) => {
    const m = String(methodRaw || "").toLowerCase();

    if (m.includes("cash")) {
      return {
        label: methodRaw || "Tiền mặt",
        sub: "Quầy thu ngân",
        bg: "#ECFDF3",
        fg: "#16A34A",
        Icon: CashIcon,
      };
    }
    if (m.includes("insur")) {
      return {
        label: methodRaw || "Bảo hiểm",
        sub: "Nhà cung cấp",
        bg: "#F3E8FF",
        fg: "#7C3AED",
        Icon: ShieldIcon,
      };
    }
    if (m.includes("visa") || m.includes("master") || m.includes("card")) {
      return {
        label: methodRaw || "Thẻ",
        sub: "••••",
        bg: "#F1F5F9",
        fg: "#334155",
        Icon: CardIcon,
      };
    }
    return {
      label: methodRaw || "-",
      sub: "",
      bg: "#F1F5F9",
      fg: "#334155",
      Icon: CardIcon,
    };
  };

  const getStatusTone = (statusRaw) => {
    const s = String(statusRaw || "").toUpperCase();
    if (s.includes("COMPLET") || s === "PAID" || s === "SUCCESS")
      return "success";
    if (s.includes("PROCESS") || s.includes("PENDING") || s.includes("WAIT"))
      return "warning";
    if (s.includes("FAIL") || s.includes("CANCEL")) return "danger";
    return "neutral";
  };

  const fmtNo = (idx) => String(idx + 1).padStart(2, "0");

  return (
    <section style={styles.card} aria-label="Lịch sử thanh toán">
      <header style={styles.header}>
        <h3 style={styles.title}>Lịch sử thanh toán</h3>
      </header>

      <div style={styles.tableWrap}>
        <table style={styles.table}>
          <thead>
            <tr style={styles.theadRow}>
              <th style={{ ...styles.th, width: 90 }}>#</th>
              <th style={styles.th}>Phương thức</th>
              <th style={{ ...styles.th, width: 160 }}>Số tiền</th>
              <th style={{ ...styles.th, width: 160 }}>Trạng thái</th>
              <th style={{ ...styles.th, width: 190 }}>Mã giao dịch</th>
              <th style={{ ...styles.th, width: 210 }}>Thanh toán lúc</th>
            </tr>
          </thead>

          <tbody>
            {hasRows ? (
              rows.map((p, idx) => {
                const meta = getMethodMeta(p.paymentMethod);
                const tone = getStatusTone(p.status);
                const dotColor =
                  tone === "success"
                    ? "#22C55E"
                    : tone === "warning"
                    ? "#F59E0B"
                    : tone === "danger"
                    ? "#EF4444"
                    : "#94A3B8";

                return (
                  <tr key={p.id || idx}>
                    <td style={{ ...styles.td, ...styles.noCol }}>
                      {fmtNo(idx)}
                    </td>

                    <td style={styles.td}>
                      <div style={styles.methodCell}>
                        <span
                          style={styles.methodIconWrap(meta.bg, meta.fg)}
                          aria-hidden="true"
                        >
                          <meta.Icon />
                        </span>
                        <div style={styles.methodText}>
                          <div style={styles.methodMain}>{meta.label}</div>
                          <div style={styles.methodSub}>
                            {meta.sub || "\u00A0"}
                          </div>
                        </div>
                      </div>
                    </td>

                    <td style={{ ...styles.td, ...styles.moneyBold }}>
                      {p.amount ?? "-"}
                    </td>

                    <td style={styles.td}>
                      <span style={styles.statusPill(tone)}>
                        <span style={styles.dot(dotColor)} aria-hidden="true" />
                        {p.status || "-"}
                      </span>
                    </td>

                    <td style={styles.td}>
                      {p.transactionId ? (
                        <span style={styles.codeBadge}>{p.transactionId}</span>
                      ) : (
                        <span style={{ color: "#94A3B8", fontWeight: 800 }}>
                          —
                        </span>
                      )}
                    </td>

                    <td style={{ ...styles.td, ...styles.money }}>
                      {p.paidAt || (
                        <span style={{ color: "#94A3B8", fontWeight: 800 }}>
                          —
                        </span>
                      )}
                    </td>
                  </tr>
                );
              })
            ) : (
              <tr>
                <td colSpan={6} style={styles.empty}>
                  Chưa có thanh toán
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div style={styles.footer}>
        <div>
          Hiển thị {hasRows ? `1 đến ${rows.length}` : "0"} / {rows.length} kết
          quả
        </div>
        {/* UI-only: pagination mock (no behavior) */}
        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
          <button
            type="button"
            style={{
              width: 34,
              height: 34,
              borderRadius: 10,
              border: "1px solid #E2E8F0",
              background: "#FFFFFF",
              color: "#334155",
              cursor: "default",
            }}
            aria-label="Trang trước"
            title="Trang trước"
          >
            ‹
          </button>
          <div
            style={{
              width: 34,
              height: 34,
              borderRadius: 10,
              border: "1px solid #1D4ED8",
              background: "#2563EB",
              color: "#fff",
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              fontWeight: 950,
            }}
          >
            1
          </div>
          <button
            type="button"
            style={{
              width: 34,
              height: 34,
              borderRadius: 10,
              border: "1px solid #E2E8F0",
              background: "#FFFFFF",
              color: "#334155",
              cursor: "default",
            }}
            aria-label="Trang sau"
            title="Trang sau"
          >
            ›
          </button>
        </div>
      </div>
    </section>
  );
}

/* ===== UI-only icons ===== */
function CardIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M3 7.5A2.5 2.5 0 0 1 5.5 5h13A2.5 2.5 0 0 1 21 7.5v9A2.5 2.5 0 0 1 18.5 19h-13A2.5 2.5 0 0 1 3 16.5v-9Z"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path
        d="M3 9h18"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M7 15h4"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function CashIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path d="M4 7h16v10H4V7Z" stroke="currentColor" strokeWidth="2" />
      <path
        d="M7 10h10M7 14h6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M12 12a1 1 0 1 0 0.001 0Z"
        stroke="currentColor"
        strokeWidth="2"
      />
    </svg>
  );
}

function ShieldIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M12 3l7 4v6c0 5-3 8-7 8s-7-3-7-8V7l7-4Z"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path
        d="M12 8v6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M9.5 11.5 12 14l2.5-2.5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
