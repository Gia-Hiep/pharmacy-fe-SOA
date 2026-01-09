import React, { useEffect, useState } from "react";
import { inventoryApi } from "../../api/inventoryApi";
import { useNavigate, useParams } from "react-router-dom";
import "../../assets/styles/inventory.css";

export default function InventoryLotDetailPage() {
  const nav = useNavigate();
  const { lotId } = useParams();
  const [row, setRow] = useState(null);
  const [err, setErr] = useState("");

  useEffect(() => {
    (async () => {
      setErr("");
      try {
        const data = await inventoryApi.getLot(lotId);
        setRow(data);
      } catch (e) {
        setErr(e?.response?.data?.message || e?.message || "Tải thông tin lô thất bại");
      }
    })();
  }, [lotId]);

  const lotKey = row?.lotId ?? row?.id ?? lotId;
  const lotNumber = row?.lotNumber || (lotKey != null ? `#Batch-${String(lotKey).padStart(4, "0")}` : "");
  const medicineName = row?.medicineName || row?.medicine || `Medicine #${row?.medicineId ?? ""}`;
  const medicineSub = row?.medicineSub || row?.strength || "";
  const manufacturer = row?.manufacturer || row?.manufacturerName || "";
  const manufacturerRef = row?.manufacturerRef || row?.manufacturerCode || "";

  const onHand = row?.qtyOnHand ?? row?.onHand ?? 0;
  const reserved = row?.qtyReserved ?? row?.reserved ?? 0;
  const available = row?.available ?? Math.max(0, Number(onHand) - Number(reserved));

  const importPrice = row?.importPrice ?? row?.cost ?? "";
  const totalValue =
    importPrice !== "" && !Number.isNaN(Number(importPrice))
      ? (Number(importPrice) * Number(onHand || 0)).toFixed(2)
      : "";

  const formatMoney = (v) => {
    if (v === "" || v == null) return "";
    const n = Number(v);
    if (Number.isNaN(n)) return String(v);
    return `$${n.toFixed(2)}`;
  };

  const formatDate = (s) => {
    if (!s) return "";
    const d = new Date(s);
    if (Number.isNaN(d.getTime())) return String(s);
    try {
      return new Intl.DateTimeFormat("en-US", {
        month: "short",
        day: "2-digit",
        year: "numeric",
      }).format(d);
    } catch {
      return String(s);
    }
  };

  const daysRemaining = (s) => {
    if (!s) return null;
    const d = new Date(s);
    if (Number.isNaN(d.getTime())) return null;
    const now = new Date();
    return Math.ceil((d.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
  };

  const expDays = daysRemaining(row?.expiryDate);

  const pct = (() => {
    const oh = Number(onHand || 0);
    if (!oh) return 0;
    const a = Number(available || 0);
    return Math.max(0, Math.min(100, Math.round((a / oh) * 100)));
  })();

  return (
    <div className="inv-page">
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
        <span className="inv-crumb-sep">/</span>
        <span>Lô</span>
        <span className="inv-crumb-sep">/</span>
        <span style={{ color: "#0F172A" }}>Lô {lotNumber}</span>
      </div>

      <div className="inv-page-header">
        <div>
          <div className="inv-page-title-wrap" style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
            <h1 className="inv-title">Chi tiết lô hàng</h1>
            <span className="inv-badge-valid">
              <span
                aria-hidden="true"
                style={{
                  width: 16,
                  height: 16,
                  borderRadius: 999,
                  background: "#22C55E",
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#FFFFFF",
                }}
              >
                <svg viewBox="0 0 24 24" width="14" height="14" fill="none">
                  <path
                    d="M20 6 9 17l-5-5"
                    stroke="currentColor"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              HỢP LỆ
            </span>
          </div>

          <p className="inv-subtitle">
            Xem chi tiết kho hàng cho Lô {lotNumber}
            <span style={{ color: "#94A3B8" }}> • </span>
            Cập nhật lần cuối{" "}
            {row?.updatedAt ? (
              <span>{formatDate(row.updatedAt)}</span>
            ) : (
              <span>gần đây</span>
            )}
          </p>
        </div>

        <div className="inv-actions">
          <button type="button" onClick={() => nav(-1)} className="inv-btn-back">
            <span aria-hidden="true">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none">
                <path
                  d="M15 18 9 12l6-6"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
            Quay lại
          </button>

          {/* UI-only button (does not change logic; no API calls) */}
          <button
            type="button"
            onClick={() => nav(`/inventory/lots/${lotKey}/edit`)}
            className="inv-btn-secondary"
            style={{ height: 42 }}
          >
            <span aria-hidden="true">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none">
                <path
                  d="M12 20h9"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
                <path
                  d="M16.5 3.5a2.1 2.1 0 0 1 3 3L8 18l-4 1 1-4 11.5-11.5Z"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
            Chỉnh sửa lô
          </button>
        </div>
      </div>

      {err && <div className="inv-error-box">{err}</div>}
      {!row && !err && <div style={{ color: "#64748B", fontWeight: 800 }}>Đang tải...</div>}

      {row && (
        <div className="inv-detail-grid">
          {/* LEFT */}
          <div className="inv-flex-col inv-gap-16">
            {/* Identification */}
            <div className="inv-card" style={{ marginTop: 0 }}>
              <div className="inv-card-header">
                <div className="inv-card-title-lg">
                  <span aria-hidden="true" style={{ color: "#2563EB" }}>
                    <svg viewBox="0 0 24 24" width="18" height="18" fill="none">
                      <path
                        d="M12 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z"
                        stroke="currentColor"
                        strokeWidth="2"
                      />
                      <path
                        d="M19.4 15a7.9 7.9 0 0 0-14.8 0"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                      />
                      <path
                        d="M12 22a10 10 0 1 0-10-10"
                        stroke="currentColor"
                        strokeWidth="0"
                        fill="currentColor"
                        opacity="0.0"
                      />
                    </svg>
                  </span>
                  Thông tin lô
                </div>
                <div className="inv-card-meta">CHỈ ĐỌC</div>
              </div>

              <div className="inv-card-body">
                <div className="inv-info-grid">
                  <div>
                    <div className="inv-field-label">Tên thuốc</div>
                    <div className="inv-flex" style={{ gap: 12, alignItems: "center" }}>
                      <div aria-hidden="true" className="inv-lot-icon-box">
                        <svg viewBox="0 0 24 24" width="18" height="18" fill="none">
                          <path
                            d="M9 3h6v4H9V3Z"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinejoin="round"
                          />
                          <path
                            d="M7 7h10v14H7V7Z"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinejoin="round"
                          />
                          <path
                            d="M10 12h4"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                          />
                        </svg>
                      </div>
                      <div>
                        <div className="inv-field-value">{medicineName}</div>
                        <div className="inv-field-sub">{medicineSub || " "}</div>
                      </div>
                    </div>
                  </div>

                  <div>
                    <div className="inv-field-label">Nhà sản xuất</div>
                    <div className="inv-field-value">{manufacturer || "-"}</div>
                    <div className="inv-field-sub">
                      {manufacturerRef ? `Ref: ${manufacturerRef}` : " "}
                    </div>
                  </div>
                </div>

                <hr className="inv-divider" />

                <div className="inv-info-grid">
                  <div>
                    <div className="inv-field-label">Số lô</div>
                    <div className="inv-field-value inv-mono">{lotNumber}</div>
                  </div>
                  <div>
                    <div className="inv-field-label">ID Lô nội bộ</div>
                    <div className="inv-field-value inv-mono">
                      {row.internalLotId || row.internalId || `LOT-${lotKey}`}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Dates & Costs */}
            <div className="inv-card" style={{ marginTop: 0 }}>
              <div className="inv-card-header">
                <div className="inv-card-title-lg">
                  <span aria-hidden="true" style={{ color: "#2563EB" }}>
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
                  Ngày tháng &amp; Chi phí
                </div>
              </div>

              <div className="inv-card-body">
                <div className="inv-info-grid">
                  <div>
                    <div className="inv-field-label">Ngày hết hạn</div>
                    <div className="inv-field-value">{formatDate(row.expiryDate) || "-"}</div>
                    <div style={{ marginTop: 6, fontWeight: 950, color: "#059669" }}>
                      {typeof expDays === "number" ? `còn ${expDays} ngày` : " "}
                    </div>
                  </div>

                  <div>
                    <div className="inv-field-label">Ngày sản xuất</div>
                    <div className="inv-field-value">
                      {formatDate(row.manufacturingDate) || "-"}
                    </div>
                  </div>
                </div>

                <hr className="inv-divider" />

                <div className="inv-info-grid">
                  <div>
                    <div className="inv-field-label">Giá nhập (mỗi đơn vị)</div>
                    <div className="inv-field-value">
                      {importPrice === "" ? "-" : formatMoney(importPrice)}
                    </div>
                  </div>

                  <div>
                    <div className="inv-field-label">Tổng giá trị lô</div>
                    <div className="inv-field-value">
                      {totalValue ? formatMoney(totalValue) : "-"}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT */}
          <div className="inv-flex-col inv-gap-16">
            {/* Stock Levels */}
            <div className="inv-card" style={{ marginTop: 0 }}>
              <div className="inv-stock-card-top">
                <div className="inv-card-title-lg">
                  <span aria-hidden="true" style={{ color: "#2563EB" }}>
                    <svg viewBox="0 0 24 24" width="18" height="18" fill="none">
                      <path
                        d="M4 7h6v14H4V7Z"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M14 3h6v18h-6V3Z"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M4 7V3h6"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                      />
                    </svg>
                  </span>
                  Mức tồn kho
                </div>
              </div>

              <div className="inv-ring-wrap">
                <div className="inv-ring" style={{ background: `conic-gradient(#165DEC ${pct}%, #EAF0FF 0)` }}>
                  <div className="inv-ring-inner">
                    <div className="inv-ring-num">{available}</div>
                    <div className="inv-ring-cap">KHẢ DỤNG</div>
                  </div>
                </div>
              </div>

              <div className="inv-stock-lines">
                <div className="inv-stock-line inv-line-blue">
                  <div className="inv-line-left">
                    <span className="inv-dot" style={{ background: "#165DEC" }} aria-hidden="true" />
                    Có thể bán
                  </div>
                  <div className="inv-line-val inv-text-blue">{available}</div>
                </div>

                <div className="inv-stock-line inv-line-amber">
                  <div className="inv-line-left">
                    <span className="inv-dot" style={{ background: "#F59E0B" }} aria-hidden="true" />
                    Đã đặt trước
                  </div>
                  <div className="inv-line-val inv-text-amber">{reserved}</div>
                </div>
              </div>

              <div className="inv-stock-total-row">
                <div>Tổng tồn kho</div>
                <div className="inv-stock-total-num">{onHand}</div>
              </div>

              <div className="inv-stock-footer">
                {/* UI-only button */}
                <button type="button" className="inv-btn-ghost" style={{ width: "100%" }}>
                  Xem lịch sử tồn kho
                </button>
              </div>
            </div>

            {/* Recent activity (UI-only to match design) */}
            <div className="inv-card" style={{ marginTop: 0 }}>
              <div className="inv-activity-head">Hoạt động gần đây</div>
              <div className="inv-activity-list">
                <div className="inv-activity-item">
                  <span className="inv-activity-dot" style={{ background: "#EF4444" }} aria-hidden="true" />
                  <div>
                    <div className="inv-activity-title">Đã bán 12 đơn vị</div>
                    <div className="inv-activity-sub">Hôm nay • Đơn hàng #9921</div>
                  </div>
                </div>
                <div className="inv-activity-item">
                  <span className="inv-activity-dot" style={{ background: "#F59E0B" }} aria-hidden="true" />
                  <div>
                    <div className="inv-activity-title">Đã đặt trước {reserved} đơn vị</div>
                    <div className="inv-activity-sub">Hôm qua • Chuyển nội bộ</div>
                  </div>
                </div>
                <div className="inv-activity-item" style={{ borderBottom: "none" }}>
                  <span className="inv-activity-dot" style={{ background: "#10B981" }} aria-hidden="true" />
                  <div>
                    <div className="inv-activity-title">Đã nhận {onHand} đơn vị</div>
                    <div className="inv-activity-sub">Nhập thêm hàng</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
