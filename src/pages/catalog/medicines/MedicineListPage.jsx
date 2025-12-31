import React, { useEffect, useMemo, useState } from "react";
import { catalogApi } from "../../../api/catalogApi";
import { useNavigate, Link } from "react-router-dom";
import MedicineSearchBar from "../../../components/catalog/MedicineSearchBar";

export default function MedicineListPage() {
  const nav = useNavigate();
  const [q, setQ] = useState("");
  const [rows, setRows] = useState([]);
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);

  const search = async () => {
    setErr("");
    setLoading(true);
    try {
      const data = await catalogApi.searchMedicines(q || "");
      setRows(Array.isArray(data) ? data : []);
    } catch (e) {
      setErr(e?.response?.data?.message || e?.message || "Tìm kiếm thất bại");
      setRows([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // load mặc định: nếu backend search q rỗng trả hết thì ok
    search();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const styles = useMemo(
    () => ({
      page: {
        maxWidth: 1160,
        margin: "0 auto",
        padding: "26px 18px 44px",
        fontFamily:
          "system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif",
        color: "#0F172A",
      },

      top: {
        display: "flex",
        alignItems: "flex-start",
        justifyContent: "space-between",
        gap: 16,
        marginBottom: 18,
      },

      breadcrumb: {
        display: "flex",
        alignItems: "center",
        gap: 10,
        color: "#64748B",
        fontSize: 14,
        fontWeight: 750,
        marginBottom: 10,
      },
      crumbLink: {
        color: "#2563EB",
        textDecoration: "none",
        fontWeight: 900,
        display: "inline-flex",
        alignItems: "center",
        gap: 8,
      },
      crumbMuted: { color: "#64748B" },
      crumbSep: { color: "#CBD5E1" },

      title: {
        margin: 0,
        fontSize: 36,
        fontWeight: 950,
        letterSpacing: "-0.03em",
        color: "#0B1220",
      },
      subtitle: {
        margin: "6px 0 0",
        fontSize: 15,
        fontWeight: 750,
        color: "#35558A",
      },

      primaryBtn: {
        height: 44,
        padding: "0 18px",
        borderRadius: 12,
        border: "1px solid rgba(22, 93, 236, 0.20)",
        background: "#165DEC",
        color: "#FFFFFF",
        fontWeight: 950,
        cursor: "pointer",
        boxShadow: "0 14px 30px rgba(22, 93, 236, 0.18)",
        display: "inline-flex",
        alignItems: "center",
        gap: 10,
        whiteSpace: "nowrap",
      },

      filtersRow: {
        display: "flex",
        alignItems: "center",
        gap: 12,
        margin: "14px 0 12px",
      },

      // Wrap the existing MedicineSearchBar to visually match the reference search field
      searchShell: {
        flex: 1,
        background: "#FFFFFF",
        border: "1px solid #E6EDF7",
        borderRadius: 12,
        padding: 10,
        boxShadow: "0 14px 30px rgba(15, 23, 42, 0.06)",
      },

      select: {
        height: 44,
        padding: "0 14px",
        borderRadius: 12,
        border: "1px solid #E6EDF7",
        background: "#FFFFFF",
        color: "#0F172A",
        fontWeight: 850,
        outline: "none",
        boxShadow: "0 14px 30px rgba(15, 23, 42, 0.06)",
      },

      iconBtn: {
        width: 44,
        height: 44,
        borderRadius: 12,
        border: "1px solid #E6EDF7",
        background: "#FFFFFF",
        cursor: "pointer",
        display: "grid",
        placeItems: "center",
        boxShadow: "0 14px 30px rgba(15, 23, 42, 0.06)",
        color: "#0F172A",
      },

      err: {
        margin: "10px 0 0",
        padding: "10px 12px",
        borderRadius: 10,
        background: "rgba(239, 68, 68, 0.10)",
        border: "1px solid rgba(239, 68, 68, 0.22)",
        color: "#B91C1C",
        fontWeight: 850,
        fontSize: 14,
      },

      card: {
        background: "#FFFFFF",
        border: "1px solid #E6EDF7",
        borderRadius: 14,
        boxShadow: "0 14px 30px rgba(15, 23, 42, 0.06)",
        overflow: "hidden",
      },

      table: { width: "100%", borderCollapse: "separate", borderSpacing: 0 },
      theadRow: { background: "#F8FAFC" },
      th: {
        textAlign: "left",
        padding: "14px 16px",
        fontSize: 12,
        letterSpacing: "0.08em",
        textTransform: "uppercase",
        color: "#64748B",
        fontWeight: 950,
        borderBottom: "1px solid #EEF2F7",
      },
      td: {
        padding: "16px",
        borderBottom: "1px solid #EEF2F7",
        fontSize: 14,
        fontWeight: 750,
        color: "#0F172A",
        verticalAlign: "middle",
      },

      codePill: {
        display: "inline-flex",
        alignItems: "center",
        padding: "4px 10px",
        borderRadius: 999,
        border: "1px solid #E2E8F0",
        background: "#F1F5F9",
        color: "#0F172A",
        fontSize: 12,
        fontWeight: 900,
      },

      nameCell: { display: "flex", flexDirection: "column", gap: 2 },
      name: { fontWeight: 950, color: "#0B1220" },
      sub: { fontSize: 12.5, fontWeight: 750, color: "#64748B" },

      rxPill: (yes) => ({
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "6px 12px",
        borderRadius: 999,
        fontWeight: 950,
        fontSize: 12,
        letterSpacing: "0.02em",
        border: `1px solid ${
          yes ? "rgba(239,68,68,0.18)" : "rgba(34,197,94,0.20)"
        }`,
        background: yes ? "rgba(239, 68, 68, 0.12)" : "rgba(34, 197, 94, 0.14)",
        color: yes ? "#B91C1C" : "#166534",
        whiteSpace: "nowrap",
      }),

      price: { fontWeight: 950, color: "#0B1220" },

      actions: { display: "flex", justifyContent: "flex-end", gap: 10 },
      actionBtn: {
        height: 36,
        padding: "0 12px",
        borderRadius: 10,
        border: "1px solid #D7E2F2",
        background: "#FFFFFF",
        cursor: "pointer",
        fontWeight: 900,
        color: "#0F172A",
        display: "inline-flex",
        alignItems: "center",
        gap: 8,
      },

      footer: {
        padding: "14px 16px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 12,
      },
      footerLeft: { color: "#64748B", fontWeight: 850, fontSize: 14 },
      pager: { display: "inline-flex", alignItems: "center", gap: 8 },
      pagerBtn: (active) => ({
        height: 36,
        minWidth: 36,
        padding: "0 12px",
        borderRadius: 10,
        border: "1px solid #E2E8F0",
        background: active ? "#165DEC" : "#FFFFFF",
        color: active ? "#FFFFFF" : "#0F172A",
        cursor: "pointer",
        fontWeight: 950,
      }),

      responsive: `
        /* Make the embedded MedicineSearchBar look like the reference */
        .__msb-root { display: flex !important; gap: 0 !important; margin: 0 !important; }
        .__msb-root input{
          height: 44px !important;
          padding: 0 14px 0 44px !important;
          border-radius: 12px 0 0 12px !important;
          border: 1px solid #E6EDF7 !important;
          border-right: none !important;
          outline: none !important;
          width: 100% !important;
          font-size: 14px !important;
          font-weight: 750 !important;
          color: #0F172A !important;
          background: #FFFFFF !important;
        }
        .__msb-root button{
          height: 44px !important;
          padding: 0 16px !important;
          border-radius: 0 12px 12px 0 !important;
          border: 1px solid rgba(22,93,236,0.20) !important;
          background: #165DEC !important;
          color: #FFFFFF !important;
          font-weight: 950 !important;
          cursor: pointer !important;
          white-space: nowrap !important;
        }
        .__msb-shell{ position: relative; }
        .__msb-icon{
          position: absolute; left: 14px; top: 50%;
          transform: translateY(-50%);
          color: #94A3B8;
          pointer-events: none;
          display: inline-flex;
        }

        @media (max-width: 980px) {
          .__top { flex-direction: column; align-items: stretch !important; }
          .__filters { flex-direction: column; align-items: stretch !important; }
          .__selects { display: grid; grid-template-columns: 1fr 1fr auto; gap: 12px; width: 100%; }
        }
        @media (max-width: 640px) {
          .__selects { grid-template-columns: 1fr 1fr; }
        }
      `,
    }),
    []
  );

  const money = (v) => {
    if (v == null || v === "") return "";
    const n = Number(v);
    if (Number.isFinite(n)) return n.toLocaleString("vi-VN") + " ₫";
    return String(v);
  };

  return (
    <div style={styles.page}>
      <style>{styles.responsive}</style>

      <div style={styles.top} className="__top">
        <div>
          <div style={styles.breadcrumb} aria-label="Breadcrumb">
            <Link to="/dashboard" style={styles.crumbLink}>
              <span aria-hidden="true" style={{ display: "inline-flex" }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M3 10.5 12 3l9 7.5V21a1 1 0 0 1-1 1h-6v-7H10v7H4a1 1 0 0 1-1-1V10.5Z"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              Trang chủ
            </Link>
            <span style={styles.crumbSep}>›</span>
            <span style={styles.crumbMuted}>Kho</span>
            <span style={styles.crumbSep}>›</span>
            <span style={{ color: "#0F172A" }}>Danh sách thuốc</span>
          </div>

          <h1 style={styles.title}>Thuốc</h1>
          <p style={styles.subtitle}>
            Quản lý danh mục thuốc và giá bán trong nhà thuốc.
          </p>
        </div>

        <button
          onClick={() => nav("/catalog/medicines/new")}
          style={styles.primaryBtn}
        >
          <span aria-hidden="true" style={{ display: "inline-flex" }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path
                d="M12 5v14M5 12h14"
                stroke="white"
                strokeWidth="2.6"
                strokeLinecap="round"
              />
            </svg>
          </span>
          Thêm thuốc
        </button>
      </div>

      {err && <div style={styles.err}>{err}</div>}
      {loading && !err && (
        <div style={{ marginTop: 10, color: "#64748B", fontWeight: 850 }}>
          Đang tải...
        </div>
      )}

      {/* Filters row: reuse the existing search component (logic unchanged) */}
      <div style={styles.filtersRow} className="__filters">
        <div style={styles.searchShell} className="__msb-shell">
          <span className="__msb-icon" aria-hidden="true">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path
                d="M21 21l-4.3-4.3m1.8-5.2a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
            </svg>
          </span>

          <div className="__msb-root">
            <MedicineSearchBar
              q={q}
              setQ={setQ}
              onSearch={search}
              placeholder="Tìm theo tên thuốc, tên gốc hoặc mã thuốc..."
            />
          </div>
        </div>

        {/* Visual-only selects (không đổi logic) */}
        <div className="__selects" style={{ display: "flex", gap: 12 }}>
          <select
            style={styles.select}
            defaultValue="allCategories"
            aria-label="Tất cả danh mục"
          >
            <option value="allCategories">Tất cả danh mục</option>
          </select>

          <select
            style={styles.select}
            defaultValue="allStatuses"
            aria-label="Tất cả trạng thái"
          >
            <option value="allStatuses">Tất cả trạng thái</option>
          </select>

          <button type="button" style={styles.iconBtn} aria-label="Bộ lọc khác">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path
                d="M4 6h16M7 12h10M10 18h4"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>
      </div>

      <div style={styles.card}>
        <div style={{ overflowX: "auto" }}>
          <table style={styles.table}>
            <thead>
              <tr style={styles.theadRow}>
                <th style={styles.th}>ID</th>
                <th style={styles.th}>Mã</th>
                <th style={styles.th}>Tên thuốc</th>
                <th style={styles.th}>Đơn vị</th>
                <th style={styles.th}>Cần đơn</th>
                <th style={styles.th}>Giá bán</th>
                <th style={{ ...styles.th, textAlign: "right" }}>Thao tác</th>
              </tr>
            </thead>

            <tbody>
              {!loading &&
                rows.map((m) => (
                  <tr key={m.id}>
                    <td style={styles.td}>{m.id}</td>

                    <td style={styles.td}>
                      {m.code ? (
                        <span style={styles.codePill}>{m.code}</span>
                      ) : (
                        <span style={{ color: "#94A3B8" }}>—</span>
                      )}
                    </td>

                    <td style={styles.td}>
                      <div style={styles.nameCell}>
                        <div style={styles.name}>{m.name}</div>
                        <div style={styles.sub}>
                          {m.genericName ? `Tên gốc: ${m.genericName}` : ""}
                        </div>
                      </div>
                    </td>

                    <td style={styles.td}>
                      {String(m.unit || "").toLowerCase() === "vien"
                        ? "Viên"
                        : String(m.unit || "")}
                    </td>

                    <td style={styles.td}>
                      <span style={styles.rxPill(!!m.rx)}>
                        {m.rx ? "CÓ" : "KHÔNG"}
                      </span>
                    </td>

                    <td style={{ ...styles.td, ...styles.price }}>
                      {money(m.salePrice)}
                    </td>

                    <td style={{ ...styles.td, textAlign: "right" }}>
                      <div style={styles.actions}>
                        <button
                          type="button"
                          style={styles.actionBtn}
                          onClick={() => nav(`/catalog/medicines/${m.id}`)}
                        >
                          Xem
                        </button>

                        <button
                          type="button"
                          style={styles.actionBtn}
                          onClick={() => nav(`/catalog/medicines/${m.id}/edit`)}
                        >
                          Sửa
                        </button>

                        <button
                          type="button"
                          style={styles.actionBtn}
                          onClick={() => nav(`/catalog/medicines/${m.id}/price`)}
                        >
                          Giá
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}

              {!loading && rows.length === 0 && (
                <tr>
                  <td colSpan={7} style={styles.td}>
                    Không có dữ liệu
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div style={styles.footer}>
          <div style={styles.footerLeft}>
            Hiển thị {rows.length || 0} kết quả
          </div>
          <div style={styles.pager} aria-label="Phân trang (giao diện)">
            <button type="button" style={styles.pagerBtn(false)} disabled>
              Trước
            </button>
            <button type="button" style={styles.pagerBtn(true)}>
              1
            </button>
            <button type="button" style={styles.pagerBtn(false)}>
              2
            </button>
            <button type="button" style={styles.pagerBtn(false)}>
              3
            </button>
            <span style={{ color: "#94A3B8", fontWeight: 900 }}>…</span>
            <button type="button" style={styles.pagerBtn(false)}>
              12
            </button>
            <button type="button" style={styles.pagerBtn(false)}>
              Sau
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
