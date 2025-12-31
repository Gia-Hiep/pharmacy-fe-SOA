import React, { useEffect, useMemo, useState } from "react";
import { inventoryApi } from "../../api/inventoryApi";
import { useNavigate } from "react-router-dom";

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

  const styles = useMemo(
    () => ({
      page: {
        maxWidth: 1100,
        margin: "28px auto",
        padding: "0 18px",
        fontFamily:
          "system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif",
        color: "#0F172A",
      },

      top: {
        display: "flex",
        alignItems: "flex-start",
        justifyContent: "space-between",
        gap: 16,
        marginBottom: 14,
      },

      breadcrumbs: {
        display: "flex",
        alignItems: "center",
        gap: 10,
        color: "#64748B",
        fontWeight: 700,
        fontSize: 14,
      },
      crumbSep: { color: "#CBD5E1", fontWeight: 900 },
      homeIcon: { width: 16, height: 16, color: "#64748B" },

      h1: {
        margin: "8px 0 4px",
        fontSize: 40,
        lineHeight: 1.05,
        letterSpacing: "-0.02em",
        fontWeight: 950,
      },
      sub: {
        margin: 0,
        color: "#64748B",
        fontSize: 16,
        fontWeight: 750,
      },

      reloadBtn: {
        height: 40,
        padding: "0 14px",
        borderRadius: 12,
        border: "1px solid #D7E2F2",
        background: "#FFFFFF",
        color: "#0F172A",
        fontWeight: 900,
        cursor: "pointer",
        display: "inline-flex",
        alignItems: "center",
        gap: 10,
        boxShadow: "0 10px 22px rgba(15,23,42,0.04)",
        marginTop: 6,
      },

      card: {
        background: "#FFFFFF",
        border: "1px solid #E6EDF7",
        borderRadius: 14,
        boxShadow: "0 18px 40px rgba(15, 23, 42, 0.06)",
        overflow: "hidden",
      },

      filters: {
        padding: "16px 18px",
        display: "grid",
        gridTemplateColumns: "320px 260px 1fr auto auto",
        alignItems: "end",
        gap: 14,
      },

      label: { fontSize: 13, fontWeight: 900, color: "#0F172A" },
      labelRow: { display: "flex", alignItems: "baseline", gap: 8, marginBottom: 8 },

      inputWrap: {
        height: 42,
        borderRadius: 12,
        border: "1px solid #D7E2F2",
        background: "#FFFFFF",
        display: "flex",
        alignItems: "center",
        gap: 10,
        padding: "0 12px",
      },
      icon: { width: 18, height: 18, color: "#94A3B8", flex: "0 0 auto" },
      input: {
        width: "100%",
        border: "none",
        outline: "none",
        background: "transparent",
        fontSize: 14,
        fontWeight: 850,
        color: "#0F172A",
      },

      checkbox: {
        display: "inline-flex",
        alignItems: "center",
        gap: 10,
        userSelect: "none",
        fontWeight: 900,
        color: "#0F172A",
        paddingBottom: 10,
      },
      checkboxBox: {
        width: 18,
        height: 18,
        accentColor: "#165DEC",
      },

      applyBtn: {
        height: 42,
        padding: "0 18px",
        borderRadius: 12,
        border: "1px solid rgba(22, 93, 236, 0.25)",
        background: "#165DEC",
        color: "#FFFFFF",
        fontWeight: 950,
        cursor: "pointer",
        boxShadow: "0 16px 30px rgba(22, 93, 236, 0.18)",
      },
      resetBtn: {
        height: 42,
        padding: "0 10px",
        borderRadius: 12,
        border: "none",
        background: "transparent",
        color: "#2563EB",
        fontWeight: 900,
        cursor: "pointer",
      },

      err: {
        marginTop: 12,
        marginBottom: 12,
        padding: "10px 12px",
        borderRadius: 12,
        border: "1px solid #FEE2E2",
        background: "#FFF1F2",
        color: "#B91C1C",
        fontWeight: 800,
      },

      tableCard: { marginTop: 16 },
      table: { width: "100%", borderCollapse: "separate", borderSpacing: 0 },
      thead: { background: "#F8FAFC" },
      th: {
        textAlign: "left",
        padding: "14px 14px",
        fontSize: 12,
        letterSpacing: "0.08em",
        textTransform: "uppercase",
        color: "#1D4ED8",
        fontWeight: 950,
        borderBottom: "1px solid #E6EDF7",
      },
      td: {
        padding: "16px 14px",
        borderBottom: "1px solid #EEF2F7",
        verticalAlign: "middle",
        fontSize: 14,
        color: "#0F172A",
        fontWeight: 800,
      },
      tdMuted: { color: "#64748B", fontWeight: 850, fontSize: 13 },

      availCol: {
        background: "#F7FAFF",
      },
      availNum: {
        color: "#1D4ED8",
        fontWeight: 950,
      },

      pill: (tone) => {
        const map = {
          ok: { bg: "#DCFCE7", fg: "#166534", bd: "#BBF7D0" },
          near: { bg: "#FFEDD5", fg: "#9A3412", bd: "#FED7AA" },
          expired: { bg: "#FEE2E2", fg: "#991B1B", bd: "#FECACA" },
        };
        const c = map[tone] || map.ok;
        return {
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "6px 12px",
          borderRadius: 999,
          border: `1px solid ${c.bd}`,
          background: c.bg,
          color: c.fg,
          fontWeight: 950,
          fontSize: 13,
          minWidth: 70,
        };
      },

      eyeBtn: {
        width: 34,
        height: 34,
        borderRadius: 10,
        border: "1px solid #E2E8F0",
        background: "#FFFFFF",
        cursor: "pointer",
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        color: "#1E3A8A",
      },

      footer: {
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 12,
        padding: "14px 14px",
        color: "#334155",
        fontWeight: 850,
      },
      pager: {
        display: "inline-flex",
        alignItems: "center",
        gap: 0,
        border: "1px solid #D7E2F2",
        borderRadius: 10,
        overflow: "hidden",
        background: "#FFFFFF",
      },
      pageBtn: (active) => ({
        width: 40,
        height: 34,
        border: "none",
        background: active ? "#165DEC" : "#FFFFFF",
        color: active ? "#FFFFFF" : "#0F172A",
        fontWeight: 950,
        cursor: "pointer",
        borderRight: "1px solid #E6EDF7",
      }),
    }),
    []
  );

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
    <div style={styles.page}>
      <div style={styles.top}>
        <div>
          <div style={styles.breadcrumbs} aria-label="Breadcrumb">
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
            <span style={styles.crumbSep}>›</span>
            <span style={{ color: "#0F172A" }}>Lô hàng</span>
          </div>

          <h1 style={styles.h1}>Lô Hàng Tồn Kho</h1>
          <p style={styles.sub}>
            Quản lý lô hàng, theo dõi ngày hết hạn và giám sát khả dụng.
          </p>
        </div>

        <button onClick={load} style={styles.reloadBtn} type="button">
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

      <div style={styles.card}>
        <div style={styles.filters}>
          {/* Medicine filter */}
          <div>
            <div style={styles.labelRow}>
              <div style={styles.label}>ID Thuốc / Tên</div>
            </div>
            <div style={styles.inputWrap}>
              <span style={styles.icon} aria-hidden="true">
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
                style={styles.input}
              />
            </div>
          </div>

          {/* Expiry before */}
          <div>
            <div style={styles.labelRow}>
              <div style={styles.label}>Hết hạn trước</div>
            </div>
            <div style={styles.inputWrap}>
              <span style={styles.icon} aria-hidden="true">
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
                style={styles.input}
              />
            </div>
          </div>

          {/* only available */}
          <label style={styles.checkbox}>
            <input
              type="checkbox"
              checked={onlyAvailable}
              onChange={(e) => setOnlyAvailable(e.target.checked)}
              style={styles.checkboxBox}
            />
            Chỉ hiện có sẵn
          </label>

          <button type="button" onClick={load} style={styles.applyBtn}>
            Áp dụng
          </button>

          <button type="button" onClick={resetFilters} style={styles.resetBtn}>
            Đặt lại
          </button>
        </div>
      </div>

      {err && <div style={styles.err}>{err}</div>}

      <div style={{ ...styles.card, ...styles.tableCard }}>
        <table style={styles.table}>
          <thead style={styles.thead}>
            <tr>
              <th style={styles.th}>
                <input type="checkbox" disabled aria-label="Select all (UI only)" />
              </th>
              <th style={styles.th}>ID Lô</th>
              <th style={styles.th}>Thuốc</th>
              <th style={styles.th}>Số lô</th>
              <th style={styles.th}>Ngày hết hạn</th>
              <th style={styles.th}>Tồn kho</th>
              <th style={styles.th}>Đã đặt</th>
              <th style={{ ...styles.th, ...styles.availCol }}>Khả dụng</th>
              <th style={styles.th}>Trạng thái</th>
              <th style={styles.th}>Hành động</th>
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
                  <td style={styles.td}>
                    <input
                      type="checkbox"
                      aria-label={`Select lot ${lotIdText}`}
                      style={{ width: 16, height: 16, accentColor: "#165DEC" }}
                    />
                  </td>

                  <td style={styles.td}>{lotIdText}</td>

                  <td style={styles.td}>
                    <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
                      <div style={{ fontWeight: 950 }}>{medicinePrimary}</div>
                      <div style={styles.tdMuted}>{medicineSecondary}</div>
                    </div>
                  </td>

                  <td style={styles.td}>{x.lotNumber || ""}</td>

                  <td style={styles.td}>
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

                  <td style={styles.td}>{onHand}</td>
                  <td style={styles.td}>{reserved}</td>

                  <td style={{ ...styles.td, ...styles.availCol }}>
                    <span style={styles.availNum}>{avail}</span>
                  </td>

                  <td style={styles.td}>
                    <span style={styles.pill(tone)}>
                      {tone === "expired" ? "Hết hạn" : tone === "near" ? "Sắp hết hạn" : "Ổn"}
                    </span>
                  </td>

                  <td style={styles.td}>
                    <button
                      type="button"
                      onClick={() => nav(`/inventory/lots/${lotKey}`)}
                      style={styles.eyeBtn}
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
                <td colSpan={10} style={{ ...styles.td, padding: "22px 14px" }}>
                  <span style={{ color: "#64748B", fontWeight: 850 }}>Không có dữ liệu</span>
                </td>
              </tr>
            )}
          </tbody>
        </table>

        <div style={styles.footer}>
          <div>
            Hiển thị <b>1</b> đến <b>{Math.min(rows.length || 0, rows.length || 0)}</b> trong{" "}
            <b>{rows.length}</b> kết quả
          </div>

          {/* UI-only pagination block to match the screenshot (no logic changes) */}
          <div style={styles.pager} aria-label="Pagination (UI only)">
            <button type="button" style={styles.pageBtn(false)} aria-label="Previous">
              ‹
            </button>
            <button type="button" style={styles.pageBtn(true)}>
              1
            </button>
            <button type="button" style={styles.pageBtn(false)}>
              2
            </button>
            <button type="button" style={styles.pageBtn(false)}>
              3
            </button>
            <button type="button" style={styles.pageBtn(false)}>
              …
            </button>
            <button
              type="button"
              style={{ ...styles.pageBtn(false), borderRight: "none" }}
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
