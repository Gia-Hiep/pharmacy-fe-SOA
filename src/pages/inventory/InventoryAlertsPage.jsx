import React, { useEffect, useMemo, useState } from "react";
import { inventoryApi } from "../../api/inventoryApi";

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

  const styles = useMemo(
    () => ({
      page: {
        maxWidth: 1220,
        margin: "28px auto",
        padding: "0 18px 26px",
        fontFamily:
          "system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif",
        color: "#0F172A",
      },

      topBar: {
        display: "flex",
        alignItems: "flex-start",
        justifyContent: "space-between",
        gap: 16,
        marginBottom: 16,
      },
      leftTitle: { minWidth: 320 },
      breadcrumb: {
        fontSize: 13,
        color: "#64748B",
        fontWeight: 800,
        marginBottom: 6,
      },
      h1: {
        margin: 0,
        fontSize: 28,
        lineHeight: 1.2,
        letterSpacing: "-0.01em",
        fontWeight: 950,
      },

      rightControls: {
        display: "flex",
        alignItems: "center",
        justifyContent: "flex-end",
        gap: 12,
        flexWrap: "wrap",
      },
      dateWrap: { display: "grid", gap: 8, minWidth: 270 },
      label: {
        fontSize: 13,
        color: "#0F172A",
        fontWeight: 900,
      },
      dateInput: {
        height: 42,
        padding: "0 12px",
        borderRadius: 12,
        border: "1px solid #E6EDF7",
        background: "#FFFFFF",
        outline: "none",
        fontWeight: 850,
        color: "#0F172A",
        boxShadow: "0 10px 24px rgba(15, 23, 42, 0.06)",
      },
      reloadBtn: {
        height: 42,
        padding: "0 16px",
        borderRadius: 12,
        border: "1px solid rgba(22, 93, 236, 0.25)",
        background: "#165DEC",
        color: "#fff",
        fontWeight: 950,
        cursor: "pointer",
        display: "inline-flex",
        alignItems: "center",
        gap: 10,
        boxShadow: "0 14px 28px rgba(22, 93, 236, 0.18)",
        whiteSpace: "nowrap",
      },

      errBox: {
        margin: "6px 0 14px",
        padding: "10px 12px",
        borderRadius: 12,
        border: "1px solid #FEE2E2",
        background: "#FFF1F2",
        color: "#B91C1C",
        fontWeight: 850,
      },

      statsRow: {
        display: "flex",
        gap: 16,
        flexWrap: "wrap",
        marginBottom: 16,
      },
      statCard: {
        background: "#FFFFFF",
        border: "1px solid #E6EDF7",
        borderRadius: 14,
        boxShadow: "0 18px 40px rgba(15, 23, 42, 0.06)",
        padding: 18,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 14,
        minWidth: 260,
        flex: "0 0 auto",
      },
      statText: { display: "grid", gap: 6 },
      statLabel: { color: "#334155", fontSize: 14, fontWeight: 850 },
      statValue: { fontSize: 30, fontWeight: 950, letterSpacing: "-0.02em" },
      statIconWrap: (tone) => {
        const map = {
          warn: { bg: "#FEF3C7", fg: "#D97706" },
          red: { bg: "#FEE2E2", fg: "#DC2626" },
        };
        const c = map[tone] || map.warn;
        return {
          width: 42,
          height: 42,
          borderRadius: 999,
          display: "grid",
          placeItems: "center",
          background: c.bg,
          color: c.fg,
          border: "1px solid rgba(15,23,42,0.06)",
        };
      },

      grid: {
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: 18,
      },
      card: {
        background: "#FFFFFF",
        border: "1px solid #E6EDF7",
        borderRadius: 14,
        boxShadow: "0 18px 40px rgba(15, 23, 42, 0.06)",
        overflow: "hidden",
      },
      cardHeader: {
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 12,
        padding: "16px 18px",
        borderBottom: "1px solid #EEF2F7",
      },
      cardHeaderLeft: { display: "flex", alignItems: "center", gap: 12 },
      cardIconBox: (tone) => {
        const map = {
          low: { bg: "#FFF7ED", fg: "#F59E0B" },
          exp: { bg: "#FEE2E2", fg: "#EF4444" },
        };
        const c = map[tone] || map.low;
        return {
          width: 40,
          height: 40,
          borderRadius: 12,
          display: "grid",
          placeItems: "center",
          background: c.bg,
          color: c.fg,
          border: "1px solid rgba(15,23,42,0.06)",
        };
      },
      cardTitle: { margin: 0, fontSize: 18, fontWeight: 950 },
      viewAll: {
        color: "#165DEC",
        textDecoration: "none",
        fontWeight: 950,
        fontSize: 14,
      },

      table: { width: "100%", borderCollapse: "separate", borderSpacing: 0 },
      thead: { background: "#FBFCFE" },
      th: {
        padding: "12px 18px",
        borderBottom: "1px solid #E6EDF7",
        color: "#64748B",
        fontSize: 12,
        letterSpacing: "0.08em",
        textTransform: "uppercase",
        fontWeight: 950,
        textAlign: "left",
      },
      td: {
        padding: "16px 18px",
        borderBottom: "1px solid #EEF2F7",
        fontWeight: 850,
        color: "#0F172A",
        verticalAlign: "middle",
      },
      muted: { color: "#64748B", fontWeight: 850, fontSize: 12 },
      linkLike: {
        color: "#165DEC",
        fontWeight: 950,
        fontSize: 12,
        textDecoration: "none",
      },

      pill: (tone) => {
        const map = {
          danger: { bg: "#FEE2E2", fg: "#DC2626", bd: "#FCA5A5" },
          warn: { bg: "#FEF3C7", fg: "#D97706", bd: "#FCD34D" },
          gray: { bg: "#EEF2F7", fg: "#334155", bd: "#E2E8F0" },
        };
        const c = map[tone] || map.gray;
        return {
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "5px 10px",
          borderRadius: 999,
          background: c.bg,
          color: c.fg,
          border: `1px solid ${c.bd}`,
          fontWeight: 950,
          fontSize: 12,
          whiteSpace: "nowrap",
        };
      },

      actionBtn: {
        height: 32,
        padding: "0 12px",
        borderRadius: 10,
        border: "1px solid #C7D2FE",
        background: "#FFFFFF",
        color: "#165DEC",
        fontWeight: 950,
        cursor: "pointer",
      },

      footnote: {
        marginTop: 16,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 10,
        color: "#64748B",
        fontWeight: 850,
        fontSize: 13,
      },
    }), []
  );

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
    <div style={styles.page}>
      {/* Header */}
      <div style={styles.topBar}>
        <div style={styles.leftTitle}>
          <div style={styles.breadcrumb}>Kho hàng &nbsp;›&nbsp; Cảnh báo</div>
          <h1 style={styles.h1}>Cảnh báo kho hàng</h1>
        </div>

        <div style={styles.rightControls}>
          <div style={styles.dateWrap}>
            <div style={styles.label}>Hết hạn trước</div>
            <input
              type="date"
              value={before}
              onChange={(e) => setBefore(e.target.value)}
              style={styles.dateInput}
            />
          </div>

          <button onClick={load} style={styles.reloadBtn} type="button">
            <span aria-hidden="true" style={{ display: "inline-flex" }}>
              <IconReload />
            </span>
            Tải lại
          </button>
        </div>
      </div>

      {err && <div style={styles.errBox}>{err}</div>}

      {/* Stat cards */}
      <div style={styles.statsRow}>
        <div style={styles.statCard}>
          <div style={styles.statText}>
            <div style={styles.statLabel}>Mặt hàng sắp hết</div>
            <div style={styles.statValue}>{lowCount}</div>
          </div>
          <div style={styles.statIconWrap("warn")} aria-hidden="true">
            <IconTriangle />
          </div>
        </div>

        <div style={styles.statCard}>
          <div style={styles.statText}>
            <div style={styles.statLabel}>Mặt hàng sắp hết hạn</div>
            <div style={styles.statValue}>{expCount}</div>
          </div>
          <div style={styles.statIconWrap("red")} aria-hidden="true">
            <IconCalendar />
          </div>
        </div>
      </div>

      {/* Two cards grid */}
      <div style={styles.grid}>
        {/* Low Stock Alerts */}
        <section style={styles.card} aria-label="Low Stock Alerts">
          <div style={styles.cardHeader}>
            <div style={styles.cardHeaderLeft}>
              <div style={styles.cardIconBox("low")} aria-hidden="true">
                <IconClipboard />
              </div>
              <h2 style={styles.cardTitle}>Cảnh báo sắp hết hàng</h2>
            </div>

            {/* purely visual link like mock */}
            <a href="#" onClick={(e) => e.preventDefault()} style={styles.viewAll}>
              Xem tất cả
            </a>
          </div>

          <table style={styles.table}>
            <thead style={styles.thead}>
              <tr>
                <th style={styles.th}>Thông tin thuốc</th>
                <th style={styles.th}>Khả dụng</th>
                <th style={styles.th}>Ngưỡng</th>
                <th style={styles.th}>Hành động</th>
              </tr>
            </thead>
            <tbody>
              {low.map((x, idx) => (
                <tr key={idx}>
                  <td style={styles.td}>
                    <div style={{ display: "grid", gap: 6 }}>
                      <div style={{ fontWeight: 950 }}>{x.medicineName || x.medicineId}</div>
                      <div style={styles.muted}>
                        ID:&nbsp;
                        <a
                          href="#"
                          onClick={(e) => e.preventDefault()}
                          style={styles.linkLike}
                        >
                          #{x.medicineId}
                        </a>
                      </div>
                    </div>
                  </td>

                  <td style={styles.td}>
                    <span style={styles.pill(lowPillTone(x.available, x.threshold))}>
                      {x.available} đơn vị
                    </span>
                  </td>

                  <td style={{ ...styles.td, color: "#165DEC" }}>{x.threshold}</td>

                  <td style={styles.td}>
                    <button type="button" style={styles.actionBtn}>
                      Đặt lại
                    </button>
                  </td>
                </tr>
              ))}

              {low.length === 0 && (
                <tr>
                  <td colSpan={4} style={{ ...styles.td, color: "#64748B" }}>
                    Không có dữ liệu
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </section>

        {/* Expiry Watchlist */}
        <section style={styles.card} aria-label="Expiry Watchlist">
          <div style={styles.cardHeader}>
            <div style={styles.cardHeaderLeft}>
              <div style={styles.cardIconBox("exp")} aria-hidden="true">
                <IconCalendar />
              </div>
              <h2 style={styles.cardTitle}>Danh sách theo dõi hết hạn</h2>
            </div>

            <a href="#" onClick={(e) => e.preventDefault()} style={styles.viewAll}>
              Xem tất cả
            </a>
          </div>

          <table style={styles.table}>
            <thead style={styles.thead}>
              <tr>
                <th style={styles.th}>Thông tin lô</th>
                <th style={styles.th}>Ngày hết hạn</th>
                <th style={styles.th}>SL tồn kho</th>
                <th style={styles.th}>Trạng thái</th>
              </tr>
            </thead>

            <tbody>
              {exp.map((x, idx) => {
                const st = expiryStatus(x.expiryDate);
                return (
                  <tr key={idx}>
                    <td style={styles.td}>
                      <div style={{ display: "grid", gap: 6 }}>
                        <div style={{ fontWeight: 950 }}>
                          {x.medicineName || x.medicineId}
                        </div>
                        <div style={styles.muted}>
                          Lot:&nbsp;
                          <a
                            href="#"
                            onClick={(e) => e.preventDefault()}
                            style={styles.linkLike}
                          >
                            #{x.lotId}
                          </a>
                        </div>
                      </div>
                    </td>

                    <td style={styles.td}>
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

                    <td style={{ ...styles.td, color: "#165DEC" }}>{x.qtyOnHand}</td>

                    <td style={styles.td}>
                      <span style={styles.pill(st.tone)}>{st.label}</span>
                    </td>
                  </tr>
                );
              })}

              {exp.length === 0 && (
                <tr>
                  <td colSpan={4} style={{ ...styles.td, color: "#64748B" }}>
                    Không có dữ liệu
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </section>
      </div>

      {/* Footer note like mock */}
      <div style={styles.footnote}>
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

      {/* simple responsive fallback */}
      <style>{`
        @media (max-width: 980px) {
          .inv-alerts-grid { grid-template-columns: 1fr; }
        }
      `}</style>
      {/* (CSS above is optional; inline styles already cover most cases) */}
      <div style={{ display: "none" }} className="inv-alerts-grid" />
    </div>
  );
}
