import React, { useEffect, useMemo, useState } from "react";
import { inventoryApi } from "../../api/inventoryApi";
import InventoryFilters from "../../components/inventory/InventoryFilters";

export default function InventorySummaryPage() {
  const [rows, setRows] = useState([]);
  const [err, setErr] = useState("");

  const [medicineId, setMedicineId] = useState("");

  const load = async () => {
    setErr("");
    try {
      const data = await inventoryApi.summary({
        medicineId: medicineId ? Number(medicineId) : undefined,
      });
      setRows(Array.isArray(data) ? data : []);
    } catch (e) {
      setErr(e?.response?.data?.message || e?.message || "Tải thông tin tổng quan thất bại");
    }
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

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

      header: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "flex-start",
        gap: 16,
        marginBottom: 14,
      },
      titleWrap: { minWidth: 260 },
      h1: {
        margin: 0,
        fontSize: 34,
        lineHeight: 1.15,
        letterSpacing: "-0.02em",
        fontWeight: 950,
      },
      sub: {
        margin: "6px 0 0",
        color: "#64748B",
        fontSize: 14,
        fontWeight: 800,
      },
      reloadBtn: {
        height: 40,
        padding: "0 16px",
        borderRadius: 12,
        border: "1px solid rgba(22, 93, 236, 0.25)",
        background: "#165DEC",
        color: "#FFFFFF",
        fontWeight: 950,
        cursor: "pointer",
        display: "inline-flex",
        alignItems: "center",
        gap: 10,
        boxShadow: "0 14px 28px rgba(22, 93, 236, 0.18)",
        whiteSpace: "nowrap",
      },

      filterCard: {
        background: "#FFFFFF",
        border: "1px solid #E6EDF7",
        borderRadius: 14,
        boxShadow: "0 18px 40px rgba(15, 23, 42, 0.06)",
        padding: 18,
        marginBottom: 18,
      },

      errBox: {
        marginBottom: 12,
        padding: "10px 12px",
        borderRadius: 12,
        border: "1px solid #FEE2E2",
        background: "#FFF1F2",
        color: "#B91C1C",
        fontWeight: 800,
      },

      tableCard: {
        background: "#FFFFFF",
        border: "1px solid #E6EDF7",
        borderRadius: 14,
        boxShadow: "0 18px 40px rgba(15, 23, 42, 0.06)",
        overflow: "hidden",
      },
      table: { width: "100%", borderCollapse: "separate", borderSpacing: 0 },
      thead: { background: "#FBFCFE" },
      th: {
        padding: "14px 18px",
        borderBottom: "1px solid #E6EDF7",
        color: "#64748B",
        fontSize: 12,
        letterSpacing: "0.08em",
        textTransform: "uppercase",
        fontWeight: 950,
      },
      td: {
        padding: "16px 18px",
        borderBottom: "1px solid #EEF2F7",
        fontWeight: 850,
        color: "#0F172A",
        verticalAlign: "middle",
      },
      row: {
        background: "#FFFFFF",
      },
      cellId: { display: "flex", alignItems: "center", gap: 12 },
      iconBox: {
        width: 34,
        height: 34,
        borderRadius: 10,
        background: "#EEF6FF",
        border: "1px solid #E6EDF7",
        display: "grid",
        placeItems: "center",
        color: "#165DEC",
        flex: "0 0 auto",
      },
      pill: (tone) => {
        const map = {
          blue: { bg: "#EAF0FF", fg: "#165DEC" },
          amber: { bg: "#FFEDD5", fg: "#C2410C" },
        };
        const c = map[tone] || map.blue;
        return {
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "6px 12px",
          borderRadius: 999,
          background: c.bg,
          color: c.fg,
          fontWeight: 950,
          minWidth: 54,
        };
      },

      footer: {
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "12px 18px",
        color: "#64748B",
        fontWeight: 800,
      },
      pager: { display: "flex", alignItems: "center", gap: 14 },
      pagerBtn: {
        border: "none",
        background: "transparent",
        color: "#94A3B8",
        cursor: "pointer",
        padding: 6,
        borderRadius: 10,
      },
    }),
    []
  );

  const getAvailableTone = (x) => {
    const a = Number(x?.available ?? 0);
    const oh = Number(x?.onHand ?? 0);
    if (Number.isNaN(a) || Number.isNaN(oh)) return "blue";
    // amber for low stock (matches screenshot where 40 is highlighted)
    if (oh > 0 && a / oh <= 0.25) return "amber";
    if (a <= 50) return "amber";
    return "blue";
  };

  const iconType = (idx) => {
    // simple deterministic variations like the mock
    const t = idx % 6;
    return t;
  };

  const Icon = ({ type }) => {
    switch (type) {
      case 1:
        return (
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none">
            <path
              d="M7 17 17 7"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            <path
              d="M8.5 7.5h4v4h-4v-4Z"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            <path
              d="M11.5 12.5h4v4h-4v-4Z"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
          </svg>
        );
      case 2:
        return (
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none">
            <path
              d="M8 5h8v5H8V5Z"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            <path
              d="M6 10h12v9a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2v-9Z"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            <path
              d="M10 14h4"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
          </svg>
        );
      case 3:
        return (
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none">
            <path
              d="M7 6h10v4H7V6Z"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            <path
              d="M8 10v10M16 10v10"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            <path
              d="M6 20h12"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
          </svg>
        );
      case 4:
        return (
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none">
            <path
              d="M9 3h6v4H9V3Z"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            <path
              d="M7 7h10v14H7V7Z"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            <path
              d="M10 12h4"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
          </svg>
        );
      default:
        return (
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none">
            <path
              d="M8 6h8v4H8V6Z"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            <path
              d="M8 14h8"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            <path
              d="M6 10h12v10a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V10Z"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
          </svg>
        );
    }
  };

  return (
    <div style={styles.page}>
      {/* Header */}
      <div style={styles.header}>
        <div style={styles.titleWrap}>
          <h1 style={styles.h1}>Tổng quan tồn kho</h1>
          <p style={styles.sub}>Tổng quan thời gian thực về khả năng sẵn có của thuốc</p>
        </div>

        <button onClick={load} style={styles.reloadBtn} type="button">
          <span aria-hidden="true" style={{ display: "inline-flex" }}>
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
          </span>
          Tải lại
        </button>
      </div>

      {/* Filters (keep same component + props; just wrap in card like UI) */}
      <div style={styles.filterCard}>
        <InventoryFilters
          medicineId={medicineId}
          setMedicineId={setMedicineId}
          expBefore=""
          setExpBefore={() => {}}
          onlyAvailable={false}
          setOnlyAvailable={() => {}}
          onApply={load}
          showExpBefore={false}
          showOnlyAvailable={false}
        />
      </div>

      {err && <div style={styles.errBox}>{err}</div>}

      {/* Table */}
      <div style={styles.tableCard}>
        <table style={styles.table}>
          <thead style={styles.thead}>
            <tr style={{ textAlign: "left" }}>
              <th style={styles.th}>ID Thuốc</th>
              <th style={styles.th}>Tồn kho</th>
              <th style={styles.th}>Đã đặt</th>
              <th style={{ ...styles.th, color: "#165DEC" }}>Khả dụng</th>
            </tr>
          </thead>

          <tbody>
            {rows.map((x, idx) => (
              <tr key={x.medicineId} style={styles.row}>
                <td style={styles.td}>
                  <div style={styles.cellId}>
                    <div style={styles.iconBox} aria-hidden="true">
                      <Icon type={iconType(idx)} />
                    </div>
                    <span style={{ fontWeight: 950 }}>{x.medicineId}</span>
                  </div>
                </td>

                <td style={{ ...styles.td, color: "#1F2A44" }}>{x.onHand}</td>
                <td style={{ ...styles.td, color: "#1F2A44" }}>{x.reserved}</td>

                <td style={styles.td}>
                  <span style={styles.pill(getAvailableTone(x))}>{x.available}</span>
                </td>
              </tr>
            ))}

            {rows.length === 0 && (
              <tr>
                <td colSpan={4} style={{ ...styles.td, color: "#64748B" }}>
                  Không có dữ liệu
                </td>
              </tr>
            )}
          </tbody>
        </table>

        {/* Footer (UI-only pager like the mock) */}
        <div style={styles.footer}>
          <div>
            Hiển thị <b style={{ color: "#0F172A" }}>1</b> đến{" "}
            <b style={{ color: "#0F172A" }}>{Math.min(rows.length || 0, 6) || 0}</b>{" "}
            trong <b style={{ color: "#0F172A" }}>{rows.length}</b> kết quả
          </div>

          <div style={styles.pager} aria-hidden="true">
            <button type="button" style={styles.pagerBtn}>
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none">
                <path
                  d="M15 18 9 12l6-6"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
            <button type="button" style={styles.pagerBtn}>
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none">
                <path
                  d="M9 6l6 6-6 6"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
