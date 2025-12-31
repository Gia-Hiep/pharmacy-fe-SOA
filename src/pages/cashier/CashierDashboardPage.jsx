import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { dashboardCashierApi } from "../../api/dashboardCashierApi";
import { salesApi } from "../../api/salesApi";
import KpiCard from "../../components/dashboard/KpiCard";

// format tiền đơn giản
function money(v) {
  const n = Number(v || 0);
  return n.toLocaleString("vi-VN");
}

function nowCode() {
  // INV-YYYYMMDD-HHMMSS
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const da = String(d.getDate()).padStart(2, "0");
  const hh = String(d.getHours()).padStart(2, "0");
  const mm = String(d.getMinutes()).padStart(2, "0");
  const ss = String(d.getSeconds()).padStart(2, "0");
  return `INV-${y}${m}${da}-${hh}${mm}${ss}`;
}

export default function CashierDashboardPage() {
  const nav = useNavigate();
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");

  const [stats, setStats] = useState({
    invoicesToday: 0,
    revenueToday: 0,
    unpaidCount: 0,
    checkoutPendingCount: 0,
    recent: [],
  });

  // nếu anh lưu user trong localStorage, có thể lấy cashierId để filter theo ca
  const cashierId = useMemo(() => {
    try {
      const u = JSON.parse(localStorage.getItem("user") || "null");
      return u?.userId ?? u?.id ?? null;
    } catch {
      return null;
    }
  }, []);

  const reload = async () => {
    setErr("");
    setLoading(true);
    try {
      const s = await dashboardCashierApi.loadTodayInvoices({ cashierId });
      setStats(s);
    } catch (e) {
      setErr(
        e?.response?.data?.message ||
          e?.message ||
          "Tải dashboard thu ngân thất bại"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    reload().catch(() => {});
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const newInvoice = async () => {
    setErr("");
    try {
      const created = await salesApi.createInvoice({
        code: nowCode(),
        customerPhone: null,
        customerName: null,
      });
      nav(`/sales/invoices/${created.id}`); // hoặc route POS của anh
    } catch (e) {
      setErr(e?.response?.data?.message || e?.message || "Tạo hóa đơn thất bại");
    }
  };

  const styles = useMemo(
    () => ({
      page: {
        maxWidth: 1200,
        margin: "0 auto",
        padding: "22px 18px 52px",
        fontFamily:
          "system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif",
        color: "#0F172A",
      },

      headerRow: {
        display: "flex",
        justifyContent: "space-between",
        gap: 16,
        flexWrap: "wrap",
        alignItems: "flex-start",
      },
      title: { margin: 0, fontSize: 30, fontWeight: 950, letterSpacing: "-0.02em" },
      subtitle: { color: "#64748B", marginTop: 8, fontWeight: 700 },

      headerActions: { display: "flex", gap: 10, alignItems: "center" },
      ghostBtn: {
        height: 40,
        padding: "0 12px",
        borderRadius: 10,
        border: "1px solid #E2E8F0",
        background: "#FFFFFF",
        cursor: "pointer",
        fontWeight: 900,
        color: "#0F172A",
        display: "inline-flex",
        alignItems: "center",
        gap: 8,
      },

      alertErr: { color: "#DC2626", fontWeight: 800, marginTop: 12 },
      loading: { marginTop: 12, color: "#64748B", fontWeight: 700 },

      primaryWrap: { marginTop: 18 },
      primaryBtn: {
        width: "100%",
        padding: "18px 16px",
        borderRadius: 14,
        border: "1px solid rgba(15, 23, 42, 0.14)",
        background: "#0F172A",
        color: "#FFFFFF",
        fontSize: 18,
        fontWeight: 950,
        cursor: "pointer",
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 10,
        boxShadow: "0 14px 30px rgba(15, 23, 42, 0.16)",
      },
      primaryHint: { color: "#64748B", marginTop: 8, fontSize: 13, fontWeight: 700 },

      kpiRow: { display: "flex", gap: 16, flexWrap: "wrap", marginTop: 18 },

      grid: {
        display: "grid",
        gridTemplateColumns: "1.6fr 1fr",
        gap: 16,
        marginTop: 18,
        alignItems: "start",
      },

      card: {
        border: "1px solid #E6EDF7",
        borderRadius: 14,
        background: "#FFFFFF",
        boxShadow: "0 1px 0 rgba(16,24,40,0.02)",
        overflow: "hidden",
      },
      cardHeader: {
        padding: "14px 14px",
        borderBottom: "1px solid #EEF2F6",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        gap: 10,
      },
      cardTitle: { margin: 0, fontWeight: 950, color: "#0F172A" },
      cardLink: { color: "#165DEC", textDecoration: "none", fontWeight: 900 },

      cardBody: { padding: 14 },

      list: { display: "grid", gap: 10 },

      invLink: { textDecoration: "none", color: "inherit" },
      invItem: {
        border: "1px solid #EEF2F6",
        borderRadius: 12,
        padding: 12,
        background: "#FFFFFF",
      },
      invTop: { display: "flex", justifyContent: "space-between", gap: 10 },
      invCode: { fontWeight: 950, color: "#0F172A" },
      invMeta: { color: "#64748B", fontWeight: 800, fontSize: 13, whiteSpace: "nowrap" },
      invSub: { color: "#64748B", fontSize: 13, marginTop: 6, fontWeight: 700 },

      empty: { color: "#94A3B8", fontWeight: 800 },

      shortcutStack: { display: "grid", gap: 10 },
      shortcut: {
        display: "inline-flex",
        alignItems: "center",
        gap: 10,
        border: "1px solid #EEF2F6",
        padding: "10px 12px",
        borderRadius: 12,
        textDecoration: "none",
        color: "#0F172A",
        fontWeight: 900,
        background: "#FFFFFF",
      },

      responsiveCss: `
        @media (max-width: 980px) {
          .__cd_grid { grid-template-columns: 1fr !important; }
        }
      `,
    }),
    []
  );

  return (
    <div style={styles.page}>
      <style>{styles.responsiveCss}</style>

      {/* Header */}
      <div style={styles.headerRow}>
        <div>
          <h2 style={styles.title}>🧾 Thu ngân (POS)</h2>
          <div style={styles.subtitle}>Bán nhanh • ít thao tác • 1 click = hành động</div>
        </div>

        <div style={styles.headerActions}>
          <button onClick={reload} style={styles.ghostBtn}>
            ↻ Làm mới
          </button>
        </div>
      </div>

      {err && <div style={styles.alertErr}>{err}</div>}
      {loading && <div style={styles.loading}>Đang tải...</div>}

      {/* Big Primary Action */}
      <div style={styles.primaryWrap}>
        <button onClick={newInvoice} style={styles.primaryBtn}>
          ➕ Tạo hóa đơn mới (POS)
        </button>
        <div style={styles.primaryHint}>Tạo hóa đơn mới và chuyển thẳng sang màn hình xử lý.</div>
      </div>

      {/* Today Stats */}
      <div style={styles.kpiRow}>
        <KpiCard title="Hóa đơn hôm nay" value={stats.invoicesToday} to="/sales/invoices" />
        <KpiCard
          title="Doanh thu hôm nay"
          value={money(stats.revenueToday)}
          to="/sales/invoices?paymentStatus=PAID"
        />
        <KpiCard
          title="Hóa đơn chưa thanh toán"
          value={stats.unpaidCount}
          to="/sales/invoices?paymentStatus=UNPAID"
        />
        <KpiCard
          title="Chờ thanh toán"
          value={stats.checkoutPendingCount}
          to="/sales/invoices?status=WAIT_PAYMENT"
        />
      </div>

      {/* Recent invoices + shortcuts */}
      <div style={styles.grid} className="__cd_grid">
        {/* Recent */}
        <section style={styles.card} aria-label="Hóa đơn gần đây">
          <div style={styles.cardHeader}>
            <div style={styles.cardTitle}>Hóa đơn gần đây</div>
            <Link to="/sales/invoices" style={styles.cardLink}>
              Xem tất cả →
            </Link>
          </div>

          <div style={styles.cardBody}>
            <div style={styles.list}>
              {stats.recent.length === 0 ? (
                <div style={styles.empty}>Chưa có hóa đơn hôm nay.</div>
              ) : (
                stats.recent.map((inv) => (
                  <Link key={inv.id} to={`/sales/invoices/${inv.id}`} style={styles.invLink}>
                    <div style={styles.invItem}>
                      <div style={styles.invTop}>
                        <div style={styles.invCode}>{inv.code || `#${inv.id}`}</div>
                        <div style={styles.invMeta}>
                          {String(inv.status || "").toUpperCase()} •{" "}
                          {String(inv.paymentStatus || "").toUpperCase()}
                        </div>
                      </div>
                      <div style={styles.invSub}>
                        tổng: {money(inv.total)} • khách hàng: {inv.customerId ?? "-"} • đơn thuốc:{" "}
                        {inv.prescriptionId ?? "-"}
                      </div>
                    </div>
                  </Link>
                ))
              )}
            </div>
          </div>
        </section>

        {/* Shortcuts */}
        <section style={styles.card} aria-label="Phím tắt">
          <div style={styles.cardHeader}>
            <div style={styles.cardTitle}>Phím tắt</div>
            <span style={{ color: "#94A3B8", fontWeight: 800, fontSize: 12, letterSpacing: "0.12em" }}>
              NHANH
            </span>
          </div>

          <div style={styles.cardBody}>
            <div style={styles.shortcutStack}>
              <Link to="/sales/invoices" style={styles.shortcut}>
                🧾 Danh sách hóa đơn
              </Link>
              <Link to="/sales/invoices?status=WAIT_PAYMENT" style={styles.shortcut}>
                ⏳ Chờ thanh toán
              </Link>
              <Link to="/sales/invoices?paymentStatus=PAID" style={styles.shortcut}>
                💳 Đã thanh toán
              </Link>
            </div>

          </div>
        </section>
      </div>
    </div>
  );
}
