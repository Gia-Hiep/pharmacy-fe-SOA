import React, { useEffect, useMemo, useState } from "react";
import { inventoryApi } from "../../api/inventoryApi";
import { useNavigate, useParams } from "react-router-dom";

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

  const styles = useMemo(
    () => ({
      page: {
        maxWidth: 1120,
        margin: "28px auto",
        padding: "0 18px",
        fontFamily:
          "system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif",
        color: "#0F172A",
      },
      crumbs: {
        display: "flex",
        alignItems: "center",
        gap: 10,
        color: "#64748B",
        fontWeight: 800,
        fontSize: 14,
        marginBottom: 10,
      },
      sep: { color: "#CBD5E1", fontWeight: 900 },
      homeIcon: { width: 16, height: 16, color: "#64748B" },

      header: {
        display: "flex",
        alignItems: "flex-start",
        justifyContent: "space-between",
        gap: 16,
        marginBottom: 18,
      },
      titleRow: {
        display: "flex",
        alignItems: "center",
        gap: 12,
        flexWrap: "wrap",
      },
      h1: {
        margin: 0,
        fontSize: 42,
        lineHeight: 1.05,
        letterSpacing: "-0.02em",
        fontWeight: 950,
      },
      badge: {
        display: "inline-flex",
        alignItems: "center",
        gap: 8,
        padding: "6px 12px",
        borderRadius: 999,
        border: "1px solid #BBF7D0",
        background: "#DCFCE7",
        color: "#166534",
        fontWeight: 950,
        fontSize: 13,
      },
      sub: {
        margin: "6px 0 0",
        color: "#64748B",
        fontSize: 15,
        fontWeight: 750,
      },

      actions: { display: "flex", gap: 12, alignItems: "center" },
      btn: {
        height: 42,
        padding: "0 16px",
        borderRadius: 12,
        border: "1px solid #D7E2F2",
        background: "#FFFFFF",
        color: "#0F172A",
        fontWeight: 950,
        cursor: "pointer",
        display: "inline-flex",
        alignItems: "center",
        gap: 10,
        boxShadow: "0 10px 22px rgba(15,23,42,0.04)",
      },
      primaryBtn: {
        height: 42,
        padding: "0 18px",
        borderRadius: 12,
        border: "1px solid rgba(22, 93, 236, 0.25)",
        background: "#165DEC",
        color: "#FFFFFF",
        fontWeight: 950,
        cursor: "pointer",
        display: "inline-flex",
        alignItems: "center",
        gap: 10,
        boxShadow: "0 16px 30px rgba(22, 93, 236, 0.18)",
      },

      grid: {
        display: "grid",
        gridTemplateColumns: "1.1fr 0.55fr",
        gap: 18,
        alignItems: "start",
      },

      card: {
        background: "#FFFFFF",
        border: "1px solid #E6EDF7",
        borderRadius: 14,
        boxShadow: "0 18px 40px rgba(15, 23, 42, 0.06)",
        overflow: "hidden",
      },
      cardHead: {
        padding: "16px 18px",
        borderBottom: "1px solid #EEF2F7",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 12,
      },
      cardTitle: {
        display: "inline-flex",
        alignItems: "center",
        gap: 10,
        fontWeight: 950,
        fontSize: 18,
        color: "#0F172A",
      },
      cardMeta: {
        fontWeight: 900,
        color: "#94A3B8",
        fontSize: 12,
        letterSpacing: "0.06em",
      },
      cardBody: { padding: "16px 18px" },

      infoGrid: {
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: 18,
      },
      fieldLabel: {
        fontSize: 12,
        letterSpacing: "0.08em",
        textTransform: "uppercase",
        color: "#64748B",
        fontWeight: 950,
        marginBottom: 6,
      },
      fieldValue: { fontSize: 16, fontWeight: 950, color: "#0F172A" },
      fieldSub: { marginTop: 2, color: "#64748B", fontWeight: 800 },

      mono: { fontFamily: "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace" },

      hr: { height: 1, background: "#EEF2F7", border: "none", margin: "16px 0" },

      stockCardTop: { padding: "16px 18px" },
      stockTitle: {
        display: "flex",
        alignItems: "center",
        gap: 10,
        fontWeight: 950,
        fontSize: 18,
      },

      ringWrap: {
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "10px 0 12px",
      },
      ring: (pct) => ({
        width: 170,
        height: 170,
        borderRadius: "50%",
        background: `conic-gradient(#165DEC ${pct}%, #EAF0FF 0)`,
        display: "grid",
        placeItems: "center",
      }),
      ringInner: {
        width: 132,
        height: 132,
        borderRadius: "50%",
        background: "#FFFFFF",
        border: "1px solid #E6EDF7",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        boxShadow: "0 12px 30px rgba(15,23,42,0.06)",
      },
      ringNum: { fontSize: 44, fontWeight: 950, lineHeight: 1, marginBottom: 6 },
      ringCap: {
        fontSize: 12,
        letterSpacing: "0.1em",
        textTransform: "uppercase",
        color: "#94A3B8",
        fontWeight: 950,
      },

      stockLines: { padding: "0 18px 16px" },
      line: (tone) => {
        const map = {
          blue: { dot: "#165DEC", bg: "#F5F9FF", bd: "#DCE8FF", fg: "#1D4ED8" },
          amber: { dot: "#F59E0B", bg: "#FFFBEB", bd: "#FDE68A", fg: "#B45309" },
        };
        const c = map[tone];
        return {
          border: `1px solid ${c.bd}`,
          background: c.bg,
          borderRadius: 12,
          padding: "12px 12px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 12,
          marginBottom: 12,
        };
      },
      lineLeft: { display: "flex", alignItems: "center", gap: 10, fontWeight: 900 },
      dot: (c) => ({
        width: 8,
        height: 8,
        borderRadius: 999,
        background: c,
      }),
      lineRight: (c) => ({ fontWeight: 950, color: c, fontSize: 18 }),

      totalRow: {
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 12,
        padding: "2px 18px 14px",
        color: "#475569",
        fontWeight: 900,
      },
      totalNum: { color: "#0F172A", fontWeight: 950, fontSize: 22 },

      stockFooter: {
        borderTop: "1px solid #EEF2F7",
        padding: "14px 18px",
      },
      ghostBtn: {
        width: "100%",
        height: 42,
        borderRadius: 12,
        border: "1px solid #D7E2F2",
        background: "#FFFFFF",
        color: "#0F172A",
        fontWeight: 950,
        cursor: "pointer",
      },

      smallCardHead: {
        padding: "14px 18px",
        borderBottom: "1px solid #EEF2F7",
        fontWeight: 950,
        fontSize: 12,
        letterSpacing: "0.12em",
        textTransform: "uppercase",
        color: "#0F172A",
      },
      activity: { padding: "12px 18px" },
      activityItem: {
        display: "flex",
        gap: 12,
        padding: "12px 0",
        borderBottom: "1px solid #F1F5F9",
      },
      activityDot: (bg) => ({
        width: 8,
        height: 8,
        borderRadius: 999,
        background: bg,
        marginTop: 6,
        flex: "0 0 auto",
      }),
      activityTitle: { fontWeight: 950, color: "#0F172A" },
      activitySub: { marginTop: 2, color: "#64748B", fontWeight: 800, fontSize: 13 },

      errBox: {
        marginTop: 12,
        marginBottom: 12,
        padding: "10px 12px",
        borderRadius: 12,
        border: "1px solid #FEE2E2",
        background: "#FFF1F2",
        color: "#B91C1C",
        fontWeight: 800,
      },

      // responsive
      wrap: {
        "@media (maxWidth: 980px)": {},
      },
    }),
    []
  );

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
    <div style={styles.page}>
      <div style={styles.crumbs} aria-label="Breadcrumb">
        <span style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
          <span style={styles.homeIcon} aria-hidden="true">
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
        <span style={styles.sep}>/</span>
        <span>Lô</span>
        <span style={styles.sep}>/</span>
        <span style={{ color: "#0F172A" }}>Lô {lotNumber}</span>
      </div>

      <div style={styles.header}>
        <div>
          <div style={styles.titleRow}>
            <h1 style={styles.h1}>Chi tiết lô hàng</h1>
            <span style={styles.badge}>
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

          <p style={styles.sub}>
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

        <div style={styles.actions}>
          <button type="button" onClick={() => nav(-1)} style={styles.btn}>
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
            style={styles.primaryBtn}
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

      {err && <div style={styles.errBox}>{err}</div>}
      {!row && !err && <div style={{ color: "#64748B", fontWeight: 800 }}>Đang tải...</div>}

      {row && (
        <div style={styles.grid}>
          {/* LEFT */}
          <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            {/* Identification */}
            <div style={styles.card}>
              <div style={styles.cardHead}>
                <div style={styles.cardTitle}>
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
                <div style={styles.cardMeta}>CHỈ ĐỌC</div>
              </div>

              <div style={styles.cardBody}>
                <div style={styles.infoGrid}>
                  <div>
                    <div style={styles.fieldLabel}>Tên thuốc</div>
                    <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
                      <div
                        aria-hidden="true"
                        style={{
                          width: 44,
                          height: 44,
                          borderRadius: 12,
                          background: "#EEF2FF",
                          border: "1px solid #E6EDF7",
                          display: "grid",
                          placeItems: "center",
                          color: "#1D4ED8",
                        }}
                      >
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
                        <div style={styles.fieldValue}>{medicineName}</div>
                        <div style={styles.fieldSub}>{medicineSub || " "}</div>
                      </div>
                    </div>
                  </div>

                  <div>
                    <div style={styles.fieldLabel}>Nhà sản xuất</div>
                    <div style={styles.fieldValue}>{manufacturer || "-"}</div>
                    <div style={styles.fieldSub}>
                      {manufacturerRef ? `Ref: ${manufacturerRef}` : " "}
                    </div>
                  </div>
                </div>

                <hr style={styles.hr} />

                <div style={styles.infoGrid}>
                  <div>
                    <div style={styles.fieldLabel}>Số lô</div>
                    <div style={{ ...styles.fieldValue, ...styles.mono }}>{lotNumber}</div>
                  </div>
                  <div>
                    <div style={styles.fieldLabel}>ID Lô nội bộ</div>
                    <div style={{ ...styles.fieldValue, ...styles.mono }}>
                      {row.internalLotId || row.internalId || `LOT-${lotKey}`}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Dates & Costs */}
            <div style={styles.card}>
              <div style={styles.cardHead}>
                <div style={styles.cardTitle}>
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

              <div style={styles.cardBody}>
                <div style={styles.infoGrid}>
                  <div>
                    <div style={styles.fieldLabel}>Ngày hết hạn</div>
                    <div style={styles.fieldValue}>{formatDate(row.expiryDate) || "-"}</div>
                    <div style={{ marginTop: 6, fontWeight: 950, color: "#059669" }}>
                      {typeof expDays === "number" ? `còn ${expDays} ngày` : " "}
                    </div>
                  </div>

                  <div>
                    <div style={styles.fieldLabel}>Ngày sản xuất</div>
                    <div style={styles.fieldValue}>
                      {formatDate(row.manufacturingDate) || "-"}
                    </div>
                  </div>
                </div>

                <hr style={styles.hr} />

                <div style={styles.infoGrid}>
                  <div>
                    <div style={styles.fieldLabel}>Giá nhập (mỗi đơn vị)</div>
                    <div style={styles.fieldValue}>
                      {importPrice === "" ? "-" : formatMoney(importPrice)}
                    </div>
                  </div>

                  <div>
                    <div style={styles.fieldLabel}>Tổng giá trị lô</div>
                    <div style={styles.fieldValue}>
                      {totalValue ? formatMoney(totalValue) : "-"}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT */}
          <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            {/* Stock Levels */}
            <div style={styles.card}>
              <div style={styles.stockCardTop}>
                <div style={styles.stockTitle}>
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

              <div style={styles.ringWrap}>
                <div style={styles.ring(pct)}>
                  <div style={styles.ringInner}>
                    <div style={styles.ringNum}>{available}</div>
                    <div style={styles.ringCap}>KHẢ DỤNG</div>
                  </div>
                </div>
              </div>

              <div style={styles.stockLines}>
                <div style={styles.line("blue")}>
                  <div style={styles.lineLeft}>
                    <span style={styles.dot("#165DEC")} aria-hidden="true" />
                    Có thể bán
                  </div>
                  <div style={styles.lineRight("#1D4ED8")}>{available}</div>
                </div>

                <div style={styles.line("amber")}>
                  <div style={styles.lineLeft}>
                    <span style={styles.dot("#F59E0B")} aria-hidden="true" />
                    Đã đặt trước
                  </div>
                  <div style={styles.lineRight("#B45309")}>{reserved}</div>
                </div>
              </div>

              <div style={styles.totalRow}>
                <div>Tổng tồn kho</div>
                <div style={styles.totalNum}>{onHand}</div>
              </div>

              <div style={styles.stockFooter}>
                {/* UI-only button */}
                <button type="button" style={styles.ghostBtn}>
                  Xem lịch sử tồn kho
                </button>
              </div>
            </div>

            {/* Recent activity (UI-only to match design) */}
            <div style={styles.card}>
              <div style={styles.smallCardHead}>Hoạt động gần đây</div>
              <div style={styles.activity}>
                <div style={styles.activityItem}>
                  <span style={styles.activityDot("#EF4444")} aria-hidden="true" />
                  <div>
                    <div style={styles.activityTitle}>Đã bán 12 đơn vị</div>
                    <div style={styles.activitySub}>Hôm nay • Đơn hàng #9921</div>
                  </div>
                </div>
                <div style={styles.activityItem}>
                  <span style={styles.activityDot("#F59E0B")} aria-hidden="true" />
                  <div>
                    <div style={styles.activityTitle}>Đã đặt trước {reserved} đơn vị</div>
                    <div style={styles.activitySub}>Hôm qua • Chuyển nội bộ</div>
                  </div>
                </div>
                <div style={{ ...styles.activityItem, borderBottom: "none" }}>
                  <span style={styles.activityDot("#10B981")} aria-hidden="true" />
                  <div>
                    <div style={styles.activityTitle}>Đã nhận {onHand} đơn vị</div>
                    <div style={styles.activitySub}>Nhập thêm hàng</div>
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
