import React, { useEffect, useMemo, useState } from "react";
import { purchaseApi } from "../../api/purchaseApi";
import { supplierApi } from "../../api/supplierApi";
import { useNavigate } from "react-router-dom";

export default function PurchaseListPage() {
  const nav = useNavigate();
  const [rows, setRows] = useState([]);
  const [suppliers, setSuppliers] = useState([]);
  const [filter, setFilter] = useState({ status: "", supplierId: "" });
  const [err, setErr] = useState("");

  const load = async () => {
    setErr("");
    try {
      const data = await purchaseApi.list({
        status: filter.status || undefined,
        supplierId: filter.supplierId ? Number(filter.supplierId) : undefined,
      });
      setRows(data);
    } catch (e) {
      setErr(
        e?.response?.data?.message || e?.message || "Tải danh sách thất bại"
      );
    }
  };

  useEffect(() => {
    supplierApi
      .list()
      .then(setSuppliers)
      .catch(() => {});
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const supplierById = useMemo(() => {
    const m = new Map();
    suppliers.forEach((s) => m.set(String(s.id), s));
    return m;
  }, [suppliers]);

  const styles = useMemo(
    () => ({
      page: {
        maxWidth: 1040,
        margin: "28px auto",
        padding: "0 14px",
        fontFamily:
          "system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif",
      },

      breadcrumb: {
        display: "flex",
        alignItems: "center",
        gap: 10,
        margin: "6px 0 10px",
        color: "#64748B",
        fontSize: 14,
        fontWeight: 800,
      },
      crumbLink: {
        color: "#2563EB",
        textDecoration: "none",
        fontWeight: 900,
      },
      crumbSep: { opacity: 0.6 },

      headerRow: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "flex-start",
        gap: 12,
        marginBottom: 14,
      },
      title: {
        margin: 0,
        fontSize: 36,
        fontWeight: 950,
        letterSpacing: "-0.02em",
        color: "#0F172A",
      },

      topBtn: {
        height: 44,
        padding: "0 16px",
        borderRadius: 12,
        border: "1px solid rgba(22, 93, 236, 0.35)",
        background: "#165DEC",
        color: "#fff",
        fontWeight: 900,
        cursor: "pointer",
        display: "inline-flex",
        alignItems: "center",
        gap: 10,
        boxShadow: "0 14px 28px rgba(22, 93, 236, 0.18)",
        whiteSpace: "nowrap",
      },
      plusCircle: {
        width: 20,
        height: 20,
        borderRadius: 999,
        background: "rgba(255,255,255,0.18)",
        display: "grid",
        placeItems: "center",
      },

      filterCard: {
        border: "1px solid #E6EDF7",
        background: "#FFFFFF",
        borderRadius: 14,
        padding: 16,
        boxShadow: "0 10px 30px rgba(15, 23, 42, 0.05)",
        display: "grid",
        gridTemplateColumns: "1.4fr 1.1fr 1.1fr auto",
        gap: 14,
        alignItems: "end",
        marginBottom: 16,
      },
      field: { display: "grid", gap: 8 },
      label: {
        fontSize: 12,
        letterSpacing: "0.08em",
        textTransform: "uppercase",
        color: "#64748B",
        fontWeight: 900,
      },
      inputWrap: { position: "relative" },
      input: {
        width: "100%",
        height: 44,
        borderRadius: 12,
        border: "1px solid #D7E0EE",
        background: "#FFFFFF",
        padding: "0 14px 0 40px",
        outline: "none",
        fontWeight: 800,
        color: "#0F172A",
      },
      iconLeft: {
        position: "absolute",
        left: 12,
        top: "50%",
        transform: "translateY(-50%)",
        color: "#94A3B8",
        pointerEvents: "none",
      },
      select: {
        width: "100%",
        height: 44,
        borderRadius: 12,
        border: "1px solid #D7E0EE",
        background: "#F8FAFF",
        padding: "0 40px 0 14px",
        outline: "none",
        fontWeight: 800,
        color: "#0F172A",
        appearance: "none",
      },
      chevron: {
        position: "absolute",
        right: 12,
        top: "50%",
        transform: "translateY(-50%)",
        pointerEvents: "none",
        color: "#64748B",
      },
      applyBtn: {
        height: 44,
        padding: "0 18px",
        borderRadius: 12,
        border: "1px solid #D7E0EE",
        background: "#FFFFFF",
        fontWeight: 900,
        cursor: "pointer",
        color: "#0F172A",
        minWidth: 110,
      },

      err: {
        margin: "10px 0 14px",
        background: "#FEF2F2",
        border: "1px solid #FECACA",
        color: "#B91C1C",
        padding: "10px 12px",
        borderRadius: 12,
        fontWeight: 900,
      },

      tableCard: {
        border: "1px solid #E6EDF7",
        background: "#FFFFFF",
        borderRadius: 14,
        overflow: "hidden",
        boxShadow: "0 10px 30px rgba(15, 23, 42, 0.05)",
      },
      table: { width: "100%", borderCollapse: "separate", borderSpacing: 0 },
      thead: { background: "#F8FAFF" },
      th: {
        textAlign: "left",
        fontSize: 12,
        letterSpacing: "0.08em",
        textTransform: "uppercase",
        color: "#64748B",
        padding: "14px 16px",
        borderBottom: "1px solid #E6EDF7",
        fontWeight: 900,
      },
      td: {
        padding: "16px 16px",
        borderBottom: "1px solid #EEF2F7",
        fontWeight: 700,
        color: "#0F172A",
        verticalAlign: "middle",
      },
      muted: { color: "#64748B", fontWeight: 700 },

      supplierCell: { display: "flex", alignItems: "center", gap: 10 },
      avatar: (bg) => ({
        width: 28,
        height: 28,
        borderRadius: 999,
        background: bg,
        display: "grid",
        placeItems: "center",
        fontWeight: 950,
        color: "#0F172A",
        fontSize: 12,
      }),

      statusPill: (status) => {
        const s = String(status || "").toUpperCase();
        const base = {
          display: "inline-flex",
          alignItems: "center",
          height: 26,
          padding: "0 10px",
          borderRadius: 999,
          fontWeight: 950,
          fontSize: 12,
          letterSpacing: "0.04em",
          border: "1px solid transparent",
          whiteSpace: "nowrap",
        };
        if (s === "RECEIVED")
          return {
            ...base,
            background: "#DCFCE7",
            borderColor: "#86EFAC",
            color: "#166534",
          };
        if (s === "DRAFT")
          return {
            ...base,
            background: "#FEF9C3",
            borderColor: "#FDE68A",
            color: "#854D0E",
          };
        if (s === "CANCELLED")
          return {
            ...base,
            background: "#FEE2E2",
            borderColor: "#FCA5A5",
            color: "#991B1B",
          };
        return {
          ...base,
          background: "#E2E8F0",
          borderColor: "#CBD5E1",
          color: "#334155",
        };
      },

      total: { fontWeight: 950, color: "#0F172A" },
      actionsCell: { textAlign: "right" },
      iconBtn: {
        width: 34,
        height: 34,
        borderRadius: 10,
        border: "1px solid #E6EDF7",
        background: "#FFFFFF",
        cursor: "pointer",
        display: "inline-grid",
        placeItems: "center",
        color: "#64748B",
      },

      tableFooter: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "12px 16px",
        background: "#F8FAFF",
        color: "#64748B",
        fontWeight: 800,
      },
      pager: { display: "flex", alignItems: "center", gap: 8 },
      pagerBtn: (active) => ({
        width: 34,
        height: 34,
        borderRadius: 8,
        border: "1px solid #D7E0EE",
        background: active ? "#165DEC" : "#FFFFFF",
        color: active ? "#FFFFFF" : "#0F172A",
        fontWeight: 950,
        cursor: "pointer",
      }),
      pagerGhost: {
        padding: "0 10px",
        height: 34,
        borderRadius: 8,
        border: "1px solid #D7E0EE",
        background: "#FFFFFF",
        color: "#0F172A",
        fontWeight: 900,
        cursor: "pointer",
      },

      // responsive
      responsiveWrap: {
        overflowX: "auto",
      },
    }),
    []
  );

  const formatTotal = (v) => {
    if (v == null) return "0 đ";
    // keep it safe: if backend already returns formatted string, show it
    if (typeof v === "string") return v;
    const n = Number(v);
    if (Number.isNaN(n)) return String(v);
    return `${n.toLocaleString("vi-VN")} đ`;
    // UI-only; no impact to APIs
  };

  const supplierAvatar = (name) => {
    const letter = (name || "?").trim().slice(0, 1).toUpperCase() || "?";
    // soft pastel backgrounds similar to mock
    const colors = ["#DBEAFE", "#EDE9FE", "#FFE4E6", "#DCFCE7", "#FEF3C7"];
    const idx = (letter.charCodeAt(0) || 0) % colors.length;
    return { letter, bg: colors[idx] };
  };

  return (
    <div style={styles.page}>
      {/* Breadcrumb (visual only) */}
      <nav style={styles.breadcrumb} aria-label="Breadcrumb">
        <a
          href="#"
          style={styles.crumbLink}
          onClick={(e) => e.preventDefault()}
        >
          Trang chủ
        </a>
        <span style={styles.crumbSep}>›</span>
        <span style={{ color: "#0F172A", fontWeight: 950 }}>
          Phiếu nhập
        </span>
      </nav>

      {/* Header row */}
      <div style={styles.headerRow}>
        <h1 style={styles.title}>Phiếu nhập</h1>

        <button
          type="button"
          style={styles.topBtn}
          onClick={() => nav("/purchase/purchases/new")}
        >
          <span style={styles.plusCircle} aria-hidden="true">
            <svg viewBox="0 0 24 24" width="14" height="14" fill="none">
              <path
                d="M12 5v14M5 12h14"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
            </svg>
          </span>
          Tạo phiếu nhập
        </button>
      </div>

      {/* Filters */}
      <section style={styles.filterCard} aria-label="Filters">
        <div style={styles.field}>
          <div style={styles.label}>Tìm kiếm</div>
          <div style={styles.inputWrap}>
            <span style={styles.iconLeft} aria-hidden="true">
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
            {/* UI-only input (design), not wired to API to avoid logic change */}
            <input
              placeholder="Mã phiếu (vd: PO-001)"
              style={styles.input}
              onChange={() => {}}
              value={""}
              aria-label="Search (UI only)"
            />
          </div>
        </div>

        <div style={styles.field}>
          <div style={styles.label}>Nhà cung cấp</div>
          <div style={styles.inputWrap}>
            <select
              value={filter.supplierId}
              onChange={(e) =>
                setFilter({ ...filter, supplierId: e.target.value })
              }
              style={styles.select}
              aria-label="Supplier"
            >
              <option value="">Tất cả nhà cung cấp</option>
              {suppliers.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name} (#{s.id})
                </option>
              ))}
            </select>
            <span style={styles.chevron} aria-hidden="true">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none">
                <path
                  d="M6 9l6 6 6-6"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          </div>
        </div>

        <div style={styles.field}>
          <div style={styles.label}>Trạng thái</div>
          <div style={styles.inputWrap}>
            <select
              value={filter.status}
              onChange={(e) => setFilter({ ...filter, status: e.target.value })}
              style={styles.select}
              aria-label="Status"
            >
              <option value="">Tất cả trạng thái</option>
              <option value="DRAFT">DRAFT</option>
              <option value="RECEIVED">RECEIVED</option>
              <option value="CANCELLED">CANCELLED</option>
            </select>
            <span style={styles.chevron} aria-hidden="true">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none">
                <path
                  d="M6 9l6 6 6-6"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          </div>
        </div>

        <button type="button" style={styles.applyBtn} onClick={load}>
          Áp dụng
        </button>
      </section>

      {err && <div style={styles.err}>{err}</div>}

      {/* Table */}
      <section style={styles.tableCard} aria-label="Purchase orders">
        <div style={styles.responsiveWrap}>
          <table style={styles.table}>
            <thead style={styles.thead}>
              <tr>
                <th style={styles.th}>ID</th>
                <th style={styles.th}>Mã phiếu</th>
                <th style={styles.th}>Nhà cung cấp</th>
                <th style={styles.th}>Ngày tạo</th>
                <th style={styles.th}>Trạng thái</th>
                <th style={styles.th}>Tổng tiền</th>
                <th style={{ ...styles.th, textAlign: "right" }}>Thao tác</th>
              </tr>
            </thead>

            <tbody>
              {rows.map((p) => {
                const sup = supplierById.get(String(p.supplierId));
                const supName = sup?.name || `#${p.supplierId}`;
                const av = supplierAvatar(supName);

                return (
                  <tr key={p.id}>
                    <td style={styles.td}>
                      <span style={styles.muted}>#{p.id}</span>
                    </td>

                    <td style={styles.td}>{p.code}</td>

                    <td style={styles.td}>
                      <div style={styles.supplierCell}>
                        <span style={styles.avatar(av.bg)} aria-hidden="true">
                          {av.letter}
                        </span>
                        <span>{supName}</span>
                      </div>
                    </td>

                    <td style={styles.td}>
                      {/* backend may not provide createdAt; keep safe and UI-only */}
                      <span style={styles.muted}>{p.createdAt || "-"}</span>
                    </td>

                    <td style={styles.td}>
                      <span style={styles.statusPill(p.status)}>
                        {p.status}
                      </span>
                    </td>

                    <td style={{ ...styles.td, ...styles.total }}>
                      {formatTotal(p.total)}
                    </td>

                    <td style={{ ...styles.td, ...styles.actionsCell }}>
                      <button
                        type="button"
                        style={styles.iconBtn}
                        onClick={() => nav(`/purchase/purchases/${p.id}`)}
                        aria-label="View"
                        title="View"
                      >
                        {/* eye icon */}
                        <svg
                          viewBox="0 0 24 24"
                          width="18"
                          height="18"
                          fill="none"
                        >
                          <path
                            d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z"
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
                  <td colSpan={7} style={{ ...styles.td, color: "#64748B" }}>
                    Chưa có dữ liệu.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Footer (visual pager like mock; non-functional) */}
        <div style={styles.tableFooter}>
          <div>
            Hiển thị 1 đến {Math.min(rows.length || 0, 5)} trong {rows.length || 0}{" "}
            kết quả
          </div>

          <div style={styles.pager} aria-label="Pagination (UI only)">
            <button type="button" style={styles.pagerGhost} disabled>
              Trước
            </button>
            <button
              type="button"
              style={styles.pagerBtn(true)}
              onClick={() => {}}
            >
              1
            </button>
            <button
              type="button"
              style={styles.pagerBtn(false)}
              onClick={() => {}}
            >
              2
            </button>
            <button
              type="button"
              style={styles.pagerBtn(false)}
              onClick={() => {}}
            >
              3
            </button>
            <span style={{ padding: "0 6px", fontWeight: 900 }}>…</span>
            <button
              type="button"
              style={styles.pagerBtn(false)}
              onClick={() => {}}
            >
              8
            </button>
            <button type="button" style={styles.pagerGhost} onClick={() => {}}>
              Sau
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
