import React, { useEffect, useState, useCallback } from "react";
import { Link, useParams } from "react-router-dom";
import { salesApi } from "../../api/salesApi";
import "../../assets/styles/sale.css";

export default function SalesInvoiceCheckoutPayPage() {
  const { id } = useParams();
  const invoiceId = Number(id);

  const [inv, setInv] = useState(null);
  const [checkoutRes, setCheckoutRes] = useState(null);

  const [pay, setPay] = useState({
    amount: "",
    paymentMethod: "CASH",
    transactionId: "",
  });

  const [cancelReason, setCancelReason] = useState("");
  const [err, setErr] = useState("");
  const [msg, setMsg] = useState("");

  const reloadInvoice = useCallback(async () => {
    const a = await salesApi.getInvoice(invoiceId);
    setInv(a);
    if (a?.total != null) setPay((p) => ({ ...p, amount: String(a.total) }));
    return a;
  }, [invoiceId]);

  useEffect(() => {
    let alive = true;

    (async () => {
      try {
        const a = await salesApi.getInvoice(invoiceId);
        if (!alive) return;

        setInv(a);
        if (a?.total != null) {
          setPay((p) => ({ ...p, amount: String(a.total) }));
        }
      } catch {
        setErr("Tải hóa đơn thất bại");
      }
    })();

    return () => {
      alive = false;
    };
  }, [invoiceId]);

  const doCheckout = async () => {
    setErr("");
    setMsg("");
    try {
      const res = await salesApi.checkout(invoiceId);
      setCheckoutRes(res);
      setMsg("Checkout thành công (đã reserve kho)");
      await reloadInvoice();
    } catch (e) {
      setErr(e?.response?.data?.message || e?.message || "Checkout thất bại");
    }
  };

  const doPay = async () => {
    setErr("");
    setMsg("");
    try {
      await salesApi.pay(invoiceId, {
        amount: Number(pay.amount),
        paymentMethod: pay.paymentMethod,
        transactionId: pay.transactionId || null,
      });
      setMsg("Thanh toán thành công");
      await reloadInvoice();
    } catch (e) {
      setErr(e?.response?.data?.message || e?.message || "Thanh toán thất bại");
    }
  };

  const doCancel = async () => {
    setErr("");
    setMsg("");
    try {
      const updated = await salesApi.cancelInvoice(
        invoiceId,
        cancelReason || null
      );
      setInv(updated);
      setMsg("Hủy invoice thành công (nếu đã reserve thì release kho)");
    } catch (e) {
      setErr(e?.response?.data?.message || e?.message || "Hủy thất bại");
    }
  };

  const getStatusPillClass = (kind) => {
    const k = String(kind || "").toUpperCase();
    if (k === "PAID" || k === "COMPLETED") return "sales-status-pill sales-status-paid";
    if (k === "WAIT_PAYMENT" || k === "PENDING") return "sales-status-pill sales-status-wait-payment";
    if (k === "CANCELLED") return "sales-status-pill sales-status-cancelled";
    if (k === "DRAFT") return "sales-status-pill sales-status-draft";
    if (k === "UNPAID") return "sales-status-pill sales-status-unpaid";
    return "sales-status-pill";
  };

  const canPay =
    String(pay.amount || "").trim().length > 0 &&
    !Number.isNaN(Number(pay.amount)) &&
    Number(pay.amount) > 0;

  return (
    <div style={{
      fontFamily: "system-ui",
      background: "#F6F8FC",
      minHeight: "100vh",
      padding: "26px 16px 48px",
    }}>
      <style>{`
        @media (max-width: 860px) {
          .ovGrid { grid-template-columns: 1fr 1fr !important; }
          .amountCol { text-align: left !important; }
          .payGrid { grid-template-columns: 1fr !important; }
        }
      `}</style>

      <div style={{ maxWidth: 900, margin: "0 auto" }}>
        <div className="sales-flex-between sales-mb-14" style={{ alignItems: "flex-start", gap: 16 }}>
          <div style={{ minWidth: 240 }}>
            <h1 style={{
              margin: 0,
              fontSize: 32,
              fontWeight: 950,
              letterSpacing: "-0.02em",
              color: "#0F172A",
              lineHeight: 1.12,
            }}>Thanh toán & Checkout</h1>
            <p className="sales-page-subtitle">
              Quản lý vòng đời hóa đơn: giữ hàng, xử lý thanh toán, hoặc hủy.
            </p>
          </div>

          <Link to={`/sales/invoices/${invoiceId}`} style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            textDecoration: "none",
            color: "#334155",
            fontWeight: 850,
            padding: "10px 12px",
            borderRadius: 12,
            border: "1px solid transparent",
          }}>
            <span style={{ fontSize: 16, lineHeight: 1 }}>←</span>
            Quay lại
          </Link>
        </div>

        {/* Alerts */}
        {err && (
          <div className="sales-alert sales-alert-error" role="alert">
            <div className="sales-flex sales-gap-12" style={{ alignItems: "flex-start" }}>
              <span style={{
                width: 22,
                height: 22,
                borderRadius: 999,
                display: "grid",
                placeItems: "center",
                background: "#EF4444",
                color: "#fff",
                fontWeight: 950,
                flex: "0 0 auto",
                marginTop: 1,
              }} aria-hidden="true">!</span>
              <div>
                <div style={{ fontWeight: 950, marginBottom: 2 }}>Lỗi</div>
                <div style={{ fontWeight: 750, color: "inherit" }}>{err}</div>
              </div>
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
            >×</button>
          </div>
        )}

        {msg && (
          <div className="sales-alert sales-alert-success" role="status" aria-live="polite">
            <div className="sales-flex sales-gap-12" style={{ alignItems: "flex-start" }}>
              <span style={{
                width: 22,
                height: 22,
                borderRadius: 999,
                display: "grid",
                placeItems: "center",
                background: "#22C55E",
                color: "#fff",
                fontWeight: 950,
                flex: "0 0 auto",
                marginTop: 1,
              }} aria-hidden="true">✓</span>
              <div>
                <div style={{ fontWeight: 950, marginBottom: 2 }}>Đã tạo hóa đơn</div>
                <div style={{ fontWeight: 750, color: "inherit" }}>
                  Hóa đơn <b>#{inv?.code || `INV-${invoiceId}`}</b> đã được khởi tạo thành công. 
                  Tiến hành thanh toán.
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
                color: "#166534",
                fontSize: 18,
                fontWeight: 900,
                lineHeight: 1,
              }}
            >×</button>
          </div>
        )}

        {/* Invoice overview card */}
        <section className="sales-card sales-mb-16" aria-label="Invoice overview">
          <div style={{ padding: 16 }}>
            <div style={{
              fontSize: 12,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              color: "#64748B",
              fontWeight: 950,
              marginBottom: 14,
            }}>Tổng quan hóa đơn</div>

            <div className="ovGrid" style={{
              display: "grid",
              gridTemplateColumns: "1.1fr 1fr 1fr 1.2fr",
              gap: 16,
              alignItems: "end",
            }}>
              <div>
                <div style={{ color: "#64748B", fontWeight: 800, fontSize: 13 }}>Mã hóa đơn</div>
                <div style={{ color: "#0F172A", fontWeight: 1000, marginTop: 6 }}>
                  <div className="sales-flex sales-gap-10" style={{ alignItems: "center" }}>
                    <span style={{
                      width: 22,
                      height: 22,
                      borderRadius: 8,
                      background: "#EEF4FF",
                      border: "1px solid #DCE7FF",
                      display: "grid",
                      placeItems: "center",
                      color: "#2563EB",
                      fontWeight: 950,
                    }} aria-hidden="true">#</span>
                    <span>{inv?.code || `INV-${invoiceId}`}</span>
                  </div>
                </div>
              </div>

              <div>
                <div style={{ color: "#64748B", fontWeight: 800, fontSize: 13 }}>Trạng thái</div>
                <div style={{ marginTop: 6 }}>
                  <span className={getStatusPillClass(inv?.status || "PENDING")}>
                    {inv?.status || "PENDING"}
                  </span>
                </div>
              </div>

              <div>
                <div style={{ color: "#64748B", fontWeight: 800, fontSize: 13 }}>Thanh toán</div>
                <div style={{ marginTop: 6 }}>
                  <span className={getStatusPillClass(inv?.paymentStatus || "UNPAID")}>
                    {inv?.paymentStatus || "UNPAID"}
                  </span>
                </div>
              </div>

              <div className="amountCol sales-text-right">
                <div style={{ color: "#64748B", fontWeight: 800, fontSize: 13 }}>Tổng tiền</div>
                <div style={{
                  marginTop: 2,
                  fontSize: 34,
                  fontWeight: 1000,
                  color: "#2563EB",
                  letterSpacing: "-0.02em",
                }}>
                  $
                  {inv?.total != null
                    ? Number(inv.total).toFixed(2)
                    : pay.amount
                    ? Number(pay.amount).toFixed(2)
                    : "0.00"}
                </div>
              </div>
            </div>
          </div>
          <div style={{ height: 4, background: "#2563EB" }} />
        </section>

        {/* Step 1 */}
        <section className="sales-card sales-mt-16" aria-label="Checkout reserve stock">
          <div className="sales-card-header">
            <div className="sales-flex sales-gap-12" style={{ alignItems: "flex-start" }}>
              <div style={{
                width: 30,
                height: 30,
                borderRadius: 999,
                display: "grid",
                placeItems: "center",
                fontWeight: 950,
                border: "1px solid #DCE7FF",
                background: "#2563EB",
                color: "#fff",
                flex: "0 0 auto",
                marginTop: 1,
              }}>1</div>
              <div>
                <h3 style={{ margin: 0, fontWeight: 950, color: "#0F172A", lineHeight: 1.2 }}>
                  Checkout (Giữ hàng)
                </h3>
                <p style={{ margin: "3px 0 0", color: "#64748B", fontWeight: 700, fontSize: 13 }}>
                  Kiểm tra tồn kho và giữ hàng từ kho.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={doCheckout}
              className="sales-btn-primary"
            >
              <span aria-hidden="true">🧾</span>
              Checkout
            </button>
          </div>

          <div className="sales-card-body">
            <div style={{
              marginTop: 14,
              border: "1px solid #E6EDF7",
              borderRadius: 12,
              overflow: "hidden",
              background: "#fff",
            }}>
              <div style={{
                padding: "10px 12px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                borderBottom: "1px solid #EEF2F6",
                background: "#F8FAFF",
              }}>
                <div style={{
                  fontSize: 12,
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  color: "#64748B",
                  fontWeight: 950,
                }}>Nhật ký hệ thống</div>
                <div className="sales-flex sales-gap-10" aria-hidden="true">
                  {[1,2,3].map(i => (
                    <span key={i} style={{
                      width: 8,
                      height: 8,
                      borderRadius: 999,
                      background: "#CBD5E1",
                    }} />
                  ))}
                </div>
              </div>

              <div style={{ padding: 12 }}>
                <div className="sales-flex sales-gap-10" style={{ alignItems: "flex-start" }}>
                  <span style={{ color: "#16A34A", fontWeight: 950 }}>✓</span>
                  <div style={{
                    fontFamily: "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace",
                    fontSize: "12.5px",
                    color: "#0F172A",
                  }}>Đang kiểm tra tồn kho...</div>
                </div>
                <div className="sales-flex sales-gap-10 sales-mt-12" style={{ alignItems: "flex-start" }}>
                  <span style={{ color: "#16A34A", fontWeight: 950 }}>✓</span>
                  <div style={{
                    fontFamily: "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace",
                    fontSize: "12.5px",
                    color: "#0F172A",
                  }}>Kho_A phản hồi: &quot;Có sẵn&quot;</div>
                </div>
                <div className="sales-flex sales-gap-10 sales-mt-12" style={{ alignItems: "flex-start" }}>
                  <span style={{ color: "#2563EB", fontWeight: 950 }}>»</span>
                  <div style={{
                    fontFamily: "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace",
                    fontSize: "12.5px",
                    color: "#0F172A",
                  }}>
                    Đang giữ {checkoutRes?.reservations?.length ?? 3} mục cho{" "}
                    {inv?.code || `INV-${invoiceId}`}
                  </div>
                </div>

                {checkoutRes && (
                  <pre style={{
                    marginTop: 10,
                    background: "#F8FAFC",
                    border: "1px solid #E2E8F0",
                    borderRadius: 10,
                    padding: 12,
                    overflow: "auto",
                    fontFamily: "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace",
                    fontSize: "12.5px",
                    color: "#0F172A",
                  }}>
                    {JSON.stringify(
                      {
                        status: "success",
                        invoiceCode: checkoutRes.invoiceCode,
                        reservations: checkoutRes.reservations,
                      },
                      null,
                      2
                    )}
                  </pre>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Step 2 */}
        <section className="sales-card sales-mt-16" aria-label="Pay commit stock">
          <div className="sales-card-header">
            <div className="sales-flex sales-gap-12" style={{ alignItems: "flex-start" }}>
              <div style={{
                width: 30,
                height: 30,
                borderRadius: 999,
                display: "grid",
                placeItems: "center",
                fontWeight: 950,
                border: "1px solid #DCE7FF",
                background: "#F1F5F9",
                color: "#64748B",
                flex: "0 0 auto",
                marginTop: 1,
              }}>2</div>
              <div>
                <h3 style={{ margin: 0, fontWeight: 950, color: "#0F172A", lineHeight: 1.2 }}>
                  Thanh toán (Xuất kho)
                </h3>
                <p style={{ margin: "3px 0 0", color: "#64748B", fontWeight: 700, fontSize: 13 }}>
                  Ghi lại giao dịch thanh toán để hoàn tất hóa đơn.
                </p>
              </div>
            </div>
          </div>

          <div className="sales-card-body">
            <div className="payGrid" style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 12,
            }}>
              <div className="sales-field">
                <div className="sales-flex-between">
                  <span className="sales-label">Số tiền ($)</span>
                </div>
                <input
                  placeholder="số tiền"
                  value={pay.amount}
                  onChange={(e) => setPay({ ...pay, amount: e.target.value })}
                  className="sales-input"
                />
              </div>

              <div className="sales-field">
                <div className="sales-flex-between">
                  <span className="sales-label">Phương thức thanh toán</span>
                </div>
                <select
                  value={pay.paymentMethod}
                  onChange={(e) =>
                    setPay({ ...pay, paymentMethod: e.target.value })
                  }
                  className="sales-select"
                >
                  <option value="CASH">CASH</option>
                  <option value="CARD">CARD</option>
                  <option value="MOMO">MOMO</option>
                  <option value="VNPAY">VNPAY</option>
                  <option value="BANK_TRANSFER">BANK_TRANSFER</option>
                </select>
              </div>

              <div className="sales-field" style={{ gridColumn: "1 / -1" }}>
                <div className="sales-flex-between">
                  <span className="sales-label">Mã giao dịch</span>
                  <span style={{ fontSize: 12, color: "#94A3B8", fontWeight: 800 }}>
                    (Tùy chọn)
                  </span>
                </div>
                <input
                  placeholder="vd: TXN-123456789"
                  value={pay.transactionId}
                  onChange={(e) =>
                    setPay({ ...pay, transactionId: e.target.value })
                  }
                  className="sales-input"
                />
              </div>
            </div>

            <div className="sales-flex" style={{ justifyContent: "flex-end", marginTop: 14 }}>
              <button
                type="button"
                onClick={doPay}
                disabled={!canPay}
                className={!canPay ? "sales-btn-ghost" : "sales-btn-primary"}
                style={!canPay ? { opacity: 0.7, cursor: "not-allowed" } : {}}
                title={!canPay ? "Nhập số tiền hợp lệ để thanh toán" : "Thanh toán"}
              >
                <span aria-hidden="true">💳</span>
                Thanh toán{" "}
                {pay.amount && !Number.isNaN(Number(pay.amount))
                  ? `$${Number(pay.amount).toFixed(2)}`
                  : ""}
              </button>
            </div>
          </div>
        </section>

        {/* Step 3 */}
        <section className="sales-card sales-mt-16" style={{
          background: "#FFF7F7",
          border: "1px solid #FECACA",
        }} aria-label="Cancel invoice">
          <div className="sales-card-header" style={{
            borderBottom: "1px solid rgba(254,202,202,0.7)",
            background: "#FFF7F7",
          }}>
            <div className="sales-flex sales-gap-12" style={{ alignItems: "flex-start" }}>
              <div style={{
                width: 30,
                height: 30,
                borderRadius: 999,
                display: "grid",
                placeItems: "center",
                fontWeight: 950,
                border: "1px solid #DCE7FF",
                background: "#F1F5F9",
                color: "#64748B",
                flex: "0 0 auto",
                marginTop: 1,
              }}>3</div>
              <div>
                <h3 style={{ margin: 0, fontWeight: 950, color: "#0F172A", lineHeight: 1.2 }}>
                  Hủy hóa đơn
                </h3>
                <p style={{ margin: "3px 0 0", color: "#64748B", fontWeight: 700, fontSize: 13 }}>
                  Giải phóng hàng đã giữ và hủy giao dịch này.
                </p>
              </div>
            </div>
          </div>

          <div className="sales-card-body">
            <div className="sales-field" style={{ maxWidth: 520 }}>
              <div className="sales-flex-between">
                <span className="sales-label">Lý do hủy</span>
              </div>
              <input
                placeholder="vd: Khách từ chối, Sai đơn thuốc..."
                value={cancelReason}
                onChange={(e) => setCancelReason(e.target.value)}
                className="sales-input"
              />
            </div>

            <div className="sales-flex" style={{ justifyContent: "flex-end", marginTop: 14 }}>
              <button
                type="button"
                onClick={doCancel}
                style={{
                  height: 40,
                  padding: "0 16px",
                  borderRadius: 12,
                  border: "1px solid #FCA5A5",
                  background: "#FEE2E2",
                  color: "#B91C1C",
                  fontWeight: 950,
                  cursor: "pointer",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 10,
                }}
              >
                <span aria-hidden="true">🗑️</span>
                Hủy hóa đơn
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
