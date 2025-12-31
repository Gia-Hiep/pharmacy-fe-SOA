import React, { useEffect, useMemo, useState } from "react";
import { catalogApi } from "../../../api/catalogApi";
import { useNavigate } from "react-router-dom";

export default function CategoryListPage() {
  const nav = useNavigate();
  const [rows, setRows] = useState([]);
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setErr("");
    setLoading(true);
    try {
      const data = await catalogApi.listCategories();
      setRows(Array.isArray(data) ? data : []);
    } catch (e) {
      setErr(e?.response?.data?.message || e?.message || "Tải danh mục thất bại");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const styles = useMemo(
    () => ({
      page: {
        maxWidth: 1120,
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
      },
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

      card: {
        background: "#FFFFFF",
        border: "1px solid #E6EDF7",
        borderRadius: 14,
        boxShadow: "0 14px 30px rgba(15, 23, 42, 0.06)",
        overflow: "hidden",
      },

      toolbar: {
        padding: "16px 16px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 12,
        borderBottom: "1px solid #EEF2F7",
      },

      searchWrap: {
        flex: 1,
        maxWidth: 520,
        display: "flex",
        alignItems: "center",
        gap: 10,
        padding: "10px 12px",
        borderRadius: 12,
        border: "1px solid #D7E2F2",
        background: "#F8FAFC",
      },
      searchIcon: { color: "#94A3B8", display: "inline-flex" },
      searchInput: {
        width: "100%",
        border: "none",
        outline: "none",
        background: "transparent",
        fontSize: 14,
        fontWeight: 750,
        color: "#0F172A",
      },

      toolBtns: { display: "flex", alignItems: "center", gap: 10 },
      toolBtn: {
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
      },

      err: {
        margin: "12px 0 0",
        padding: "10px 12px",
        borderRadius: 10,
        background: "rgba(239, 68, 68, 0.10)",
        border: "1px solid rgba(239, 68, 68, 0.22)",
        color: "#B91C1C",
        fontWeight: 850,
        fontSize: 14,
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

      idLink: {
        color: "#2563EB",
        textDecoration: "none",
        fontWeight: 950,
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

      descLink: {
        color: "#2563EB",
        textDecoration: "none",
        fontWeight: 850,
      },

      statusPill: (active) => ({
        display: "inline-flex",
        alignItems: "center",
        gap: 8,
        padding: "6px 10px",
        borderRadius: 999,
        border: `1px solid ${active ? "#A7F3D0" : "#E2E8F0"}`,
        background: active ? "#ECFDF5" : "#F8FAFC",
        color: active ? "#16A34A" : "#475569",
        fontWeight: 950,
        fontSize: 12,
        whiteSpace: "nowrap",
      }),
      dot: (active) => ({
        width: 7,
        height: 7,
        borderRadius: 999,
        background: active ? "#22C55E" : "#94A3B8",
      }),

      actions: { display: "flex", justifyContent: "flex-end", gap: 10 },
      iconBtn: {
        width: 38,
        height: 38,
        borderRadius: 10,
        border: "1px solid #D7E2F2",
        background: "#FFFFFF",
        cursor: "pointer",
        display: "grid",
        placeItems: "center",
        color: "#0F172A",
      },

      footer: {
        padding: "14px 16px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 12,
      },
      footerLeft: {
        color: "#2563EB",
        fontWeight: 850,
        fontSize: 14,
      },
      pager: {
        display: "inline-flex",
        alignItems: "center",
        border: "1px solid #E2E8F0",
        borderRadius: 10,
        overflow: "hidden",
        background: "#FFFFFF",
      },
      pagerBtn: {
        width: 40,
        height: 36,
        border: "none",
        background: "#FFFFFF",
        cursor: "pointer",
        display: "grid",
        placeItems: "center",
        color: "#0F172A",
      },
      pagerNum: (active) => ({
        width: 40,
        height: 36,
        border: "none",
        background: active ? "rgba(22, 93, 236, 0.06)" : "#FFFFFF",
        cursor: "pointer",
        display: "grid",
        placeItems: "center",
        color: active ? "#165DEC" : "#0F172A",
        fontWeight: 950,
        boxShadow: active ? "inset 0 0 0 1px rgba(22, 93, 236, 0.7)" : "none",
      }),

      responsive: `
        @media (max-width: 860px) {
          .__top { flex-direction: column; align-items: stretch !important; }
          .__toolbar { flex-direction: column; align-items: stretch !important; }
          .__search { max-width: 100% !important; }
          .__toolBtns { justify-content: flex-end; }
          .__hideSm { display: none !important; }
        }
      `,
    }),
    []
  );

  // UI-only helpers (no behavior impact)
  const safeText = (v) => (v == null ? "" : String(v));
  const truncate = (s, n = 34) => {
    const t = safeText(s);
    return t.length > n ? t.slice(0, n - 1) + "…" : t;
  };
  const isActive = (c) => {
    const v = c?.active ?? c?.status ?? c?.enabled;
    if (typeof v === "boolean") return v;
    if (typeof v === "string") return v.toLowerCase() === "active";
    return true; // default as in mock UI
  };

  return (
    <div style={styles.page}>
      <style>{styles.responsive}</style>

      <div style={styles.top} className="__top">
        <div>
          <div style={styles.breadcrumb} aria-label="Breadcrumb">
            <a
              href="#/"
              onClick={(e) => e.preventDefault()}
              style={styles.crumbLink}
            >
              Trang chủ
            </a>
            <span style={styles.crumbSep}>/</span>
            <a
              href="#/"
              onClick={(e) => e.preventDefault()}
              style={styles.crumbLink}
            >
              Danh mục
            </a>
            <span style={styles.crumbSep}>/</span>
            <span style={{ color: "#0F172A" }}>Danh sách</span>
          </div>

          <h1 style={styles.title}>Danh mục thuốc</h1>
          <p style={styles.subtitle}>
            Quản lý các danh mục và phân loại thuốc.
          </p>
        </div>

        <button
          onClick={() => nav("/catalog/categories/new")}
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
          Tạo mới
        </button>
      </div>

      {err && <div style={styles.err}>{err}</div>}

      <div style={{ marginTop: 14 }}>
        <div style={styles.card}>
          {/* Toolbar (visual only – search/filter/export are non-functional in reference too) */}
          <div style={styles.toolbar} className="__toolbar">
            <div style={styles.searchWrap} className="__search">
              <span style={styles.searchIcon} aria-hidden="true">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M21 21l-4.3-4.3m1.8-5.2a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
              <input
                placeholder="Tìm theo tên, mã hoặc mô tả..."
                style={styles.searchInput}
                // purely UI in this screen; no state change required
              />
            </div>

            <div style={styles.toolBtns} className="__toolBtns">
              <button type="button" style={styles.toolBtn}>
                <span aria-hidden="true" style={{ display: "inline-flex" }}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M4 6h16M7 12h10M10 18h4"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
                Lọc
              </button>

              <button type="button" style={styles.toolBtn}>
                <span aria-hidden="true" style={{ display: "inline-flex" }}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M12 3v12m0 0 4-4m-4 4-4-4M5 21h14"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                Xuất file
              </button>
            </div>
          </div>

          {/* Table */}
          <div style={{ overflowX: "auto" }}>
            <table style={styles.table}>
              <thead>
                <tr style={styles.theadRow}>
                  <th style={styles.th}>ID</th>
                  <th style={styles.th}>Mã</th>
                  <th style={styles.th}>Tên</th>
                  <th style={styles.th}>Mô tả</th>
                  <th style={styles.th}>Trạng thái</th>
                  <th style={{ ...styles.th, textAlign: "right" }}>Thao tác</th>
                </tr>
              </thead>

              <tbody>
                {loading && (
                  <tr>
                    <td style={styles.td} colSpan={6}>
                      Đang tải...
                    </td>
                  </tr>
                )}

                {!loading &&
                  rows.map((c) => {
                    const active = isActive(c);
                    return (
                      <tr key={c.id}>
                        <td style={styles.td}>
                          <a
                            href="#/"
                            onClick={(e) => e.preventDefault()}
                            style={styles.idLink}
                          >
                            #{safeText(c.id)}
                          </a>
                        </td>

                        <td style={styles.td}>
                          {c.code ? (
                            <span style={styles.codePill}>{c.code}</span>
                          ) : (
                            <span style={{ color: "#94A3B8" }}>—</span>
                          )}
                        </td>

                        <td style={{ ...styles.td, fontWeight: 950 }}>
                          {safeText(c.name)}
                        </td>

                        <td style={styles.td}>
                          <a
                            href="#/"
                            onClick={(e) => e.preventDefault()}
                            style={styles.descLink}
                            title={safeText(c.description)}
                          >
                            {truncate(c.description || "")}
                          </a>
                        </td>

                        <td style={styles.td}>
                          <span style={styles.statusPill(active)}>
                            <span style={styles.dot(active)} />
                            {active ? "Hoạt động" : "Vô hiệu"}
                          </span>
                        </td>

                        <td style={{ ...styles.td, textAlign: "right" }}>
                          <div style={styles.actions}>
                            <button
                              type="button"
                              style={styles.iconBtn}
                              title="Reload"
                              onClick={load}
                            >
                              <svg
                                width="18"
                                height="18"
                                viewBox="0 0 24 24"
                                fill="none"
                                aria-hidden="true"
                              >
                                <path
                                  d="M21 12a9 9 0 1 1-2.64-6.36"
                                  stroke="currentColor"
                                  strokeWidth="2.2"
                                  strokeLinecap="round"
                                />
                                <path
                                  d="M21 3v7h-7"
                                  stroke="currentColor"
                                  strokeWidth="2.2"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                />
                              </svg>
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}

                {!loading && rows.length === 0 && (
                  <tr>
                    <td style={styles.td} colSpan={6}>
                      Chưa có dữ liệu
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Footer (pagination UI only) */}
          <div style={styles.footer}>
            <div style={styles.footerLeft}>
              Hiển thị 1 đến {Math.min(5, rows.length)} trong tổng số {rows.length} kết quả
            </div>

            <div style={styles.pager} aria-label="Pagination">
              <button type="button" style={styles.pagerBtn} aria-label="Prev">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M15 18 9 12l6-6"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
              <button type="button" style={styles.pagerNum(true)}>
                1
              </button>
              <button type="button" style={styles.pagerNum(false)}>
                2
              </button>
              <button type="button" style={styles.pagerNum(false)}>
                3
              </button>
              <button type="button" style={styles.pagerBtn} aria-label="Next">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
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
    </div>
  );
}
