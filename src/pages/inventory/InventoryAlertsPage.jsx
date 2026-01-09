import React, { useEffect, useState } from "react";
import { inventoryApi } from "../../api/inventoryApi";
import "../../assets/styles/inventory.css";

export default function InventoryAlertsPage() {
  const [low, setLow] = useState([]);
  const [exp, setExp] = useState([]);
  const [before, setBefore] = useState("");
  const [err, setErr] = useState("");

  const load = async () => {
    setErr("");
    try {
      const [a, b] = await Promise.all([
        inventoryApi.lowStock(),
        inventoryApi.expiryAlerts({ before: before || undefined }),
      ]);
      setLow(Array.isArray(a) ? a : []);
      setExp(Array.isArray(b) ? b : []);
    } catch (e) {
      setErr(e?.response?.data?.message || e?.message || "Tải cảnh báo thất bại");
    }
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const lowCount = low.length;
  const expCount = exp.length;

  const lowPillTone = (available, threshold) => {
    const a = Number(available ?? 0);
    const t = Number(threshold ?? 0);
    if (Number.isNaN(a) || Number.isNaN(t)) return "warn";
    if (a <= Math.max(1, Math.floor(t * 0.5))) return "danger";
    return "warn";
  };

  const expiryStatus = (expiryDate) => {
    if (!expiryDate) return { label: "WATCH", tone: "gray" };
    const d = new Date(expiryDate);
    if (Number.isNaN(d.getTime())) return { label: "WATCH", tone: "gray" };
    const now = new Date();
    // compare by midnight to avoid tz noise
    const dd = new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
    const nn = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
    const diffDays = Math.round((dd - nn) / (1000 * 60 * 60 * 24));
    if (diffDays < 0) return { label: "NGHIÊM TRỌNG", tone: "danger", sub: `Hết hạn ${Math.abs(diffDays)} ngày trước` };
    if (diffDays <= 14) return { label: "CẢNH BÁO", tone: "warn", sub: `Trong ${diffDays} ngày` };
    return { label: "THEO DÕI", tone: "gray", sub: `Trong ${diffDays} ngày` };
  };

  const IconTriangle = () => (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none">
      <path
        d="M12 3 2.8 20.5a1.2 1.2 0 0 0 1.06 1.8h16.28a1.2 1.2 0 0 0 1.06-1.8L12 3Z"
        fill="currentColor"
        opacity="0.15"
      />
      <path
        d="M12 8v5"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M12 17.2h.01"
        stroke="currentColor"
        strokeWidth="3.4"
        strokeLinecap="round"
      />
    </svg>
  );

  const IconCalendar = () => (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none">
      <path
        d="M7 3v3M17 3v3"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M4 8h16"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M6 5h12a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Z"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <path
        d="M9 12h6"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  );

  const IconReload = () => (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none">
      <path
        d="M20 12a8 8 0 1 1-2.34-5.66"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M20 4v6h-6"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );

  const IconClipboard = () => (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none">
      <path
        d="M9 3h6v3H9V3Z"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <path
        d="M7 6h10v15H7V6Z"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <path
        d="M9.5 11.5h5"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    </svg>
  );

  return (
    <div className="inv-page">
      {/* Header */}
      <div className="inv-topbar">
        <div className="inv-page-title-wrap" style={{ minWidth: 320 }}>
          <div className="inv-breadcrumb">Kho hàng &nbsp;›&nbsp; Cảnh báo</div>
          <h1 className="inv-title" style={{ fontSize: 28 }}>Cảnh báo kho hàng</h1>
        </div>

        <div className="inv-actions">
          <div className="inv-date-wrap">
            <div className="inv-label">Hết hạn trước</div>
            <input
              type="date"
              value={before}
              onChange={(e) => setBefore(e.target.value)}
              className="inv-control"
            />
          </div>

          <button onClick={load} className="inv-btn-secondary" type="button" style={{ height: 42 }}>
            <span aria-hidden="true" style={{ display: "inline-flex" }}>
              <IconReload />
            </span>
            Tải lại
          </button>
        </div>
      </div>

      {err && <div className="inv-error-box">{err}</div>}

      {/* Stat cards */}
      <div className="inv-stats-row">
        <div className="inv-stat-card">
          <div className="inv-stat-text">
            <div className="inv-stat-label">Mặt hàng sắp hết</div>
            <div className="inv-stat-value">{lowCount}</div>
          </div>
          <div className="inv-stat-icon-wrap inv-stat-icon-warn" aria-hidden="true">
            <IconTriangle />
          </div>
        </div>

        <div className="inv-stat-card">
          <div className="inv-stat-text">
            <div className="inv-stat-label">Mặt hàng sắp hết hạn</div>
            <div className="inv-stat-value">{expCount}</div>
          </div>
          <div className="inv-stat-icon-wrap inv-stat-icon-red" aria-hidden="true">
            <IconCalendar />
          </div>
        </div>
      </div>

      {/* Two cards grid */}
      <div className="inv-grid-2">
        {/* Low Stock Alerts */}
        <section className="inv-card" aria-label="Low Stock Alerts">
          <div className="inv-card-header">
            <div className="inv-card-header-left">
              <div className="inv-icon-box-lg inv-icon-low" aria-hidden="true">
                <IconClipboard />
              </div>
              <h2 className="inv-card-title" style={{ fontSize: 18 }}>Cảnh báo sắp hết hàng</h2>
            </div>

            {/* purely visual link like mock */}
            <a href="#" onClick={(e) => e.preventDefault()} className="inv-view-all">
              Xem tất cả
            </a>
          </div>

          <table className="inv-table">
            <thead style={{ background: "#FBFCFE" }}>
              <tr>
                <th className="inv-th">Thông tin thuốc</th>
                <th className="inv-th">Khả dụng</th>
                <th className="inv-th">Ngưỡng</th>
                <th className="inv-th">Hành động</th>
              </tr>
            </thead>
            <tbody>
              {low.map((x, idx) => (
                <tr key={idx}>
                  <td className="inv-td">
                    <div style={{ display: "grid", gap: 6 }}>
                      <div style={{ fontWeight: 950 }}>{x.medicineName || x.medicineId}</div>
                      <div className="inv-muted">
                        ID:&nbsp;
                        <a
                          href="#"
                          onClick={(e) => e.preventDefault()}
                          className="inv-link-subtle"
                        >
                          #{x.medicineId}
                        </a>
                      </div>
                    </div>
                  </td>

                  <td className="inv-td">
                    <span className={`inv-pill inv-pill-${lowPillTone(x.available, x.threshold)}`}>
                      {x.available} đơn vị
                    </span>
                  </td>

                  <td className="inv-td" style={{ color: "#165DEC" }}>{x.threshold}</td>

                  <td className="inv-td">
                    <button type="button" className="inv-action-btn">
                      Đặt lại
                    </button>
                  </td>
                </tr>
              ))}

              {low.length === 0 && (
                <tr>
                  <td colSpan={4} className="inv-td inv-muted">
                    Không có dữ liệu
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </section>

        {/* Expiry Watchlist */}
        <section className="inv-card" aria-label="Expiry Watchlist">
          <div className="inv-card-header">
            <div className="inv-card-header-left">
              <div className="inv-icon-box-lg inv-icon-exp" aria-hidden="true">
                <IconCalendar />
              </div>
              <h2 className="inv-card-title" style={{ fontSize: 18 }}>Danh sách theo dõi hết hạn</h2>
            </div>

            <a href="#" onClick={(e) => e.preventDefault()} className="inv-view-all">
              Xem tất cả
            </a>
          </div>

          <table className="inv-table">
            <thead style={{ background: "#FBFCFE" }}>
              <tr>
                <th className="inv-th">Thông tin lô</th>
                <th className="inv-th">Ngày hết hạn</th>
                <th className="inv-th">SL tồn kho</th>
                <th className="inv-th">Trạng thái</th>
              </tr>
            </thead>

            <tbody>
              {exp.map((x, idx) => {
                const st = expiryStatus(x.expiryDate);
                return (
                  <tr key={idx}>
                    <td className="inv-td">
                      <div style={{ display: "grid", gap: 6 }}>
                        <div style={{ fontWeight: 950 }}>
                          {x.medicineName || x.medicineId}
                        </div>
                        <div className="inv-muted">
                          Lot:&nbsp;
                          <a
                            href="#"
                            onClick={(e) => e.preventDefault()}
                            className="inv-link-subtle"
                          >
                            #{x.lotId}
                          </a>
                        </div>
                      </div>
                    </td>

                    <td className="inv-td">
                      <div style={{ display: "grid", gap: 6 }}>
                        <div
                          style={{
                            fontWeight: 950,
                            color: st.tone === "danger" ? "#DC2626" : "#0F172A",
                          }}
                        >
                          {x.expiryDate || ""}
                        </div>
                        {st.sub && (
                          <div
                            style={{
                              fontSize: 12,
                              fontWeight: 850,
                              color: st.tone === "danger" ? "#DC2626" : "#64748B",
                            }}
                          >
                            {st.sub}
                          </div>
                        )}
                      </div>
                    </td>

                    <td className="inv-td" style={{ color: "#165DEC" }}>{x.qtyOnHand}</td>

                    <td className="inv-td">
                      <span className={`inv-pill inv-pill-${st.tone}`}>{st.label}</span>
                    </td>
                  </tr>
                );
              })}

              {exp.length === 0 && (
                <tr>
                  <td colSpan={4} className="inv-td inv-muted">
                    Không có dữ liệu
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </section>
      </div>

      {/* Footer note like mock */}
      <div className="inv-footnote">
        <span aria-hidden="true" style={{ display: "inline-flex" }}>
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none">
            <path
              d="M12 22a10 10 0 1 0-10-10 10 10 0 0 0 10 10Z"
              stroke="currentColor"
              strokeWidth="2.2"
            />
            <path
              d="M12 10v6"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            <path
              d="M12 7.2h.01"
              stroke="currentColor"
              strokeWidth="3.2"
              strokeLinecap="round"
            />
          </svg>
        </span>
        Cảnh báo được tự động làm mới mỗi giờ. Đồng bộ lần cuối: 10 phút trước.
      </div>

      <div style={{ display: "none" }} className="inv-alerts-grid" />
    </div>
  );
}
