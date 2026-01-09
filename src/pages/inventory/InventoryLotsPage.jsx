import React, { useEffect, useState } from "react";
import { inventoryApi } from "../../api/inventoryApi";
import { useNavigate } from "react-router-dom";
import "../../assets/styles/inventory.css";

export default function InventoryLotsPage() {
  const nav = useNavigate();
  const [rows, setRows] = useState([]);
  const [err, setErr] = useState("");

  const [medicineId, setMedicineId] = useState("");
  const [expBefore, setExpBefore] = useState("");
  const [onlyAvailable, setOnlyAvailable] = useState(false);

  const load = async () => {
    setErr("");
    try {
      const data = await inventoryApi.listLots({
        medicineId: medicineId ? Number(medicineId) : undefined,
        expBefore: expBefore || undefined,
        onlyAvailable,
      });
      setRows(Array.isArray(data) ? data : []);
    } catch (e) {
        setErr(e?.response?.data?.message || e?.message || "Tải danh sách lô thất bại");
    }
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const parseYMD = (s) => {
    if (!s) return null;
    const d = new Date(s);
    return Number.isNaN(d.getTime()) ? null : d;
  };

  const fmtDate = (s) => {
    const d = parseYMD(s);
    if (!d) return s || "";
    try {
      return new Intl.DateTimeFormat("en-US", {
        month: "short",
        day: "2-digit",
        year: "numeric",
      }).format(d);
    } catch {
      return s || "";
    }
  };

  const expiryTone = (expiryDate) => {
    const d = parseYMD(expiryDate);
    if (!d) return "ok";
    const now = new Date();
    const days = Math.floor((d.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
    if (days < 0) return "expired";
    if (days <= 30) return "near";
    return "ok";
  };

  const resetFilters = () => {
    setMedicineId("");
    setExpBefore("");
    setOnlyAvailable(false);
    // keep behavior safe: reload list after reset
    // (does not change API logic, just triggers load like Apply/Reload)
    setTimeout(() => load(), 0);
  };

  return (
    <div className="inv-page">
      <div className="inv-topbar">
        <div>
          <div className="inv-breadcrumb" aria-label="Breadcrumb">
            <span style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
              <span style={{ width: 16, height: 16, color: "#64748B" }} aria-hidden="true">
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none">
                  <path
                    d="M4 10.5 12 4l8 6.5V20a1 1 0 0 1-1 1h-5v-6H10v6H5a1 1 0 0 1-1-1v-9.5Z"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              <span>Kho hàng</span>
            </span>
            <span className="inv-crumb-sep">›</span>
            <span style={{ color: "#0F172A" }}>Lô hàng</span>
          </div>

          <h1 className="inv-title">Lô Hàng Tồn Kho</h1>
          <p className="inv-subtitle">
            Quản lý lô hàng, theo dõi ngày hết hạn và giám sát khả dụng.
          </p>
        </div>

        <button onClick={load} className="inv-reload-btn" type="button">
          <span aria-hidden="true" style={{ color: "#0F172A" }}>
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none">
              <path
                d="M20 12a8 8 0 1 1-2.34-5.66"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <path
                d="M20 4v6h-6"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
          Tải lại
        </button>
      </div>

      <div className="inv-card">
        <div className="inv-card-body inv-filter-grid-2">
          {/* Medicine filter */}
          <div>
            <div className="inv-label" style={{ marginBottom: 8 }}>ID Thuốc / Tên</div>
            <div className="inv-icon-input-wrap">
              <span className="inv-input-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none">
                  <path
                    d="M10.5 18a7.5 7.5 0 1 1 0-15 7.5 7.5 0 0 1 0 15Z"
                    stroke="currentColor"
                    strokeWidth="2"
                  />
                  <path
                    d="M16.5 16.5 21 21"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
              <input
                placeholder="vd: Amoxicillin hoặc MED-102"
                value={medicineId}
                onChange={(e) => setMedicineId(e.target.value)}
                className="inv-icon-input"
              />
            </div>
          </div>

          {/* Expiry before */}
          <div>
            <div className="inv-label" style={{ marginBottom: 8 }}>Hết hạn trước</div>
            <div className="inv-icon-input-wrap">
              <span className="inv-input-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none">
                  <path
                    d="M7 3v3M17 3v3"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                  <path
                    d="M4 8h16"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                  <path
                    d="M6 5h12a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Z"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              <input
                type="date"
                value={expBefore}
                onChange={(e) => setExpBefore(e.target.value)}
                className="inv-icon-input"
              />
            </div>
          </div>

          {/* only available */}
          <label className="inv-checkbox-label">
            <input
              type="checkbox"
              checked={onlyAvailable}
              onChange={(e) => setOnlyAvailable(e.target.checked)}
              className="inv-checkbox-input"
            />
            Chỉ hiện có sẵn
          </label>

          <button type="button" onClick={load} className="inv-apply-btn">
            Áp dụng
          </button>

          <button type="button" onClick={resetFilters} className="inv-reset-btn">
            Đặt lại
          </button>
        </div>
      </div>

      {err && <div className="inv-error-box">{err}</div>}

      <div className="inv-table-card">
        <table className="inv-table">
          <thead style={{ background: "#F8FAFC" }}>
            <tr>
              <th className="inv-th">
                <input type="checkbox" disabled aria-label="Select all (UI only)" />
              </th>
              <th className="inv-th">ID Lô</th>
              <th className="inv-th">Thuốc</th>
              <th className="inv-th">Số lô</th>
              <th className="inv-th">Ngày hết hạn</th>
              <th className="inv-th">Tồn kho</th>
              <th className="inv-th">Đã đặt</th>
              <th className="inv-th inv-avail-col">Khả dụng</th>
              <th className="inv-th">Trạng thái</th>
              <th className="inv-th">Hành động</th>
            </tr>
          </thead>

          <tbody>
            {rows.map((x) => {
              const onHand = x.qtyOnHand ?? x.onHand ?? 0;
              const reserved = x.qtyReserved ?? x.reserved ?? 0;
              const avail = x.available ?? onHand - reserved;

              const lotKey = x.lotId ?? x.id;
              const lotIdText = lotKey != null ? `#L-${lotKey}` : "";
              const tone = expiryTone(x.expiryDate);

              const medicinePrimary =
                x.medicineName || x.medicineCode || `Medicine #${x.medicineId ?? ""}`;
              const medicineSecondary = x.medicineId ? `MED-${x.medicineId}` : "";

              return (
                <tr key={lotKey}>
                  <td className="inv-td">
                    <input
                      type="checkbox"
                      aria-label={`Select lot ${lotIdText}`}
                      className="inv-checkbox-input"
                    />
                  </td>

                  <td className="inv-td">{lotIdText}</td>

                  <td className="inv-td">
                    <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
                      <div style={{ fontWeight: 950 }}>{medicinePrimary}</div>
                      <div className="inv-muted">{medicineSecondary}</div>
                    </div>
                  </td>

                  <td className="inv-td">{x.lotNumber || ""}</td>

                  <td className="inv-td">
                    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      <span
                        style={{
                          color: tone === "expired" || tone === "near" ? "#EA580C" : "#0F172A",
                          fontWeight: 950,
                        }}
                      >
                        {fmtDate(x.expiryDate)}
                      </span>

                      {(tone === "near" || tone === "expired") && (
                        <span
                          title={tone === "expired" ? "Đã hết hạn" : "Sắp hết hạn"}
                          aria-label={tone === "expired" ? "Đã hết hạn" : "Sắp hết hạn"}
                          style={{
                            width: 18,
                            height: 18,
                            color: "#EA580C",
                            display: "inline-flex",
                          }}
                        >
                          <svg viewBox="0 0 24 24" width="18" height="18" fill="none">
                            <path
                              d="M12 3 1.8 20.2A1.5 1.5 0 0 0 3.1 22h17.8a1.5 1.5 0 0 0 1.3-1.8L12 3Z"
                              fill="currentColor"
                              opacity="0.16"
                            />
                            <path
                              d="M12 8v6"
                              stroke="currentColor"
                              strokeWidth="2.4"
                              strokeLinecap="round"
                            />
                            <path
                              d="M12 18h.01"
                              stroke="currentColor"
                              strokeWidth="3.4"
                              strokeLinecap="round"
                            />
                          </svg>
                        </span>
                      )}
                    </div>
                  </td>

                  <td className="inv-td">{onHand}</td>
                  <td className="inv-td">{reserved}</td>

                  <td className="inv-td inv-avail-col">
                    <span className="inv-avail-num">{avail}</span>
                  </td>

                  <td className="inv-td">
                    <span className={`inv-pill inv-pill-${tone}`}>
                      {tone === "expired" ? "Hết hạn" : tone === "near" ? "Sắp hết hạn" : "Ổn"}
                    </span>
                  </td>

                  <td className="inv-td">
                    <button
                      type="button"
                      onClick={() => nav(`/inventory/lots/${lotKey}`)}
                      className="inv-eye-btn"
                      aria-label="View lot"
                      title="Xem"
                    >
                      <svg viewBox="0 0 24 24" width="18" height="18" fill="none">
                        <path
                          d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"
                          stroke="currentColor"
                          strokeWidth="2"
                        />
                        <path
                          d="M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z"
                          stroke="currentColor"
                          strokeWidth="2"
                        />
                      </svg>
                    </button>
                  </td>
                </tr>
              );
            })}

            {rows.length === 0 && (
              <tr>
                <td colSpan={10} className="inv-td" style={{ padding: "22px 14px" }}>
                  <span className="inv-muted">Không có dữ liệu</span>
                </td>
              </tr>
            )}
          </tbody>
        </table>

        <div className="inv-table-footer">
          <div>
            Hiển thị <b>1</b> đến <b>{Math.min(rows.length || 0, rows.length || 0)}</b> trong{" "}
            <b>{rows.length}</b> kết quả
          </div>

          {/* UI-only pagination block to match the screenshot (no logic changes) */}
          <div className="inv-pager" aria-label="Pagination (UI only)">
            <button type="button" className="inv-pager-btn" aria-label="Previous">
              ‹
            </button>
            <button type="button" className="inv-pager-btn inv-pager-btn-active">
              1
            </button>
            <button type="button" className="inv-pager-btn">
              2
            </button>
            <button type="button" className="inv-pager-btn">
              3
            </button>
            <button type="button" className="inv-pager-btn">
              …
            </button>
            <button
              type="button"
              className="inv-pager-btn"
              aria-label="Next"
            >
              ›
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
