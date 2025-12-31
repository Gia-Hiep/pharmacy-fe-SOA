import React, { useEffect, useState, useCallback, useMemo } from "react";
import { Link, useParams } from "react-router-dom";
import { salesApi } from "../../api/salesApi";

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

  const styles = useMemo(
    () => ({
      page: {
        fontFamily: "system-ui",
        background: "#F6F8FC",
        minHeight: "100vh",
        padding: "26px 16px 48px",
      },
      container: { maxWidth: 900, margin: "0 auto" },

      headerRow: {
        display: "flex",
        alignItems: "flex-start",
        justifyContent: "space-between",
        gap: 16,
        marginBottom: 14,
      },
      titleWrap: { minWidth: 240 },
      title: {
        margin: 0,
        fontSize: 32,
        fontWeight: 950,
        letterSpacing: "-0.02em",
        color: "#0F172A",
        lineHeight: 1.12,
      },
      subtitle: {
        margin: "6px 0 0",
        color: "#64748B",
        fontSize: 14,
        fontWeight: 650,
      },
      backLink: {
        display: "inline-flex",
        alignItems: "center",
        gap: 8,
        textDecoration: "none",
        color: "#334155",
        fontWeight: 850,
        padding: "10px 12px",
        borderRadius: 12,
        border: "1px solid transparent",
      },
      backArrow: { fontSize: 16, lineHeight: 1 },

      card: {
        background: "#fff",
        borderRadius: 14,
        border: "1px solid #E6EDF7",
        boxShadow: "0 16px 42px rgba(15,23,42,0.08)",
        overflow: "hidden",
      },

      alert: (type) => {
        const map = {
          success: { bg: "#ECFDF3", bd: "#BBF7D0", fg: "#166534" },
          error: { bg: "#FEF2F2", bd: "#FECACA", fg: "#991B1B" },
        };
        const t = map[type] || map.success;
        return {
          border: `1px solid ${t.bd}`,
          background: t.bg,
          color: t.fg,
          borderRadius: 12,
          padding: "14px 16px",
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "space-between",
          gap: 14,
          margin: "12px 0 16px",
        };
      },
      alertLeft: { display: "flex", gap: 12, alignItems: "flex-start" },
      alertIcon: (type) => ({
        width: 22,
        height: 22,
        borderRadius: 999,
        display: "grid",
        placeItems: "center",
        background: type === "error" ? "#EF4444" : "#22C55E",
        color: "#fff",
        fontWeight: 950,
        flex: "0 0 auto",
        marginTop: 1,
      }),
      alertTitle: { fontWeight: 950, marginBottom: 2 },
      alertText: { fontWeight: 750, color: "inherit" },
      closeBtn: (type) => ({
        border: "none",
        background: "transparent",
        cursor: "pointer",
        color: type === "error" ? "#991B1B" : "#166534",
        fontSize: 18,
        fontWeight: 900,
        lineHeight: 1,
      }),

      overview: {
        background: "#fff",
        borderRadius: 14,
        border: "1px solid #E6EDF7",
        boxShadow: "0 16px 42px rgba(15,23,42,0.08)",
        overflow: "hidden",
        marginBottom: 16,
      },
      overviewInner: { padding: 16 },
      overviewTopLabel: {
        fontSize: 12,
        letterSpacing: "0.08em",
        textTransform: "uppercase",
        color: "#64748B",
        fontWeight: 950,
        marginBottom: 14,
      },
      overviewGrid: {
        display: "grid",
        gridTemplateColumns: "1.1fr 1fr 1fr 1.2fr",
        gap: 16,
        alignItems: "end",
      },
      ovLabel: { color: "#64748B", fontWeight: 800, fontSize: 13 },
      ovValue: { color: "#0F172A", fontWeight: 950, marginTop: 6 },
      codeRow: { display: "flex", gap: 10, alignItems: "center" },
      codeIcon: {
        width: 22,
        height: 22,
        borderRadius: 8,
        background: "#EEF4FF",
        border: "1px solid #DCE7FF",
        display: "grid",
        placeItems: "center",
        color: "#2563EB",
        fontWeight: 950,
      },
      amount: {
        textAlign: "right",
      },
      amountValue: {
        marginTop: 2,
        fontSize: 34,
        fontWeight: 1000,
        color: "#2563EB",
        letterSpacing: "-0.02em",
      },
      overviewBottomBar: { height: 4, background: "#2563EB" },

      stepCard: {
        background: "#fff",
        borderRadius: 14,
        border: "1px solid #E6EDF7",
        boxShadow: "0 16px 42px rgba(15,23,42,0.08)",
        overflow: "hidden",
        marginTop: 16,
      },
      stepHeader: {
        padding: "14px 16px",
        display: "flex",
        alignItems: "flex-start",
        justifyContent: "space-between",
        gap: 14,
        borderBottom: "1px solid #EEF2F6",
      },
      stepLeft: { display: "flex", gap: 12, alignItems: "flex-start" },
      stepNum: (kind) => ({
        width: 30,
        height: 30,
        borderRadius: 999,
        display: "grid",
        placeItems: "center",
        fontWeight: 950,
        border: "1px solid #DCE7FF",
        background: kind === "active" ? "#2563EB" : "#F1F5F9",
        color: kind === "active" ? "#fff" : "#64748B",
        flex: "0 0 auto",
        marginTop: 1,
      }),
      stepTitle: {
        margin: 0,
        fontWeight: 950,
        color: "#0F172A",
        lineHeight: 1.2,
      },
      stepDesc: {
        margin: "3px 0 0",
        color: "#64748B",
        fontWeight: 700,
        fontSize: 13,
      },
      stepBody: { padding: 16 },

      primaryBtn: (disabled) => ({
        height: 40,
        padding: "0 16px",
        borderRadius: 12,
        border: "1px solid #1D4ED8",
        background: disabled ? "#A5B4FC" : "#2563EB",
        color: "#fff",
        fontWeight: 950,
        cursor: disabled ? "not-allowed" : "pointer",
        display: "inline-flex",
        alignItems: "center",
        gap: 10,
        boxShadow: disabled ? "none" : "0 14px 28px rgba(37, 99, 235, 0.18)",
      }),
      ghostBtn: {
        height: 40,
        padding: "0 14px",
        borderRadius: 12,
        border: "1px solid #D6DEE9",
        background: "#fff",
        color: "#0F172A",
        fontWeight: 900,
        cursor: "pointer",
      },

      sysLog: {
        marginTop: 14,
        border: "1px solid #E6EDF7",
        borderRadius: 12,
        overflow: "hidden",
        background: "#fff",
      },
      sysHead: {
        padding: "10px 12px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        borderBottom: "1px solid #EEF2F6",
        background: "#F8FAFF",
      },
      sysTitle: {
        fontSize: 12,
        letterSpacing: "0.08em",
        textTransform: "uppercase",
        color: "#64748B",
        fontWeight: 950,
      },
      dots: { display: "flex", gap: 6 },
      dot: {
        width: 8,
        height: 8,
        borderRadius: 999,
        background: "#CBD5E1",
      },
      sysBody: { padding: 12 },
      logLine: { display: "flex", gap: 10, alignItems: "flex-start" },
      check: { color: "#16A34A", fontWeight: 950 },
      logText: {
        fontFamily:
          "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace",
        fontSize: 12.5,
        color: "#0F172A",
      },
      pre: {
        marginTop: 10,
        background: "#F8FAFC",
        border: "1px solid #E2E8F0",
        borderRadius: 10,
        padding: 12,
        overflow: "auto",
        fontFamily:
          "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace",
        fontSize: 12.5,
        color: "#0F172A",
      },

      formGrid: {
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: 16,
      },
      field: { display: "grid", gap: 8 },
      labelRow: { display: "flex", gap: 10, alignItems: "baseline" },
      label: { fontWeight: 900, color: "#0F172A", fontSize: 13 },
      optional: { fontSize: 12, color: "#94A3B8", fontWeight: 800 },

      input: {
        height: 42,
        borderRadius: 10,
        border: "1px solid #D6DEE9",
        padding: "0 12px",
        outline: "none",
        fontSize: 14,
        fontWeight: 700,
        color: "#0F172A",
        background: "#fff",
      },
      select: {
        height: 42,
        borderRadius: 10,
        border: "1px solid #D6DEE9",
        padding: "0 12px",
        outline: "none",
        fontSize: 14,
        fontWeight: 750,
        color: "#0F172A",
        background: "#fff",
      },
      full: { gridColumn: "1 / -1" },

      payFooter: {
        display: "flex",
        justifyContent: "flex-end",
        marginTop: 14,
      },
      payBtnDisabled: {
        height: 40,
        padding: "0 16px",
        borderRadius: 12,
        border: "1px solid #E2E8F0",
        background: "#E2E8F0",
        color: "#94A3B8",
        fontWeight: 950,
        display: "inline-flex",
        alignItems: "center",
        gap: 10,
        cursor: "not-allowed",
      },

      cancelCard: {
        background: "#FFF7F7",
        borderRadius: 14,
        border: "1px solid #FECACA",
        boxShadow: "0 16px 42px rgba(15,23,42,0.06)",
        overflow: "hidden",
        marginTop: 16,
      },
      cancelHeader: {
        padding: "14px 16px",
        display: "flex",
        alignItems: "flex-start",
        justifyContent: "space-between",
        gap: 14,
        borderBottom: "1px solid rgba(254,202,202,0.7)",
        background: "#FFF7F7",
      },
      dangerBtn: {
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
      },

      // responsive
      css: `
        @media (max-width: 860px) {
          .ovGrid { grid-template-columns: 1fr 1fr !important; }
          .amountCol { text-align: left !important; }
          .payGrid { grid-template-columns: 1fr !important; }
        }
      `,
    }),
    []
  );

  // dùng cho các action (checkout/pay) để reload lại invoice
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

  const statusPill = (kind) => {
    const map = {
      DRAFT: { bg: "#EFF6FF", bd: "#BFDBFE", fg: "#1D4ED8" },
      WAIT_PAYMENT: { bg: "#FFF7ED", bd: "#FED7AA", fg: "#9A3412" },
      PAID: { bg: "#ECFDF3", bd: "#BBF7D0", fg: "#166534" },
      CANCELLED: { bg: "#FEF2F2", bd: "#FECACA", fg: "#991B1B" },

      UNPAID: { bg: "#FFF7ED", bd: "#FED7AA", fg: "#9A3412" },
      PARTIAL: { bg: "#FFF7ED", bd: "#FED7AA", fg: "#9A3412" },
      PENDING: { bg: "#EFF6FF", bd: "#BFDBFE", fg: "#1D4ED8" },
      PROCESSING: { bg: "#EFF6FF", bd: "#BFDBFE", fg: "#1D4ED8" },
      COMPLETED: { bg: "#ECFDF3", bd: "#BBF7D0", fg: "#166534" },
    };
    const t = map[kind] || { bg: "#F1F5F9", bd: "#E2E8F0", fg: "#334155" };
    return {
      display: "inline-flex",
      alignItems: "center",
      padding: "6px 10px",
      borderRadius: 999,
      border: `1px solid ${t.bd}`,
      background: t.bg,
      color: t.fg,
      fontWeight: 950,
      fontSize: 12,
      lineHeight: 1,
      marginTop: 6,
    };
  };

  const canPay =
    String(pay.amount || "").trim().length > 0 &&
    !Number.isNaN(Number(pay.amount)) &&
    Number(pay.amount) > 0;

  return (
    <div style={styles.page}>
      <style>{styles.css}</style>

      <div style={styles.container}>
        <div style={styles.headerRow}>
            <div style={styles.titleWrap}>
              <h1 style={styles.title}>Thanh toán &amp; Checkout</h1>
              <p style={styles.subtitle}>
                Quản lý vòng đời hóa đơn: giữ hàng, xử lý thanh toán, hoặc hủy.
              </p>
            </div>

            <Link to={`/sales/invoices/${invoiceId}`} style={styles.backLink}>
              <span style={styles.backArrow} aria-hidden="true">
                ←
              </span>
              Quay lại
            </Link>
          </div>

          {/* Alerts like reference */}
          {err && (
            <div style={styles.alert("error")} role="alert">
              <div style={styles.alertLeft}>
                <span style={styles.alertIcon("error")} aria-hidden="true">
                  !
                </span>
                <div>
                  <div style={styles.alertTitle}>Lỗi</div>
                  <div style={styles.alertText}>{err}</div>
                </div>
            </div>
            <button
              type="button"
              aria-label="Close"
              onClick={() => setErr("")}
              style={styles.closeBtn("error")}
            >
              ×
            </button>
          </div>
        )}

        {msg && (
          <div style={styles.alert("success")} role="status" aria-live="polite">
            <div style={styles.alertLeft}>
              <span style={styles.alertIcon("success")} aria-hidden="true">
                ✓
              </span>
              <div>
                <div style={styles.alertTitle}>Đã tạo hóa đơn</div>
                <div style={styles.alertText}>
                  Hóa đơn <b>#{inv?.code || `INV-${invoiceId}`}</b> đã được khởi tạo thành công. 
                  Tiến hành thanh toán.
                </div>
              </div>
            </div>
            <button
              type="button"
              aria-label="Close"
              onClick={() => setMsg("")}
              style={styles.closeBtn("success")}
            >
              ×
            </button>
          </div>
        )}

        {/* Invoice overview card */}
        <section style={styles.overview} aria-label="Invoice overview">
          <div style={styles.overviewInner}>
            <div style={styles.overviewTopLabel}>Tổng quan hóa đơn</div>

            <div className="ovGrid" style={styles.overviewGrid}>
              <div>
                <div style={styles.ovLabel}>Mã hóa đơn</div>
                <div style={{ ...styles.ovValue, fontWeight: 1000 }}>
                  <div style={styles.codeRow}>
                    <span style={styles.codeIcon} aria-hidden="true">
                      #
                    </span>
                    <span>{inv?.code || `INV-${invoiceId}`}</span>
                  </div>
                </div>
              </div>

              <div>
                <div style={styles.ovLabel}>Trạng thái</div>
                <div style={styles.ovValue}>
                  <span style={statusPill(inv?.status || "PENDING")}>
                    {inv?.status || "PENDING"}
                  </span>
                </div>
              </div>

              <div>
                <div style={styles.ovLabel}>Thanh toán</div>
                <div style={styles.ovValue}>
                  <span style={statusPill(inv?.paymentStatus || "UNPAID")}>
                    {inv?.paymentStatus || "UNPAID"}
                  </span>
                </div>
              </div>

              <div className="amountCol" style={styles.amount}>
                <div style={styles.ovLabel}>Tổng tiền</div>
                <div style={styles.amountValue}>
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
          <div style={styles.overviewBottomBar} />
        </section>

        {/* Step 1 */}
        <section style={styles.stepCard} aria-label="Checkout reserve stock">
          <div style={styles.stepHeader}>
            <div style={styles.stepLeft}>
              <div style={styles.stepNum("active")}>1</div>
              <div>
                <h3 style={styles.stepTitle}>Checkout (Giữ hàng)</h3>
                <p style={styles.stepDesc}>
                  Kiểm tra tồn kho và giữ hàng từ kho.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={doCheckout}
              style={styles.primaryBtn(false)}
            >
              <span aria-hidden="true">🧾</span>
              Checkout
            </button>
          </div>

          {/* System Log block */}
          <div style={styles.stepBody}>
            <div style={styles.sysLog}>
              <div style={styles.sysHead}>
                <div style={styles.sysTitle}>Nhật ký hệ thống</div>
                <div style={styles.dots} aria-hidden="true">
                  <span style={styles.dot} />
                  <span style={styles.dot} />
                  <span style={styles.dot} />
                </div>
              </div>

              <div style={styles.sysBody}>
                <div style={styles.logLine}>
                  <span style={styles.check} aria-hidden="true">
                    ✓
                  </span>
                  <div style={styles.logText}>Đang kiểm tra tồn kho...</div>
                </div>
                <div style={{ ...styles.logLine, marginTop: 6 }}>
                  <span style={styles.check} aria-hidden="true">
                    ✓
                  </span>
                  <div style={styles.logText}>
                    Kho_A phản hồi: &quot;Có sẵn&quot;
                  </div>
                </div>
                <div style={{ ...styles.logLine, marginTop: 6 }}>
                  <span
                    style={{ color: "#2563EB", fontWeight: 950 }}
                    aria-hidden="true"
                  >
                    »
                  </span>
                  <div style={styles.logText}>
                    Đang giữ {checkoutRes?.reservations?.length ?? 3} mục cho{" "}
                    {inv?.code || `INV-${invoiceId}`}
                  </div>
                </div>

                {checkoutRes && (
                  <pre style={styles.pre}>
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
        <section style={styles.stepCard} aria-label="Pay commit stock">
          <div style={styles.stepHeader}>
            <div style={styles.stepLeft}>
              <div style={styles.stepNum("idle")}>2</div>
              <div>
                <h3 style={styles.stepTitle}>Thanh toán (Xuất kho)</h3>
                <p style={styles.stepDesc}>
                  Ghi lại giao dịch thanh toán để hoàn tất hóa đơn.
                </p>
              </div>
            </div>
          </div>

          <div style={styles.stepBody}>
            <div className="payGrid" style={styles.formGrid}>
              <div style={styles.field}>
                <div style={styles.labelRow}>
                  <span style={styles.label}>Số tiền ($)</span>
                </div>
                <input
                  placeholder="số tiền"
                  value={pay.amount}
                  onChange={(e) => setPay({ ...pay, amount: e.target.value })}
                  style={styles.input}
                />
              </div>

              <div style={styles.field}>
                <div style={styles.labelRow}>
                  <span style={styles.label}>Phương thức thanh toán</span>
                </div>
                <select
                  value={pay.paymentMethod}
                  onChange={(e) =>
                    setPay({ ...pay, paymentMethod: e.target.value })
                  }
                  style={styles.select}
                >
                  <option value="CASH">CASH</option>
                  <option value="CARD">CARD</option>
                  <option value="MOMO">MOMO</option>
                  <option value="VNPAY">VNPAY</option>
                  <option value="BANK_TRANSFER">BANK_TRANSFER</option>
                </select>
              </div>

              <div style={{ ...styles.field, ...styles.full }}>
                <div style={styles.labelRow}>
                  <span style={styles.label}>Mã giao dịch</span>
                  <span style={styles.optional}>(Tùy chọn)</span>
                </div>
                <input
                  placeholder="vd: TXN-123456789"
                  value={pay.transactionId}
                  onChange={(e) =>
                    setPay({ ...pay, transactionId: e.target.value })
                  }
                  style={styles.input}
                />
              </div>
            </div>

            <div style={styles.payFooter}>
              <button
                type="button"
                onClick={doPay}
                disabled={!canPay}
                style={
                  !canPay ? styles.payBtnDisabled : styles.primaryBtn(false)
                }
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
        <section style={styles.cancelCard} aria-label="Cancel invoice">
          <div style={styles.cancelHeader}>
            <div style={styles.stepLeft}>
              <div style={styles.stepNum("idle")}>3</div>
              <div>
                <h3 style={styles.stepTitle}>Hủy hóa đơn</h3>
                <p style={styles.stepDesc}>
                  Giải phóng hàng đã giữ và hủy giao dịch này.
                </p>
              </div>
            </div>
          </div>

          <div style={styles.stepBody}>
            <div style={{ ...styles.field, maxWidth: 520 }}>
              <div style={styles.labelRow}>
                <span style={styles.label}>Lý do hủy</span>
              </div>
              <input
                placeholder="vd: Khách từ chối, Sai đơn thuốc..."
                value={cancelReason}
                onChange={(e) => setCancelReason(e.target.value)}
                style={styles.input}
              />
            </div>

            <div style={{ marginTop: 12 }}>
              <button type="button" onClick={doCancel} style={styles.dangerBtn}>
                <span aria-hidden="true">⛔</span>
                Cancel Invoice
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
