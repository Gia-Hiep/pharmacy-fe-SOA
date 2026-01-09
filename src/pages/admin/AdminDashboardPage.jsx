import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { dashboardApi } from "../../api/dashboardApi";
import KpiCard from "../../components/dashboard/KpiCard";
import AlertList from "../../components/dashboard/AlertList";
import QuickActions from "../../components/dashboard/QuickActions";
import "../../assets/styles/admin.css";

function toDateTimeRangeToday() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");

  const dateFrom = `${y}-${m}-${d}T00:00:00`;
  const dateTo = `${y}-${m}-${d}T23:59:59`;
  return { dateFrom, dateTo, day: `${y}-${m}-${d}` };
}

function isUserActive(u) {
  if (typeof u?.active === "boolean") return u.active;
  if (typeof u?.isActive === "boolean") return u.isActive;
  if (typeof u?.enabled === "boolean") return u.enabled;
  if (typeof u?.status === "string") return u.status.toUpperCase() === "ACTIVE";
  return true;
}

export default function AdminDashboardPage() {
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");

  const [users, setUsers] = useState([]);
  const [medicines, setMedicines] = useState([]);
  const [lowStock, setLowStock] = useState([]);
  const [expiring, setExpiring] = useState([]);

  const [purchasesToday, setPurchasesToday] = useState([]);
  const [paidInvoicesToday, setPaidInvoicesToday] = useState([]);

  useEffect(() => {
    const { dateFrom, dateTo } = toDateTimeRangeToday();

    (async () => {
      setErr("");
      setLoading(true);
      try {
        const [
          u,
          meds,
          low,
          exp,
          purchases,
          paidInv,
        ] = await Promise.all([
          dashboardApi.listUsers(),
          dashboardApi.countMedicines(),
          dashboardApi.lowStock(),
          dashboardApi.expiring(),
          dashboardApi.purchasesToday(dateFrom, dateTo),
          dashboardApi.paidInvoicesToday(dateFrom, dateTo),
        ]);

        setUsers(Array.isArray(u) ? u : []);
        setMedicines(Array.isArray(meds) ? meds : []);
        setLowStock(Array.isArray(low) ? low : []);
        setExpiring(Array.isArray(exp) ? exp : []);
        setPurchasesToday(Array.isArray(purchases) ? purchases : []);
        setPaidInvoicesToday(Array.isArray(paidInv) ? paidInv : []);
      } catch (e) {
        setErr(e?.response?.data?.message || e?.message || "Tải dashboard thất bại");
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const activeUsers = useMemo(
    () => users.filter(isUserActive).length,
    [users]
  );

  const warningsCount = lowStock.length + expiring.length;

  const revenueToday = useMemo(() => {
    return paidInvoicesToday.reduce((sum, inv) => {
      const n = Number(inv?.total ?? inv?.amount ?? 0);
      return sum + (Number.isFinite(n) ? n : 0);
    }, 0);
  }, [paidInvoicesToday]);

  const badge = warningsCount > 0
    ? { text: `Cảnh báo (${warningsCount})`, bg: "#fff3cd", color: "#856404" }
    : { text: "Hệ thống ổn định", bg: "#d4edda", color: "#155724" };

  return (
    <div className="ad-page">
      <div className="ad-header ad-dash-welcome">
        <div>
          <h2 className="ad-title">👋 Chào mừng trở lại, Quản trị viên</h2>
          <div style={{ color: "#666", marginTop: 6 }} className="ad-sub-text">
            {toDateTimeRangeToday().day}
          </div>
        </div>

        <div
          className="ad-dash-badge"
          style={{
            background: badge.bg,
            color: badge.color,
          }}
        >
          {badge.text}
        </div>
      </div>

      {err && <div style={{ color: "crimson", marginTop: 12 }}>{err}</div>}
      {loading && <div className="ad-loading">Đang tải...</div>}

      {/* KPI */}
      <div className="ad-dash-kpi-row">
        <KpiCard title="Tổng người dùng" value={users.length} to="/admin/users" />
        <KpiCard title="Người dùng hoạt động" value={activeUsers} to="/admin/users" />
        <KpiCard title="Thuốc" value={medicines.length} to="/catalog/medicines" />
        <KpiCard title="Sắp hết hàng" value={lowStock.length} to="/inventory/alerts" />
        <KpiCard title="Nhập hàng hôm nay" value={purchasesToday.length} to="/purchase/purchases" />
        <KpiCard title="Doanh thu hôm nay" value={revenueToday} hint="tổng hóa đơn ĐÃ THANH TOÁN" to="/sales/invoices" />
      </div>

      {/* Alerts */}
      <div className="ad-dash-alert-grid">
        <AlertList
          title="⚠️ Sắp hết hàng"
          items={lowStock}
          renderItem={(x, idx) => (
            <Link
              key={x?.medicineId ?? idx}
              to="/inventory/alerts"
              className="ad-alert-item"
            >
              <div><b>Thuốc #{x?.medicineId ?? "?"}</b></div>
              <div className="ad-alert-sub">
                sẵn có: {x?.available ?? x?.qtyAvailable ?? "?"}
                {x?.threshold != null ? ` | ngưỡng: ${x.threshold}` : ""}
              </div>
            </Link>
          )}
        />

        <AlertList
          title="⏰ Sắp hết hạn"
          items={expiring}
          renderItem={(x, idx) => (
            <Link
              key={x?.lotId ?? idx}
              to="/inventory/alerts?tab=expiry"
              className="ad-alert-item"
            >
              <div><b>Lô #{x?.lotId ?? "?"}</b></div>
              <div className="ad-alert-sub">
                thuốc: {x?.medicineId ?? "?"}
                {x?.expiryDate ? ` | hết hạn: ${String(x.expiryDate)}` : ""}
                {x?.qtyOnHand != null ? ` | tồn: ${x.qtyOnHand}` : ""}
              </div>
            </Link>
          )}
        />
      </div>

      {/* Quick Actions */}
      <div style={{ marginTop: 18 }}>
        <h3 style={{ marginBottom: 10, fontSize: 18, fontWeight: 800 }}>Thao tác nhanh</h3>
        <QuickActions />
      </div>
    </div>
  );
}
