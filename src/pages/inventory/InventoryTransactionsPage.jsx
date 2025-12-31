import React, { useEffect, useMemo, useState } from "react";
import { inventoryApi } from "../../api/inventoryApi";

export default function InventoryTransactionsPage() {
  const [err, setErr] = useState("");
  const [rows, setRows] = useState([]);

  const [filters, setFilters] = useState({
    refType: "",
    refId: "",
    medicineId: "",
    type: "",
    dateFrom: "",
    dateTo: "",
  });

  const load = async () => {
    setErr("");
    try {
      const data = await inventoryApi.searchTransactions({
        refType: filters.refType || undefined,
        refId: filters.refId || undefined,
        medicineId: filters.medicineId ? Number(filters.medicineId) : undefined,
        type: filters.type || undefined,
        dateFrom: filters.dateFrom || undefined,
        dateTo: filters.dateTo || undefined,
      });
      setRows(Array.isArray(data) ? data : []);
    } catch (e) {
      setErr(
        e?.response?.data?.message || e?.message || "Tải giao dịch thất bại"
      );
    }
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const styles = useMemo(
    () => ({
      page: {
        maxWidth: 1180,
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
        marginBottom: 14,
      },
      h1: {
        margin: 0,
        fontSize: 34,
        lineHeight: 1.15,
        letterSpacing: "-0.02em",
        fontWeight: 950,
      },
      reloadBtn: {
        height: 38,
        padding: "0 14px",
        borderRadius: 12,
        border: "1px solid #E6EDF7",
        background: "#FFFFFF",
        color: "#0F172A",
        fontWeight: 900,
        cursor: "pointer",
        display: "inline-flex",
        alignItems: "center",
        gap: 10,
        boxShadow: "0 10px 24px rgba(15, 23, 42, 0.06)",
        whiteSpace: "nowrap",
      },

      errBox: {
        margin: "8px 0 12px",
        padding: "10px 12px",
        borderRadius: 12,
        border: "1px solid #FEE2E2",
        background: "#FFF1F2",
        color: "#B91C1C",
        fontWeight: 850,
      },

      filterCard: {
        background: "#FFFFFF",
        border: "1px solid #E6EDF7",
        borderRadius: 14,
        boxShadow: "0 18px 40px rgba(15, 23, 42, 0.06)",
        padding: 16,
        marginBottom: 18,
      },
      filterHeader: {
        display: "flex",
        alignItems: "center",
        gap: 10,
        fontWeight: 950,
        marginBottom: 12,
      },
      filterGrid: {
        display: "grid",
        gridTemplateColumns: "repeat(6, minmax(0, 1fr))",
        gap: 12,
        alignItems: "end",
      },
      field: { display: "grid", gap: 8 },
      label: {
        fontSize: 12,
        letterSpacing: "0.08em",
        textTransform: "uppercase",
        color: "#64748B",
        fontWeight: 950,
      },
      input: {
        height: 42,
        padding: "0 12px",
        borderRadius: 12,
        border: "1px solid #E6EDF7",
        outline: "none",
        background: "#FFFFFF",
        color: "#0F172A",
        fontWeight: 850,
        boxShadow: "0 10px 24px rgba(15, 23, 42, 0.06)",
      },
      select: {
        height: 42,
        padding: "0 12px",
        borderRadius: 12,
        border: "1px solid #E6EDF7",
        outline: "none",
        background: "#FFFFFF",
        color: "#0F172A",
        fontWeight: 850,
        boxShadow: "0 10px 24px rgba(15, 23, 42, 0.06)",
      },
      applyWrap: {
        display: "flex",
        justifyContent: "flex-end",
        marginTop: 14,
      },
      applyBtn: {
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

      card: {
        background: "#FFFFFF",
        border: "1px solid #E6EDF7",
        borderRadius: 14,
        boxShadow: "0 18px 40px rgba(15, 23, 42, 0.06)",
        overflow: "hidden",
      },
      table: { width: "100%", borderCollapse: "separate", borderSpacing: 0 },
      thead: { background: "#FBFCFE" },
      th: {
        padding: "12px 16px",
        borderBottom: "1px solid #E6EDF7",
        color: "#64748B",
        fontSize: 12,
        letterSpacing: "0.08em",
        textTransform: "uppercase",
        fontWeight: 950,
        textAlign: "left",
        whiteSpace: "nowrap",
      },
      td: {
        padding: "16px 16px",
        borderBottom: "1px solid #EEF2F7",
        fontWeight: 850,
        color: "#0F172A",
        verticalAlign: "middle",
      },
      muted: { color: "#64748B", fontWeight: 850, fontSize: 12 },
      refText: { color: "#334155", fontWeight: 900 },
      qty: (v) => ({
        fontWeight: 950,
        color:
          typeof v === "number" && v < 0
            ? "#DC2626"
            : typeof v === "number" && v > 0
            ? "#059669"
            : "#0F172A",
      }),
      pill: (tone) => {
        const map = {
          in: { bg: "#DCFCE7", fg: "#065F46", bd: "#86EFAC" },
          out: { bg: "#FEE2E2", fg: "#991B1B", bd: "#FCA5A5" },
          adj: { bg: "#FEF3C7", fg: "#92400E", bd: "#FCD34D" },
          gray: { bg: "#EEF2F7", fg: "#334155", bd: "#E2E8F0" },
        };
        const c = map[tone] || map.gray;
        return {
          display: "inline-flex",
          alignItems: "center",
          gap: 8,
          padding: "6px 10px",
          borderRadius: 999,
          background: c.bg,
          color: c.fg,
          border: `1px solid ${c.bd}`,
          fontWeight: 950,
          fontSize: 12,
          whiteSpace: "nowrap",
        };
      },
      dot: (tone) => {
        const map = {
          in: "#16A34A",
          out: "#EF4444",
          adj: "#F59E0B",
          gray: "#94A3B8",
        };
        return {
          width: 8,
          height: 8,
          borderRadius: 999,
          background: map[tone] || map.gray,
        };
      },
      avatar: (seed) => {
        // stable-ish pastel based on seed
        const s = String(seed || "U");
        let h = 0;
        for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) % 360;
        return {
          width: 30,
          height: 30,
          borderRadius: 999,
          display: "grid",
          placeItems: "center",
          background: `hsl(${h} 80% 92%)`,
          color: `hsl(${h} 55% 35%)`,
          border: "1px solid rgba(15,23,42,0.08)",
          fontWeight: 950,
          fontSize: 12,
        };
      },
      foot: {
        padding: "14px 16px",
        color: "#64748B",
        fontWeight: 850,
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        gap: 12,
      },
      pager: { display: "flex", gap: 10 },
      pagerBtn: (disabled) => ({
        height: 34,
        padding: "0 12px",
        borderRadius: 10,
        border: "1px solid #E6EDF7",
        background: disabled ? "#F8FAFC" : "#FFFFFF",
        color: disabled ? "#94A3B8" : "#0F172A",
        fontWeight: 900,
        cursor: disabled ? "not-allowed" : "pointer",
      }),
    }),
    []
  );

  const typeTone = (t) => {
    const raw = String(t || "").toLowerCase();
    if (raw.includes("in")) return "in";
    if (raw.includes("out")) return "out";
    if (raw.includes("adj")) return "adj";
    return "gray";
  };

  const fmtQty = (q) => {
    const n = Number(q);
    if (Number.isNaN(n)) return String(q ?? "");
    const sign = n > 0 ? "+" : "";
    return `${sign}${n.toLocaleString()}`;
  };

  const initials = (name) => {
    const s = String(name || "").trim();
    if (!s) return "U";
    const parts = s.split(/\s+/).slice(0, 2);
    return parts.map((p) => p[0]?.toUpperCase()).join("");
  };

  return (
    <div style={styles.page}>
      {/* Title + Reload */}
      <div style={styles.topBar}>
        <h1 style={styles.h1}>Giao dịch kho hàng</h1>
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

      {err && <div style={styles.errBox}>{err}</div>}

      {/* Filters */}
      <section style={styles.filterCard} aria-label="Filter Transactions">
        <div style={styles.filterHeader}>
          <span aria-hidden="true" style={{ display: "inline-flex" }}>
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none">
              <path
                d="M4 5h16l-6.5 7.2V19l-3 1v-7.8L4 5Z"
                fill="#165DEC"
                opacity="0.18"
              />
              <path
                d="M4 5h16l-6.5 7.2V19l-3 1v-7.8L4 5Z"
                stroke="#165DEC"
                strokeWidth="2"
                strokeLinejoin="round"
              />
            </svg>
          </span>
          <div>Lọc giao dịch</div>
        </div>

        <div style={styles.filterGrid}>
          {/* REF TYPE */}
          <div style={styles.field}>
            <div style={styles.label}>Loại tham chiếu</div>
            <select
              value={filters.refType}
              onChange={(e) => setFilters({ ...filters, refType: e.target.value })}
              style={styles.select}
            >
              <option value="">Tất cả</option>
              <option value="PO">PO</option>
              <option value="RX">RX</option>
              <option value="RET">RET</option>
              <option value="ADJ">ADJ</option>
            </select>
          </div>

          {/* REF ID */}
          <div style={styles.field}>
            <div style={styles.label}>ID tham chiếu</div>
            <input
              placeholder="vd: PO-2938"
              value={filters.refId}
              onChange={(e) => setFilters({ ...filters, refId: e.target.value })}
              style={styles.input}
            />
          </div>

          {/* MEDICINE */}
          <div style={styles.field}>
            <div style={styles.label}>Tên thuốc/ID</div>
            <input
              placeholder="vd: Amoxicillin"
              value={filters.medicineId}
              onChange={(e) =>
                setFilters({ ...filters, medicineId: e.target.value })
              }
              style={styles.input}
            />
          </div>

          {/* TRANS TYPE */}
          <div style={styles.field}>
            <div style={styles.label}>Loại giao dịch</div>
            <select
              value={filters.type}
              onChange={(e) => setFilters({ ...filters, type: e.target.value })}
              style={styles.select}
            >
              <option value="">Bất kỳ</option>
              <option value="IN">IN</option>
              <option value="OUT">OUT</option>
              <option value="ADJ">ADJ</option>
            </select>
          </div>

          {/* DATE FROM */}
          <div style={styles.field}>
            <div style={styles.label}>Từ ngày</div>
            <input
              type="date"
              value={filters.dateFrom}
              onChange={(e) =>
                setFilters({ ...filters, dateFrom: e.target.value })
              }
              style={styles.input}
            />
          </div>

          {/* DATE TO */}
          <div style={styles.field}>
            <div style={styles.label}>Đến ngày</div>
            <input
              type="date"
              value={filters.dateTo}
              onChange={(e) => setFilters({ ...filters, dateTo: e.target.value })}
              style={styles.input}
            />
          </div>
        </div>

        <div style={styles.applyWrap}>
          <button onClick={load} style={styles.applyBtn} type="button">
            <span aria-hidden="true" style={{ display: "inline-flex" }}>
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none">
                <path
                  d="M10.5 18a7.5 7.5 0 1 1 5.3-12.8A7.5 7.5 0 0 1 10.5 18Z"
                  stroke="currentColor"
                  strokeWidth="2.2"
                />
                <path
                  d="M16.8 16.8 21 21"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
              </svg>
            </span>
            Áp dụng bộ lọc
          </button>
        </div>
      </section>

      {/* Table */}
      <section style={styles.card} aria-label="Giao dịch">
        <table style={styles.table}>
          <thead style={styles.thead}>
            <tr>
              <th style={styles.th}>Thời gian</th>
              <th style={styles.th}>Loại</th>
              <th style={styles.th}>Tham chiếu</th>
              <th style={styles.th}>ID Thuốc</th>
              <th style={styles.th}>ID Lô</th>
              <th style={styles.th}>Số lượng</th>
              <th style={styles.th}>Thực hiện bởi</th>
              <th style={styles.th}>Ghi chú</th>
            </tr>
          </thead>

          <tbody>
            {rows.map((x) => {
              const tone = typeTone(x.type);
              return (
                <tr key={x.id}>
                  <td style={styles.td}>{x.createdAt}</td>

                  <td style={styles.td}>
                    <span style={styles.pill(tone)}>
                      <span style={styles.dot(tone)} />
                      {String(x.type || "").toUpperCase() || "—"}
                    </span>
                  </td>

                  <td style={styles.td}>
                    <span style={styles.refText}>
                      {x.refType}:{x.refId}
                    </span>
                  </td>

                  <td style={styles.td}>
                    <div style={{ display: "grid", gap: 4 }}>
                      <div style={{ fontWeight: 950 }}>
                        {x.medicineName || x.medicineId}
                      </div>
                      <div style={styles.muted}>{x.medicineId}</div>
                    </div>
                  </td>

                  <td style={styles.td}>{x.lotId}</td>

                  <td style={{ ...styles.td, ...styles.qty(Number(x.qty)) }}>
                    {fmtQty(x.qty)}
                  </td>

                  <td style={styles.td}>
                    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      <div style={styles.avatar(x.performedBy)}>
                        {initials(x.performedBy)}
                      </div>
                      <div style={{ fontWeight: 950 }}>{x.performedBy}</div>
                    </div>
                  </td>

                  <td style={styles.td}>
                    <span style={{ color: "#334155", fontWeight: 850 }}>
                      {x.note || ""}
                    </span>
                  </td>
                </tr>
              );
            })}

            {rows.length === 0 && (
              <tr>
                <td colSpan={8} style={{ ...styles.td, color: "#64748B" }}>
                  Không có dữ liệu
                </td>
              </tr>
            )}
          </tbody>
        </table>

        <div style={styles.foot}>
          <div>
            Hiển thị <b>1</b> đến <b>{Math.min(rows.length || 0, 5) || 0}</b> trong{" "}
            <b>{rows.length.toLocaleString()}</b> giao dịch
          </div>

          <div style={styles.pager}>
            <button type="button" style={styles.pagerBtn(true)} disabled>
              Trước
            </button>
            <button type="button" style={styles.pagerBtn(false)}>
              Tiếp
            </button>
          </div>
        </div>
      </section>

      {/* Responsive grid tweak */}
      <style>{`
        @media (max-width: 1060px) {
          .tx-filter-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
        }
        @media (max-width: 640px) {
          .tx-filter-grid { grid-template-columns: 1fr; }
        }
      `}</style>
      <div style={{ display: "none" }} className="tx-filter-grid" />
    </div>
  );
}
