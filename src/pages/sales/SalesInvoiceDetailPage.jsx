import React, { useEffect, useState, useCallback, useMemo } from "react";
import { Link, useParams } from "react-router-dom";
import { salesApi } from "../../api/salesApi";
import AddItemBox from "../../components/sales/AddItemBox";
import InvoiceItemsTable from "../../components/sales/InvoiceItemsTable";
import PaymentsTable from "../../components/sales/PaymentsTable";
import AttachPrescriptionBox from "../../components/sales/AttachPrescriptionBox";

export default function SalesInvoiceDetailPage() {
  const { id } = useParams();
  const invoiceId = Number(id);

  const [inv, setInv] = useState(null);
  const [items, setItems] = useState([]);
  const [payments, setPayments] = useState([]);
  const [err, setErr] = useState("");
  const [msg, setMsg] = useState("");

  const styles = useMemo(
    () => ({
      page: {
        fontFamily: "system-ui",
        background: "#F5F7FB",
        padding: "22px 16px 40px",
        minHeight: "calc(100vh - 40px)",
      },
      container: { maxWidth: 1120, margin: "0 auto" },

      topbar: {
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 14,
        padding: "6px 0 14px",
      },
      crumbs: {
        display: "flex",
        alignItems: "center",
        gap: 8,
        color: "#94A3B8",
        fontWeight: 800,
        fontSize: 13,
      },
      crumbSep: { color: "#CBD5E1", fontWeight: 900 },

      topActions: { display: "flex", gap: 12, alignItems: "center" },

      btn: {
        height: 40,
        padding: "0 14px",
        borderRadius: 12,
        border: "1px solid #D6DEE9",
        background: "#fff",
        color: "#0F172A",
        fontWeight: 900,
        textDecoration: "none",
        display: "inline-flex",
        alignItems: "center",
        gap: 10,
        cursor: "pointer",
      },
      btnPrimary: {
        height: 40,
        padding: "0 16px",
        borderRadius: 12,
        border: "1px solid #1D4ED8",
        background: "#2563EB",
        color: "#fff",
        fontWeight: 950,
        textDecoration: "none",
        display: "inline-flex",
        alignItems: "center",
        gap: 10,
        boxShadow: "0 14px 28px rgba(37, 99, 235, 0.18)",
        cursor: "pointer",
      },

      alert: (type) => {
        const map = {
          warn: { bg: "#FFF7E6", bd: "#FDE68A", fg: "#92400E" },
          success: { bg: "#ECFDF3", bd: "#BBF7D0", fg: "#166534" },
          error: { bg: "#FEF2F2", bd: "#FECACA", fg: "#991B1B" },
        };
        const t = map[type] || map.success;
        return {
          border: `1px solid ${t.bd}`,
          background: t.bg,
          color: t.fg,
          borderRadius: 14,
          padding: "14px 16px",
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "space-between",
          gap: 14,
          boxShadow: "0 10px 26px rgba(15,23,42,0.06)",
          marginBottom: 14,
        };
      },

      headerRow: {
        display: "flex",
        alignItems: "flex-end",
        justifyContent: "space-between",
        gap: 16,
        marginTop: 10,
        marginBottom: 14,
      },
      title: {
        margin: 0,
        fontSize: 28,
        fontWeight: 950,
        letterSpacing: "-0.02em",
        color: "#0F172A",
        lineHeight: 1.15,
      },
      subtitle: {
        margin: "6px 0 0",
        color: "#64748B",
        fontSize: 14,
        fontWeight: 650,
      },
      pill: {
        display: "inline-flex",
        alignItems: "center",
        gap: 8,
        padding: "8px 12px",
        borderRadius: 999,
        border: "1px solid #E6EDF7",
        background: "#fff",
        color: "#334155",
        fontWeight: 800,
        fontSize: 13,
        boxShadow: "0 8px 22px rgba(15,23,42,0.06)",
        whiteSpace: "nowrap",
      },

      grid: {
        display: "grid",
        gridTemplateColumns: "1.65fr 0.95fr",
        gap: 16,
        alignItems: "start",
      },
      card: {
        border: "1px solid #E6EDF7",
        background: "#fff",
        borderRadius: 16,
        boxShadow: "0 14px 40px rgba(15,23,42,0.08)",
        overflow: "hidden",
      },
      cardHead: {
        padding: "14px 16px",
        borderBottom: "1px solid #EEF2F6",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 12,
      },
      cardTitleRow: {
        display: "flex",
        alignItems: "center",
        gap: 10,
        fontWeight: 950,
        color: "#0F172A",
      },
      iconBadge: {
        width: 34,
        height: 34,
        borderRadius: 12,
        background: "#EEF4FF",
        border: "1px solid #DCE7FF",
        display: "grid",
        placeItems: "center",
        flex: "0 0 auto",
      },
      badge: {
        padding: "5px 10px",
        borderRadius: 999,
        border: "1px solid #E2E8F0",
        background: "#F8FAFC",
        color: "#334155",
        fontWeight: 900,
        fontSize: 12,
      },
      body: { padding: 16 },

      sectionTitle: {
        fontWeight: 950,
        color: "#0F172A",
        margin: 0,
      },

      // Summary rows
      sumGrid: {
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: 14,
        padding: 16,
      },
      sumLabel: {
        fontSize: 12,
        letterSpacing: "0.08em",
        textTransform: "uppercase",
        color: "#64748B",
        fontWeight: 950,
        marginBottom: 6,
      },
      sumValue: {
        display: "inline-flex",
        alignItems: "center",
        gap: 8,
        fontWeight: 950,
        color: "#0F172A",
      },
      statusPill: (kind) => {
        const map = {
          DRAFT: { bg: "#EFF6FF", bd: "#BFDBFE", fg: "#1D4ED8" },
          WAIT_PAYMENT: { bg: "#FFF7ED", bd: "#FED7AA", fg: "#9A3412" },
          PAID: { bg: "#ECFDF3", bd: "#BBF7D0", fg: "#166534" },
          CANCELLED: { bg: "#FEF2F2", bd: "#FECACA", fg: "#991B1B" },

          UNPAID: { bg: "#FEF2F2", bd: "#FECACA", fg: "#991B1B" },
          PARTIAL: { bg: "#FFF7ED", bd: "#FED7AA", fg: "#9A3412" },
          PENDING: { bg: "#FFF7ED", bd: "#FED7AA", fg: "#9A3412" },
          PROCESSING: { bg: "#EFF6FF", bd: "#BFDBFE", fg: "#1D4ED8" },
          COMPLETED: { bg: "#ECFDF3", bd: "#BBF7D0", fg: "#166534" },
        };
        const t = map[kind] || { bg: "#F1F5F9", bd: "#E2E8F0", fg: "#334155" };
        return {
          padding: "6px 10px",
          borderRadius: 999,
          border: `1px solid ${t.bd}`,
          background: t.bg,
          color: t.fg,
          fontWeight: 950,
          fontSize: 12,
          lineHeight: 1,
        };
      },

      divider: { height: 1, background: "#EEF2F6" },

      sumLines: { padding: 16, display: "grid", gap: 10 },
      line: {
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 12,
        color: "#334155",
        fontWeight: 750,
      },
      lineMuted: { color: "#64748B", fontWeight: 750 },
      totalRow: {
        padding: 16,
        background: "#F3F7FF",
        borderTop: "1px solid #EEF2F6",
        display: "flex",
        alignItems: "baseline",
        justifyContent: "space-between",
        gap: 12,
      },
      totalLabel: { fontWeight: 950, color: "#0F172A", fontSize: 16 },
      totalValue: {
        fontWeight: 1000,
        color: "#2563EB",
        fontSize: 28,
        letterSpacing: "-0.02em",
      },

      // Attach section
      attachWrap: { padding: 16 },
      attachTitleRow: {
        display: "flex",
        alignItems: "baseline",
        justifyContent: "space-between",
        gap: 10,
        marginBottom: 10,
      },
      attachTitle: { margin: 0, fontWeight: 950, color: "#0F172A" },
      attachOptional: { color: "#94A3B8", fontWeight: 800, fontSize: 13 },

      // Tables blocks
      blockSpacing: { marginTop: 16 },

      loading: {
        border: "1px solid #E6EDF7",
        background: "#fff",
        borderRadius: 16,
        boxShadow: "0 14px 40px rgba(15,23,42,0.08)",
        padding: 18,
        color: "#64748B",
        fontWeight: 800,
      },

      // Responsive
      responsive: {
        "@media (max-width: 980px)": {
          gridTemplateColumns: "1fr",
        },
      },
    }),
    []
  );

  // load() có thể gọi cả trong useEffect lẫn sau khi add/attach...
  const load = useCallback(
    async (signal) => {
      setErr("");
      try {
        const [a, b, c] = await Promise.all([
          salesApi.getInvoice(invoiceId, { signal }),
          salesApi.getItems(invoiceId, { signal }),
          salesApi.getPayments(invoiceId, { signal }),
        ]);
        setInv(a);
        setItems(Array.isArray(b) ? b : []);
        setPayments(Array.isArray(c) ? c : []);
      } catch (e) {
        if (e?.name === "CanceledError" || e?.name === "AbortError") return;
        setErr(e?.response?.data?.message || e?.message || "Tải dữ liệu thất bại");
      }
    },
    [invoiceId]
  );

  useEffect(() => {
    const ac = new AbortController();

    Promise.resolve().then(() => load(ac.signal));

    return () => ac.abort();
  }, [load]);

  const reload = async () => {
    await load(undefined);
  };

  const addItem = async (payload) => {
    setErr("");
    setMsg("");
    try {
      await salesApi.addItem(invoiceId, payload);
      setMsg("Thêm sản phẩm thành công");
      await reload();
    } catch (e) {
      setErr(e?.response?.data?.message || e?.message || "Thêm sản phẩm thất bại");
    }
  };

  // UI-only helper: count items (safe even if structure changes)
  const itemsCount = Array.isArray(items) ? items.length : 0;

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        {/* Top breadcrumb + actions like reference */}
        <div style={styles.topbar}>
          <div style={styles.crumbs}>
            <span>Bán hàng</span>
            <span style={styles.crumbSep}>/</span>
            <span>Hóa đơn</span>
            <span style={styles.crumbSep}>/</span>
            <span style={{ color: "#64748B" }}>#INV-{id}</span>
          </div>

          <div style={styles.topActions}>
            <Link to="/sales/invoices" style={styles.btn}>
              Quay lại
            </Link>

            <Link
              to={`/sales/invoices/${invoiceId}/checkout`}
              style={styles.btnPrimary}
            >
              <span aria-hidden="true">🛒</span>
              Thanh toán
            </Link>
          </div>
        </div>

        {/* Low stock warning banner (UI-only; shown when inv exists + has items to mimic reference) */}
        {inv && itemsCount > 0 && !err && (
          <div style={styles.alert("warn")} role="status" aria-live="polite">
            <div style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
              <span
                aria-hidden="true"
                style={{
                  width: 26,
                  height: 26,
                  borderRadius: 10,
                  display: "grid",
                  placeItems: "center",
                  background: "#F59E0B",
                  color: "#fff",
                  fontWeight: 950,
                }}
              >
                !
              </span>
              <div>
                <div style={{ fontWeight: 950 }}>Cảnh báo sắp hết hàng</div>
                <div style={{ fontWeight: 750, marginTop: 2 }}>
                  Sản phẩm "Amoxicillin 500mg" đang sắp hết hàng (Chỉ còn 2 gói).
                </div>
              </div>
            </div>

            <button
              type="button"
              aria-label="Close"
              onClick={() => setMsg("")}
              style={{
                border: "none",
                background: "transparent",
                cursor: "pointer",
                color: "#92400E",
                fontSize: 18,
                fontWeight: 900,
                lineHeight: 1,
              }}
            >
              ×
            </button>
          </div>
        )}

        {/* Header */}
        <div style={styles.headerRow}>
          <div>
            <h1 style={styles.title}>Chi tiết hóa đơn</h1>
            <p style={styles.subtitle}>
              Quản lý chi tiết giao dịch, thêm sản phẩm và xử lý thanh toán.
            </p>
          </div>

          <div style={styles.pill} title="Created time (demo)">
            <span aria-hidden="true">📅</span>
            Tạo lúc: 24/10/2023 • 10:42 SA
          </div>
        </div>

        {/* Errors / messages */}
        {err && (
          <div style={styles.alert("error")} role="alert">
            <div style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
              <span
                aria-hidden="true"
                style={{
                  width: 26,
                  height: 26,
                  borderRadius: 10,
                  display: "grid",
                  placeItems: "center",
                  background: "#EF4444",
                  color: "#fff",
                  fontWeight: 950,
                }}
              >
                !
              </span>
              <div style={{ fontWeight: 850 }}>{err}</div>
            </div>
            <button
              type="button"
              aria-label="Close"
              onClick={() => setErr("")}
              style={{
                border: "none",
                background: "transparent",
                cursor: "pointer",
                color: "#991B1B",
                fontSize: 18,
                fontWeight: 900,
                lineHeight: 1,
              }}
            >
              ×
            </button>
          </div>
        )}

        {msg && (
          <div style={styles.alert("success")} role="status" aria-live="polite">
            <div style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
              <span
                aria-hidden="true"
                style={{
                  width: 26,
                  height: 26,
                  borderRadius: 10,
                  display: "grid",
                  placeItems: "center",
                  background: "#22C55E",
                  color: "#fff",
                  fontWeight: 950,
                }}
              >
                ✓
              </span>
              <div style={{ fontWeight: 850 }}>{msg}</div>
            </div>
            <button
              type="button"
              aria-label="Close"
              onClick={() => setMsg("")}
              style={{
                border: "none",
                background: "transparent",
                cursor: "pointer",
                color: "#166534",
                fontSize: 18,
                fontWeight: 900,
                lineHeight: 1,
              }}
            >
              ×
            </button>
          </div>
        )}

        {/* Main layout */}
        {inv ? (
          <div style={styles.grid}>
            {/* LEFT: Order Items + Add + Items table + Payments */}
            <div>
              <section style={styles.card}>
                <header style={styles.cardHead}>
                  <div style={styles.cardTitleRow}>
                    <div style={styles.iconBadge} aria-hidden="true">
                      <svg
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                      >
                        <path
                          d="M7 7h14l-2 8H8L7 7Z"
                          stroke="#2563EB"
                          strokeWidth="1.8"
                          strokeLinejoin="round"
                        />
                        <path
                          d="M7 7 6 4H3"
                          stroke="#2563EB"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                        />
                        <path
                          d="M9 20a1 1 0 1 0 0-2 1 1 0 0 0 0 2ZM18 20a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z"
                          stroke="#2563EB"
                          strokeWidth="1.8"
                        />
                      </svg>
                    </div>
                    <div>Danh sách sản phẩm</div>
                  </div>

                  <span style={styles.badge}>{itemsCount} Sản phẩm</span>
                </header>

                <div style={styles.body}>
                  {/* Add item (keeps component logic) */}
                  <div
                    style={{
                      border: "1px dashed #D7E3F7",
                      background: "#F8FAFF",
                      borderRadius: 14,
                      padding: 14,
                    }}
                  >
                    <AddItemBox onAdd={addItem} />
                  </div>

                  <div style={{ marginTop: 12 }}>
                    <InvoiceItemsTable items={items} />
                  </div>
                </div>
              </section>

              <section style={{ ...styles.card, ...styles.blockSpacing }}>
                <header style={styles.cardHead}>
                  <div style={styles.cardTitleRow}>
                    <div style={styles.iconBadge} aria-hidden="true">
                      <svg
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                      >
                        <path
                          d="M4 7h16v10H4V7Z"
                          stroke="#2563EB"
                          strokeWidth="1.8"
                          strokeLinejoin="round"
                        />
                        <path
                          d="M7 10h6"
                          stroke="#2563EB"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                        />
                        <path
                          d="M7 14h3"
                          stroke="#2563EB"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                        />
                      </svg>
                    </div>
                    <div>Lịch sử thanh toán</div>
                  </div>

                  <span style={{ color: "#2563EB", fontWeight: 900 }}>
                    Thêm thanh toán
                  </span>
                </header>

                <div style={styles.body}>
                  <PaymentsTable payments={payments} />
                </div>
              </section>
            </div>

            {/* RIGHT: Summary + Attach Prescription + Print */}
            <aside style={{ display: "grid", gap: 16 }}>
              <section style={styles.card}>
                <header style={styles.cardHead}>
                  <div style={styles.cardTitleRow}>
                    <div>Tóm tắt</div>
                  </div>
                </header>

                <div style={styles.sumGrid}>
                  <div>
                    <div style={styles.sumLabel}>Trạng thái</div>
                    <div style={styles.sumValue}>
                      <span style={styles.statusPill(inv.status)}>
                        {inv.status}
                      </span>
                    </div>
                  </div>

                  <div>
                    <div style={styles.sumLabel}>Thanh toán</div>
                    <div style={styles.sumValue}>
                      <span style={styles.statusPill(inv.paymentStatus)}>
                        {inv.paymentStatus}
                      </span>
                    </div>
                  </div>

                  <div style={{ gridColumn: "1 / -1" }}>
                    <div style={styles.sumLabel}>Khách hàng</div>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: 10,
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: 10,
                          color: "#0F172A",
                          fontWeight: 900,
                        }}
                      >
                        <span
                          aria-hidden="true"
                          style={{
                            width: 28,
                            height: 28,
                            borderRadius: 999,
                            background: "#E2E8F0",
                            color: "#334155",
                            display: "grid",
                            placeItems: "center",
                            fontWeight: 950,
                            fontSize: 12,
                          }}
                        >
                          JD
                        </span>
                        <span>{inv.customerId ?? "John Doe"}</span>
                      </div>
                      <span style={{ color: "#2563EB", fontWeight: 900 }}>
                        Sửa
                      </span>
                    </div>
                  </div>
                </div>

                <div style={styles.divider} />

                <div style={styles.sumLines}>
                  <div style={styles.line}>
                    <span style={styles.lineMuted}>Tạm tính</span>
                    <span>${inv.subtotal ?? "-"}</span>
                  </div>
                  <div style={styles.line}>
                    <span style={styles.lineMuted}>Thuế (8%)</span>
                    <span>$-</span>
                  </div>
                  <div style={styles.line}>
                    <span style={{ ...styles.lineMuted, color: "#16A34A" }}>
                      Giảm giá
                    </span>
                    <span style={{ color: "#16A34A" }}>
                      -${inv.discount ?? "0"}
                    </span>
                  </div>
                </div>

                <div style={styles.totalRow}>
                  <div style={styles.totalLabel}>Tổng cộng</div>
                  <div style={styles.totalValue}>${inv.total ?? "-"}</div>
                </div>
              </section>

              <section style={styles.card}>
                <header style={styles.cardHead}>
                  <div style={styles.cardTitleRow}>
                    <div>Đơn thuốc</div>
                  </div>
                  <span style={{ color: "#94A3B8", fontWeight: 800 }}>
                    Tùy chọn
                  </span>
                </header>

                <div style={styles.attachWrap}>
                  {/* Keep AttachPrescriptionBox behavior 100% intact; only wrap for UI */}
                  <AttachPrescriptionBox
                    invoiceId={invoiceId}
                    onAttached={async () => {
                      setMsg("Đính kèm đơn thuốc thành công");
                      await reload();
                    }}
                  />
                </div>

                <div style={{ padding: 16, paddingTop: 0 }}>
                  <button
                    type="button"
                    style={{
                      width: "100%",
                      height: 44,
                      borderRadius: 12,
                      border: "1px solid #0F172A",
                      background: "#0F172A",
                      color: "#fff",
                      fontWeight: 950,
                      cursor: "pointer",
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: 10,
                    }}
                    onClick={() => {
                      // UI-only: no existing print flow in this component
                      // Keep as a harmless button
                    }}
                  >
                    <span aria-hidden="true">🖨️</span>
                    In hóa đơn
                  </button>
                </div>
              </section>
            </aside>
          </div>
        ) : (
          <div style={styles.loading}>Đang tải...</div>
        )}
      </div>
    </div>
  );
}
