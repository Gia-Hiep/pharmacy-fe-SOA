import React, { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { salesApi } from "../../api/salesApi";
import InvoiceFilters from "../../components/sales/InvoiceFilters";

export default function SalesInvoiceListPage() {
  const [rows, setRows] = useState([]);
  const [params, setParams] = useState({});
  const [err, setErr] = useState("");

  const load = async (p = {}) => {
    setErr("");
    try {
      const data = await salesApi.listInvoices(p);
      setRows(Array.isArray(data) ? data : []);
      setParams(p);
    } catch (e) {
      setErr(e?.response?.data?.message || e?.message || "Tải danh sách thất bại");
    }
  };

  useEffect(() => {
    (async () => {
      await load();
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const styles = useMemo(
    () => ({
      page: {
        maxWidth: 1040,
        margin: "26px auto 40px",
        padding: "0 16px",
        fontFamily: "system-ui",
      },

      topRow: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "flex-start",
        gap: 16,
        marginBottom: 14,
      },
      titleWrap: { display: "grid", gap: 6 },
      title: {
        margin: 0,
        fontSize: 34,
        fontWeight: 950,
        letterSpacing: "-0.02em",
        color: "#0F172A",
        lineHeight: 1.1,
      },
      subtitle: {
        margin: 0,
        fontSize: 15,
        color: "#64748B",
        fontWeight: 600,
      },

      primaryBtn: {
        display: "inline-flex",
        alignItems: "center",
        gap: 10,
        padding: "12px 18px",
        borderRadius: 12,
        background: "#2563EB",
        color: "#fff",
        textDecoration: "none",
        fontWeight: 900,
        boxShadow: "0 12px 24px rgba(37, 99, 235, 0.18)",
        border: "1px solid #1D4ED8",
        whiteSpace: "nowrap",
        height: 44,
      },

      error: {
        margin: "10px 0 14px",
        border: "1px solid #FECACA",
        background: "#FEF2F2",
        color: "#991B1B",
        padding: "10px 12px",
        borderRadius: 12,
        fontWeight: 700,
      },

      card: {
        border: "1px solid #E6EDF7",
        background: "#fff",
        borderRadius: 14,
        overflow: "hidden",
        boxShadow: "0 10px 28px rgba(15, 23, 42, 0.05)",
      },

      cardPad: { padding: 14 },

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

      mono: {
        fontFamily:
          "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
        fontWeight: 850,
        color: "#0F172A",
      },

      money: { fontVariantNumeric: "tabular-nums", fontWeight: 950 },

      pill: (tone) => {
        const map = {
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
        const t = map[tone] || map.neutral;
        return {
          wrap: {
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
          },
          dot: {
            width: 7,
            height: 7,
            borderRadius: 999,
            background: t.dot,
            boxShadow: "0 0 0 3px rgba(0,0,0,0.04)",
          },
        };
      },

      openLink: {
        color: "#2563EB",
        fontWeight: 900,
        textDecoration: "none",
        display: "inline-flex",
        alignItems: "center",
        gap: 8,
        whiteSpace: "nowrap",
      },

      footer: {
        padding: "14px 16px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        color: "#64748B",
        fontWeight: 650,
        fontSize: 13,
        background: "#FFFFFF",
      },

      pagerBtn: (disabled) => ({
        padding: "10px 14px",
        borderRadius: 10,
        border: "1px solid #E2E8F0",
        background: disabled ? "#F8FAFC" : "#FFFFFF",
        color: disabled ? "#94A3B8" : "#0F172A",
        cursor: disabled ? "not-allowed" : "default",
        fontWeight: 800,
      }),
    }),
    []
  );

  const statusTone = (s) => {
    const v = String(s || "").toUpperCase();
    if (v === "PAID" || v.includes("FINAL") || v.includes("COMPLETE"))
      return "success";
    if (v.includes("WAIT") || v.includes("PENDING") || v.includes("PROCESS"))
      return "warning";
    if (v.includes("CANCEL") || v.includes("VOID") || v.includes("FAIL"))
      return "danger";
    if (v === "DRAFT") return "neutral";
    return "neutral";
  };

  const paymentTone = (p) => {
    const v = String(p || "").toUpperCase();
    if (v === "PAID") return "success";
    if (v.includes("UNPAID") || v.includes("WAIT") || v.includes("PENDING"))
      return "warning";
    if (v.includes("REFUND") || v.includes("FAILED")) return "danger";
    return "neutral";
  };

  return (
    <div style={styles.page}>
      <div style={styles.topRow}>
        <div style={styles.titleWrap}>
          <h1 style={styles.title}>Bán hàng - Hóa đơn</h1>
          <p style={styles.subtitle}>Quản lý và xem tất cả giao dịch bán hàng.</p>
        </div>

        <Link to="/sales/invoices/new" style={styles.primaryBtn}>
          <span aria-hidden="true">＋</span>
          Tạo hóa đơn
        </Link>
      </div>

      {err && <div style={styles.error}>{err}</div>}

      {/* Filters card (keeps existing InvoiceFilters logic intact) */}
      <section style={{ ...styles.card, marginBottom: 16 }}>
        <div style={styles.cardPad}>
          <InvoiceFilters initial={params} onSearch={load} />
        </div>
      </section>

      {/* Table card */}
      <section style={styles.card} aria-label="Invoices table">
        <div style={styles.tableWrap}>
          <table style={styles.table}>
            <thead>
              <tr style={styles.theadRow}>
                <th style={{ ...styles.th, width: 110 }}>ID</th>
                <th style={styles.th}>Mã hóa đơn</th>
                <th style={{ ...styles.th, width: 160 }}>Trạng thái</th>
                <th style={{ ...styles.th, width: 160 }}>Thanh toán</th>
                <th style={{ ...styles.th, width: 140 }}>Tổng tiền</th>
                <th style={{ ...styles.th, width: 240 }}>Ngày tạo</th>
                <th style={{ ...styles.th, width: 140, textAlign: "right" }}>
                  Thao tác
                </th>
              </tr>
            </thead>

            <tbody>
              {rows.map((r) => {
                const st = styles.pill(statusTone(r.status));
                const pt = styles.pill(paymentTone(r.paymentStatus));

                return (
                  <tr key={r.id}>
                    <td style={styles.td}>
                      <span style={{ color: "#334155", fontWeight: 900 }}>
                        #{r.id}
                      </span>
                    </td>

                    <td style={{ ...styles.td, ...styles.mono }}>{r.code}</td>

                    <td style={styles.td}>
                      <span style={st.wrap}>
                        <span style={st.dot} aria-hidden="true" />
                        {r.status}
                      </span>
                    </td>

                    <td style={styles.td}>
                      <span style={pt.wrap}>
                        <span style={pt.dot} aria-hidden="true" />
                        {r.paymentStatus}
                      </span>
                    </td>

                    <td style={{ ...styles.td, ...styles.money }}>{r.total}</td>

                    <td
                      style={{
                        ...styles.td,
                        color: "#475569",
                        fontWeight: 650,
                      }}
                    >
                      {r.createdAt}
                    </td>

                    <td style={{ ...styles.td, textAlign: "right" }}>
                      <Link
                        to={`/sales/invoices/${r.id}`}
                        style={styles.openLink}
                      >
                        Mở <span aria-hidden="true">→</span>
                      </Link>
                    </td>
                  </tr>
                );
              })}

              {rows.length === 0 && (
                <tr>
                  <td colSpan={7} style={{ ...styles.td, color: "#64748B" }}>
                    Không có hóa đơn nào
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div style={styles.footer}>
          <div>
            Hiển thị {rows.length ? `1 đến ${Math.min(rows.length, 5)}` : "0"} trong{" "}
            {rows.length || 0} kết quả
          </div>

          {/* UI-only footer buttons (no behavior change) */}
          <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
            <button type="button" style={styles.pagerBtn(true)} disabled>
              Trước
            </button>
            <button type="button" style={styles.pagerBtn(false)}>
              Sau
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
