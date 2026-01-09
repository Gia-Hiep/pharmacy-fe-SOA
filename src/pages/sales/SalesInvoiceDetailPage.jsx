import React, { useEffect, useState, useCallback } from "react";
import { Link, useParams } from "react-router-dom";
import { salesApi } from "../../api/salesApi";
import AddItemBox from "../../components/sales/AddItemBox";
import InvoiceItemsTable from "../../components/sales/InvoiceItemsTable";
import PaymentsTable from "../../components/sales/PaymentsTable";
import AttachPrescriptionBox from "../../components/sales/AttachPrescriptionBox";
import "../../assets/styles/sale.css";

export default function SalesInvoiceDetailPage() {
  const { id } = useParams();
  const invoiceId = Number(id);

  const [inv, setInv] = useState(null);
  const [items, setItems] = useState([]);
  const [payments, setPayments] = useState([]);
  const [err, setErr] = useState("");
  const [msg, setMsg] = useState("");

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

  const itemsCount = Array.isArray(items) ? items.length : 0;

  const getStatusPillClass = (status) => {
    const s = String(status || "").toUpperCase();
    if (s === "PAID" || s === "COMPLETED") return "sales-status-pill sales-status-paid";
    if (s === "WAIT_PAYMENT" || s === "PENDING") return "sales-status-pill sales-status-wait-payment";
    if (s === "CANCELLED") return "sales-status-pill sales-status-cancelled";
    if (s === "DRAFT") return "sales-status-pill sales-status-draft";
    return "sales-status-pill";
  };

  return (
    <div className="sales-page">
      <div className="sales-container">
        {/* Top breadcrumb + actions */}
        <div className="sales-topbar">
          <div className="sales-crumbs">
            <span>Bán hàng</span>
            <span style={{ color: "#CBD5E1", fontWeight: 900 }}>/</span>
            <span>Hóa đơn</span>
            <span style={{ color: "#CBD5E1", fontWeight: 900 }}>/</span>
            <span style={{ color: "#64748B" }}>#INV-{id}</span>
          </div>

          <div className="sales-flex sales-gap-12" style={{ alignItems: "center" }}>
            <Link to="/sales/invoices" className="sales-btn-ghost">
              Quay lại
            </Link>

            <Link
              to={`/sales/invoices/${invoiceId}/checkout`}
              className="sales-btn-primary"
            >
              <span aria-hidden="true">🛒</span>
              Thanh toán
            </Link>
          </div>
        </div>

        {/* Low stock warning banner */}
        {inv && itemsCount > 0 && !err && (
          <div className="sales-alert sales-alert-warning" role="status" aria-live="polite">
            <div className="sales-flex sales-gap-12" style={{ alignItems: "flex-start" }}>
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
        <div style={{
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "space-between",
          gap: 16,
          marginTop: 10,
          marginBottom: 14,
        }}>
          <div>
            <h1 className="sales-page-title">Chi tiết hóa đơn</h1>
            <p className="sales-page-subtitle">
              Quản lý chi tiết giao dịch, thêm sản phẩm và xử lý thanh toán.
            </p>
          </div>

          <div style={{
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
          }} title="Created time (demo)">
            <span aria-hidden="true">📅</span>
            Tạo lúc: 24/10/2023 • 10:42 SA
          </div>
        </div>

        {/* Errors / messages */}
        {err && (
          <div className="sales-alert sales-alert-error" role="alert">
            <div className="sales-flex sales-gap-12" style={{ alignItems: "flex-start" }}>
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
          <div className="sales-alert sales-alert-success" role="status" aria-live="polite">
            <div className="sales-flex sales-gap-12" style={{ alignItems: "flex-start" }}>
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
          <div style={{
            display: "grid",
            gridTemplateColumns: "1.65fr 0.95fr",
            gap: 16,
            alignItems: "start",
          }}>
            {/* LEFT: Order Items + Add + Items table + Payments */}
            <div>
              <section className="sales-card">
                <header className="sales-card-header">
                  <div className="sales-flex sales-gap-10" style={{ alignItems: "center", fontWeight: 950, color: "#0F172A" }}>
                    <div style={{
                      width: 34,
                      height: 34,
                      borderRadius: 12,
                      background: "#EEF4FF",
                      border: "1px solid #DCE7FF",
                      display: "grid",
                      placeItems: "center",
                      flex: "0 0 auto",
                    }} aria-hidden="true">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                        <path d="M7 7h14l-2 8H8L7 7Z" stroke="#2563EB" strokeWidth="1.8" strokeLinejoin="round" />
                        <path d="M7 7 6 4H3" stroke="#2563EB" strokeWidth="1.8" strokeLinecap="round" />
                        <path d="M9 20a1 1 0 1 0 0-2 1 1 0 0 0 0 2ZM18 20a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z" stroke="#2563EB" strokeWidth="1.8" />
                      </svg>
                    </div>
                    <div>Danh sách sản phẩm</div>
                  </div>

                  <span style={{
                    padding: "5px 10px",
                    borderRadius: 999,
                    border: "1px solid #E2E8F0",
                    background: "#F8FAFC",
                    color: "#334155",
                    fontWeight: 900,
                    fontSize: 12,
                  }}>{itemsCount} Sản phẩm</span>
                </header>

                <div className="sales-card-body">
                  <div style={{
                    border: "1px dashed #D7E3F7",
                    background: "#F8FAFF",
                    borderRadius: 14,
                    padding: 14,
                  }}>
                    <AddItemBox onAdd={addItem} />
                  </div>

                  <div className="sales-mt-12">
                    <InvoiceItemsTable items={items} />
                  </div>
                </div>
              </section>

              <section className="sales-card sales-mt-16">
                <header className="sales-card-header">
                  <div className="sales-flex sales-gap-10" style={{ alignItems: "center", fontWeight: 950, color: "#0F172A" }}>
                    <div style={{
                      width: 34,
                      height: 34,
                      borderRadius: 12,
                      background: "#EEF4FF",
                      border: "1px solid #DCE7FF",
                      display: "grid",
                      placeItems: "center",
                      flex: "0 0 auto",
                    }} aria-hidden="true">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                        <path d="M4 7h16v10H4V7Z" stroke="#2563EB" strokeWidth="1.8" strokeLinejoin="round" />
                        <path d="M7 10h6" stroke="#2563EB" strokeWidth="1.8" strokeLinecap="round" />
                        <path d="M7 14h3" stroke="#2563EB" strokeWidth="1.8" strokeLinecap="round" />
                      </svg>
                    </div>
                    <div>Lịch sử thanh toán</div>
                  </div>

                  <span style={{ color: "#2563EB", fontWeight: 900 }}>
                    Thêm thanh toán
                  </span>
                </header>

                <div className="sales-card-body">
                  <PaymentsTable payments={payments} />
                </div>
              </section>
            </div>

            {/* RIGHT: Summary + Attach Prescription + Print */}
            <aside className="sales-grid sales-gap-16">
              <section className="sales-card">
                <header className="sales-card-header">
                  <div style={{ fontWeight: 950, color: "#0F172A" }}>Tóm tắt</div>
                </header>

                <div style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: 14,
                  padding: 16,
                }}>
                  <div>
                    <div style={{
                      fontSize: 12,
                      letterSpacing: "0.08em",
                      textTransform: "uppercase",
                      color: "#64748B",
                      fontWeight: 950,
                      marginBottom: 6,
                    }}>Trạng thái</div>
                    <div>
                      <span className={getStatusPillClass(inv.status)}>
                        {inv.status}
                      </span>
                    </div>
                  </div>

                  <div>
                    <div style={{
                      fontSize: 12,
                      letterSpacing: "0.08em",
                      textTransform: "uppercase",
                      color: "#64748B",
                      fontWeight: 950,
                      marginBottom: 6,
                    }}>Thanh toán</div>
                    <div>
                      <span className={getStatusPillClass(inv.paymentStatus)}>
                        {inv.paymentStatus}
                      </span>
                    </div>
                  </div>

                  <div style={{ gridColumn: "1 / -1" }}>
                    <div style={{
                      fontSize: 12,
                      letterSpacing: "0.08em",
                      textTransform: "uppercase",
                      color: "#64748B",
                      fontWeight: 950,
                      marginBottom: 6,
                    }}>Khách hàng</div>
                    <div className="sales-flex-between sales-gap-10">
                      <div className="sales-flex sales-gap-10" style={{ alignItems: "center", color: "#0F172A", fontWeight: 900 }}>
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

                <div className="sales-divider" />

                <div style={{ padding: 16, display: "grid", gap: 10 }}>
                  <div className="sales-flex-between sales-gap-12" style={{ color: "#334155", fontWeight: 750 }}>
                    <span className="sales-muted">Tạm tính</span>
                    <span>${inv.subtotal ?? "-"}</span>
                  </div>
                  <div className="sales-flex-between sales-gap-12" style={{ color: "#334155", fontWeight: 750 }}>
                    <span className="sales-muted">Thuế (8%)</span>
                    <span>$-</span>
                  </div>
                  <div className="sales-flex-between sales-gap-12" style={{ color: "#16A34A", fontWeight: 750 }}>
                    <span>Giảm giá</span>
                    <span>-${inv.discount ?? "0"}</span>
                  </div>
                </div>

                <div style={{
                  padding: 16,
                  background: "#F3F7FF",
                  borderTop: "1px solid #EEF2F6",
                  display: "flex",
                  alignItems: "baseline",
                  justifyContent: "space-between",
                  gap: 12,
                }}>
                  <div style={{ fontWeight: 950, color: "#0F172A", fontSize: 16 }}>Tổng cộng</div>
                  <div style={{
                    fontWeight: 1000,
                    color: "#2563EB",
                    fontSize: 28,
                    letterSpacing: "-0.02em",
                  }}>${inv.total ?? "-"}</div>
                </div>
              </section>

              <section className="sales-card">
                <header className="sales-card-header">
                  <div style={{ fontWeight: 950, color: "#0F172A" }}>Đơn thuốc</div>
                  <span className="sales-muted">Tùy chọn</span>
                </header>

                <div style={{ padding: 16 }}>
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
                    className="sales-btn-primary"
                    style={{
                      width: "100%",
                      background: "#0F172A",
                      border: "1px solid #0F172A",
                    }}
                    onClick={() => {}}
                  >
                    <span aria-hidden="true">🖨️</span>
                    In hóa đơn
                  </button>
                </div>
              </section>
            </aside>
          </div>
        ) : (
          <div style={{
            border: "1px solid #E6EDF7",
            background: "#fff",
            borderRadius: 16,
            boxShadow: "0 14px 40px rgba(15,23,42,0.08)",
            padding: 18,
            color: "#64748B",
            fontWeight: 800,
          }}>Đang tải...</div>
        )}
      </div>
    </div>
  );
}
