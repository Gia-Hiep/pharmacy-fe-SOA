import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { dashboardApi } from "../../api/dashboardApi";
import KpiCard from "../../components/dashboard/KpiCard";
import AlertList from "../../components/dashboard/AlertList";
import QuickActions from "../../components/dashboard/QuickActions";

function toDateTimeRangeToday() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");

  // LocalDateTime string dạng "YYYY-MM-DDTHH:mm:ss"
  const dateFrom = `${y}-${m}-${d}T00:00:00`;
  const dateTo = `${y}-${m}-${d}T23:59:59`;
  return { dateFrom, dateTo, day: `${y}-${m}-${d}` };
}

function isUserActive(u) {
  // fallback theo nhiều kiểu field có thể trả từ BE
  // ưu tiên boolean active/isActive/enabled
  if (typeof u?.active === "boolean") return u.active;
  if (typeof u?.isActive === "boolean") return u.isActive;
  if (typeof u?.enabled === "boolean") return u.enabled;

  // nếu backend dùng status
  if (typeof u?.status === "string") return u.status.toUpperCase() === "ACTIVE";

  // mặc định: coi là active (để không bị 0 hết)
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
          dashboardApi.expiring(), // optional before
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
    // sales invoice entity thường có total (BigDecimal)
    // fallback nếu BE trả amount khác
    return paidInvoicesToday.reduce((sum, inv) => {
      const n = Number(inv?.total ?? inv?.amount ?? 0);
      return sum + (Number.isFinite(n) ? n : 0);
    }, 0);
  }, [paidInvoicesToday]);

  const badge = warningsCount > 0
    ? { text: `Cảnh báo (${warningsCount})`, bg: "#fff3cd", color: "#856404" }
    : { text: "Hệ thống ổn định", bg: "#d4edda", color: "#155724" };

  return (
    <div style={{ maxWidth: 1200, margin: "30px auto", fontFamily: "system-ui" }}>
      <div style={{ display: "flex", justifyContent: "space-between", gap: 16, flexWrap: "wrap" }}>
        <div>
          <h2 style={{ margin: 0 }}>👋 Chào mừng trở lại, Quản trị viên</h2>
          <div style={{ color: "#666", marginTop: 6 }}>
            {toDateTimeRangeToday().day}
          </div>
        </div>

        <div style={{
          alignSelf: "center",
          padding: "8px 12px",
          borderRadius: 999,
          background: badge.bg,
          color: badge.color,
          fontWeight: 600
        }}>
          {badge.text}
        </div>
      </div>

      {err && <div style={{ color: "crimson", marginTop: 12 }}>{err}</div>}
      {loading && <div style={{ marginTop: 12, color: "#666" }}>Đang tải...</div>}

      {/* KPI */}
      <div style={{ display: "flex", gap: 16, flexWrap: "wrap", marginTop: 18 }}>
        <KpiCard title="Tổng người dùng" value={users.length} to="/admin/users" />
        <KpiCard title="Người dùng hoạt động" value={activeUsers} to="/admin/users" />
        <KpiCard title="Thuốc" value={medicines.length} to="/catalog/medicines" />
        <KpiCard title="Sắp hết hàng" value={lowStock.length} to="/inventory/alerts" />
        <KpiCard title="Nhập hàng hôm nay" value={purchasesToday.length} to="/purchase/purchases" />
        <KpiCard title="Doanh thu hôm nay" value={revenueToday} hint="tổng hóa đơn ĐÃ THANH TOÁN" to="/sales/invoices" />
      </div>

      {/* Alerts */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginTop: 18 }}>
        <AlertList
          title="⚠️ Sắp hết hàng"
          items={lowStock}
          renderItem={(x, idx) => (
            <Link
              key={x?.medicineId ?? idx}
              to="/inventory/alerts"
              style={{ textDecoration: "none", color: "inherit" }}
            >
              <div style={{ padding: 10, borderRadius: 10, border: "1px solid #f0f0f0" }}>
                <div><b>Thuốc #{x?.medicineId ?? "?"}</b></div>
                <div style={{ color: "#666", fontSize: 13 }}>
                  sẵn có: {x?.available ?? x?.qtyAvailable ?? "?"}
                  {x?.threshold != null ? ` | ngưỡng: ${x.threshold}` : ""}
                </div>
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
              style={{ textDecoration: "none", color: "inherit" }}
            >
              <div style={{ padding: 10, borderRadius: 10, border: "1px solid #f0f0f0" }}>
                <div><b>Lô #{x?.lotId ?? "?"}</b></div>
                <div style={{ color: "#666", fontSize: 13 }}>
                  thuốc: {x?.medicineId ?? "?"}
                  {x?.expiryDate ? ` | hết hạn: ${String(x.expiryDate)}` : ""}
                  {x?.qtyOnHand != null ? ` | tồn: ${x.qtyOnHand}` : ""}
                </div>
              </div>
            </Link>
          )}
        />
      </div>

      {/* Quick Actions */}
      <div style={{ marginTop: 18 }}>
        <h3 style={{ marginBottom: 10 }}>Thao tác nhanh</h3>
        <QuickActions />
      </div>
    </div>
  );
}
