import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { dashboardPharmacistApi } from "../../api/dashboardPharmacistApi";
import KpiCard from "../../components/dashboard/KpiCard";
import AlertList from "../../components/dashboard/AlertList";

function todayStr() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`; // YYYY-MM-DD
}

function pick(rx, keys, fallback = "-") {
  for (const k of keys) {
    const v = rx?.[k];
    if (v !== undefined && v !== null && String(v).trim() !== "") return v;
  }
  return fallback;
}

export default function PharmacistDashboardPage() {
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");

  const [pending, setPending] = useState([]);
  const [processing, setProcessing] = useState([]);
  const [lowStock, setLowStock] = useState([]);
  const [expiring, setExpiring] = useState([]);

  // queue filters
  const [tab, setTab] = useState("PENDING"); // PENDING | PROCESSING
  const [q, setQ] = useState("");
  const [phone, setPhone] = useState("");

  useEffect(() => {
    const day = todayStr();
    (async () => {
      setErr("");
      setLoading(true);
      try {
        const [p1, p2, low, exp] = await Promise.all([
          dashboardPharmacistApi.listPrescriptions({ status: "PENDING", dateFrom: day, dateTo: day }),
          dashboardPharmacistApi.listPrescriptions({ status: "PROCESSING", dateFrom: day, dateTo: day }),
          dashboardPharmacistApi.lowStock(),
          dashboardPharmacistApi.expiring(),
        ]);

        setPending(Array.isArray(p1) ? p1 : []);
        setProcessing(Array.isArray(p2) ? p2 : []);
        setLowStock(Array.isArray(low) ? low : []);
        setExpiring(Array.isArray(exp) ? exp : []);
      } catch (e) {
        setErr(e?.response?.data?.message || e?.message || "Tải dữ liệu thất bại");
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const queue = tab === "PENDING" ? pending : processing;

  const filteredQueue = useMemo(() => {
    const qq = q.trim().toLowerCase();
    const ph = phone.trim();
    return queue.filter((rx) => {
      const code = String(pick(rx, ["code", "rxCode", "prescriptionCode"], "")).toLowerCase();
      const doctor = String(pick(rx, ["doctorName", "doctor", "doctorFullName"], "")).toLowerCase();
      const customerPhone = String(pick(rx, ["customerPhone", "phone"], ""));

      const okQ = !qq || code.includes(qq) || doctor.includes(qq);
      const okPhone = !ph || customerPhone.includes(ph);
      return okQ && okPhone;
    });
  }, [queue, q, phone]);

  const badge = (lowStock.length + expiring.length) > 0
    ? { text: `Cảnh báo (${lowStock.length + expiring.length})`, bg: "#fff3cd", color: "#856404" }
    : { text: "Hệ thống OK", bg: "#d4edda", color: "#155724" };

  return (
    <div style={{ maxWidth: 1200, margin: "30px auto", fontFamily: "system-ui" }}>
      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", gap: 16, flexWrap: "wrap" }}>
        <div>
          <h2 style={{ margin: 0 }}>💊 Bảng thông tin dược sĩ</h2>
          <div style={{ color: "#666", marginTop: 6 }}>{todayStr()}</div>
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

      {/* Task Cards */}
      <div style={{ display: "flex", gap: 16, flexWrap: "wrap", marginTop: 18 }}>
        <KpiCard title="Đơn thuốc chờ duyệt (hôm nay)" value={pending.length} to="/prescriptions?status=PENDING" />
        <KpiCard title="Đơn thuốc đang xử lý (hôm nay)" value={processing.length} to="/prescriptions?status=PROCESSING" />
        <KpiCard title="Sắp hết hàng" value={lowStock.length} to="/inventory/alerts" />
        <KpiCard title="Sắp hết hạn" value={expiring.length} to="/inventory/alerts?tab=expiry" />
      </div>

      {/* Today Queue + Alerts */}
      <div style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr", gap: 16, marginTop: 18 }}>
        {/* Queue */}
        <div style={{ border: "1px solid #eee", borderRadius: 12, padding: 12 }}>
          <div style={{ display: "flex", justifyContent: "space-between", gap: 12, flexWrap: "wrap" }}>
            <div>
              <b>Hàng đợi hôm nay</b>
              <div style={{ color: "#666", fontSize: 13, marginTop: 4 }}>
                {tab === "PENDING" ? "Đơn chờ xử lý" : "Đơn đang xử lý"}
              </div>
            </div>

            <div style={{ display: "flex", gap: 8 }}>
              <button
                onClick={() => setTab("PENDING")}
                style={{
                  padding: "8px 10px",
                  borderRadius: 10,
                  border: "1px solid #eee",
                  background: tab === "PENDING" ? "#f6f6f6" : "white",
                  cursor: "pointer"
                }}
              >
                Chờ xử lý
              </button>
              <button
                onClick={() => setTab("PROCESSING")}
                style={{
                  padding: "8px 10px",
                  borderRadius: 10,
                  border: "1px solid #eee",
                  background: tab === "PROCESSING" ? "#f6f6f6" : "white",
                  cursor: "pointer"
                }}
              >
                Đang xử lý
              </button>
            </div>
          </div>

          {/* filters */}
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: 12 }}>
            <input
              placeholder="Tìm theo mã / bác sĩ..."
              value={q}
              onChange={(e) => setQ(e.target.value)}
              style={{ flex: 1, minWidth: 220, padding: 8 }}
            />
            <input
              placeholder="SĐT..."
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              style={{ width: 180, padding: 8 }}
            />
          </div>

          {/* list */}
          <div style={{ marginTop: 12, display: "grid", gap: 10 }}>
            {filteredQueue.length === 0 ? (
              <div style={{ color: "#999" }}>Không có đơn phù hợp.</div>
            ) : (
              filteredQueue.slice(0, 12).map((rx) => {
                const id = rx?.id;
                const code = pick(rx, ["code", "rxCode", "prescriptionCode"], `#${id ?? "?"}`);
                const p = pick(rx, ["customerPhone", "phone"], "-");
                const doctor = pick(rx, ["doctorName", "doctor", "doctorFullName"], "-");
                const status = pick(rx, ["status"], tab);

                return (
                  <Link
                    key={id ?? code}
                    to={`/prescriptions/${id}`}
                    style={{ textDecoration: "none", color: "inherit" }}
                  >
                    <div style={{ border: "1px solid #f0f0f0", borderRadius: 10, padding: 10 }}>
                      <div style={{ display: "flex", justifyContent: "space-between", gap: 10 }}>
                        <b>{code}</b>
                        <span style={{ color: "#666" }}>{status}</span>
                      </div>
                      <div style={{ color: "#666", fontSize: 13, marginTop: 4 }}>
                        SĐT: {p} • bác sĩ: {doctor}
                      </div>
                    </div>
                  </Link>
                );
              })
            )}
          </div>

          <div style={{ marginTop: 10 }}>
            <Link to="/prescriptions" style={{ color: "#333" }}>Xem tất cả đơn thuốc →</Link>
          </div>
        </div>

        {/* Alerts */}
        <div style={{ display: "grid", gap: 16 }}>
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
                    tồn: {x?.available ?? x?.qtyAvailable ?? "?"}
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
                    {x?.expiryDate ? ` | hsd: ${String(x.expiryDate)}` : ""}
                    {x?.qtyOnHand != null ? ` | tồn: ${x.qtyOnHand}` : ""}
                  </div>
                </div>
              </Link>
            )}
          />
        </div>
      </div>

      {/* Quick Actions */}
      <div style={{ marginTop: 18 }}>
        <h3 style={{ marginBottom: 10 }}>Thao tác nhanh</h3>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
          <Link to="/prescriptions" style={btnStyle}>➕ Đơn thuốc mới</Link>
          <Link to="/inventory/alerts" style={btnStyle}>⚠️ Cảnh báo kho</Link>
          <Link to="/inventory/summary" style={btnStyle}>📦 Tổng quan kho</Link>
        </div>
      </div>
    </div>
  );
}

const btnStyle = {
  display: "inline-block",
  border: "1px solid #eee",
  padding: "10px 12px",
  borderRadius: 10,
  textDecoration: "none",
  color: "inherit",
};
