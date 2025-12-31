import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { customerApi } from "../../api/customerApi";

export default function CustomerListPage() {
  const nav = useNavigate();
  const [list, setList] = useState([]);
  const [err, setErr] = useState("");

  useEffect(() => {
    customerApi
      .list()
      .then(setList)
      .catch((e) => setErr(e.message || "Tải danh sách khách hàng thất bại"));
  }, []);

  const styles = useMemo(
    () => ({
      page: {
        maxWidth: 1120,
        margin: "0 auto",
        padding: "20px 18px 44px",
        fontFamily:
          "system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif",
        color: "#0F172A",
      },

      breadcrumb: {
        display: "flex",
        alignItems: "center",
        gap: 10,
        color: "#64748B",
        fontSize: 14,
        fontWeight: 700,
        marginBottom: 8,
      },
      sep: { color: "#CBD5E1" },

      headerRow: {
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 14,
        marginBottom: 16,
      },
      title: {
        margin: 0,
        fontSize: 44,
        fontWeight: 950,
        letterSpacing: "-0.03em",
        color: "#0B1220",
      },

      addBtn: {
        height: 44,
        padding: "0 16px",
        borderRadius: 10,
        border: "1px solid rgba(22, 93, 236, 0.18)",
        background: "#165DEC",
        color: "#FFFFFF",
        textDecoration: "none",
        fontWeight: 950,
        display: "inline-flex",
        alignItems: "center",
        gap: 10,
        boxShadow: "0 12px 26px rgba(22, 93, 236, 0.18)",
        whiteSpace: "nowrap",
      },

      card: {
        background: "#FFFFFF",
        border: "1px solid #E6EDF7",
        borderRadius: 14,
        boxShadow: "0 1px 0 rgba(16,24,40,0.02)",
        overflow: "hidden",
      },

      toolbar: {
        padding: 14,
        borderBottom: "1px solid #EEF2F7",
        background: "#F8FAFC",
      },
      toolbarInner: {
        display: "grid",
        gridTemplateColumns: "1fr 260px",
        gap: 12,
        alignItems: "center",
      },
      searchWrap: {
        height: 46,
        borderRadius: 12,
        border: "1px solid #E2E8F0",
        background: "#F8FAFC",
        display: "flex",
        alignItems: "center",
        gap: 10,
        padding: "0 12px",
      },
      searchIcon: { color: "#94A3B8", display: "grid", placeItems: "center" },
      searchInput: {
        width: "100%",
        border: "none",
        outline: "none",
        background: "transparent",
        fontSize: 14,
        fontWeight: 750,
        color: "#0F172A",
      },
      dropdown: {
        height: 46,
        borderRadius: 12,
        border: "1px solid #E2E8F0",
        background: "#FFFFFF",
        padding: "0 12px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        color: "#0F172A",
        fontWeight: 850,
        cursor: "pointer",
        userSelect: "none",
      },

      err: { color: "crimson", margin: "10px 14px 0", fontWeight: 750 },

      tableWrap: { overflowX: "auto" },
      table: { width: "100%", borderCollapse: "collapse" },
      thead: { background: "#F8FAFC" },
      th: {
        textAlign: "left",
        padding: "14px 16px",
        borderBottom: "1px solid #E2E8F0",
        fontSize: 12,
        letterSpacing: "0.10em",
        textTransform: "uppercase",
        color: "#475569",
        fontWeight: 950,
        whiteSpace: "nowrap",
      },
      tr: { borderBottom: "1px solid #EEF2F7" },
      td: {
        padding: "14px 16px",
        verticalAlign: "middle",
        color: "#0F172A",
        fontWeight: 750,
        fontSize: 14,
      },
      idCell: { color: "#0F172A", fontWeight: 900, whiteSpace: "nowrap" },

      nameCell: { display: "flex", alignItems: "center", gap: 12, minWidth: 220 },
      avatar: (seed) => {
        const colors = [
          { bg: "rgba(59,130,246,0.12)", bd: "rgba(59,130,246,0.18)", fg: "#1D4ED8" }, // blue
          { bg: "rgba(99,102,241,0.12)", bd: "rgba(99,102,241,0.18)", fg: "#4338CA" }, // indigo
          { bg: "rgba(168,85,247,0.12)", bd: "rgba(168,85,247,0.18)", fg: "#7E22CE" }, // purple
          { bg: "rgba(20,184,166,0.12)", bd: "rgba(20,184,166,0.18)", fg: "#0F766E" }, // teal
          { bg: "rgba(244,63,94,0.10)", bd: "rgba(244,63,94,0.18)", fg: "#BE123C" }, // rose
        ];
        const idx = Math.abs(seed || 0) % colors.length;
        const c = colors[idx];
        return {
          width: 34,
          height: 34,
          borderRadius: 999,
          background: c.bg,
          border: `1px solid ${c.bd}`,
          display: "grid",
          placeItems: "center",
          color: c.fg,
          fontWeight: 950,
          fontSize: 12,
          flex: "0 0 auto",
        };
      },
      nameText: { display: "grid", gap: 2 },
      fullName: { fontWeight: 950, color: "#0B1220" },
      muted: { color: "#64748B", fontWeight: 750, fontSize: 13 },

      emailLink: {
        color: "#165DEC",
        textDecoration: "none",
        fontWeight: 850,
      },

      notePill: (type) => {
        const t = String(type || "").toLowerCase();
        const danger = t.includes("allergy") || t.includes("pen") || t.includes("sulfa");
        const warn = t.includes("diab") || t.includes("warning");
        if (danger) {
          return {
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            padding: "6px 10px",
            borderRadius: 999,
            background: "rgba(239, 68, 68, 0.10)",
            border: "1px solid rgba(239, 68, 68, 0.22)",
            color: "#DC2626",
            fontWeight: 900,
            fontSize: 12,
            whiteSpace: "nowrap",
          };
        }
        if (warn) {
          return {
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            padding: "6px 10px",
            borderRadius: 999,
            background: "rgba(245, 158, 11, 0.14)",
            border: "1px solid rgba(245, 158, 11, 0.22)",
            color: "#B45309",
            fontWeight: 900,
            fontSize: 12,
            whiteSpace: "nowrap",
          };
        }
        return {
          display: "inline-flex",
          alignItems: "center",
          padding: "6px 10px",
          borderRadius: 999,
          background: "#F1F5F9",
          border: "1px solid #E2E8F0",
          color: "#334155",
          fontWeight: 900,
          fontSize: 12,
          whiteSpace: "nowrap",
        };
      },

      viewBtn: {
        height: 34,
        padding: "0 12px",
        borderRadius: 10,
        border: "1px solid #E2E8F0",
        background: "#FFFFFF",
        color: "#0F172A",
        fontWeight: 900,
        cursor: "pointer",
      },

      empty: { padding: 18, color: "#64748B", fontWeight: 750 },

      footer: {
        padding: "14px 16px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        gap: 10,
        background: "#FFFFFF",
      },
      footerLeft: { color: "#165DEC", fontWeight: 850 },
      pager: { display: "flex", gap: 8, alignItems: "center" },
      pagerBtn: (active) => ({
        height: 34,
        minWidth: 34,
        padding: "0 10px",
        borderRadius: 8,
        border: active ? "1px solid rgba(22,93,236,0.22)" : "1px solid #E2E8F0",
        background: active ? "#165DEC" : "#FFFFFF",
        color: active ? "#FFFFFF" : "#1E3A8A",
        fontWeight: 950,
        cursor: "pointer",
      }),

      responsive: `
        @media (max-width: 860px) {
          .__cust_toolbar { grid-template-columns: 1fr !important; }
        }
      `,
    }),
    []
  );

  const initials = (name) => {
    const s = String(name || "").trim();
    if (!s) return "CU";
    const parts = s.split(/\s+/).filter(Boolean);
    const a = parts[0]?.[0] || "C";
    const b = parts.length > 1 ? parts[parts.length - 1]?.[0] : parts[0]?.[1] || "U";
    return (a + b).toUpperCase();
  };

  return (
    <div style={styles.page}>
      <style>{styles.responsive}</style>

      {/* Breadcrumb */}
      <div style={styles.breadcrumb} aria-label="Breadcrumb">
        <span>Trang chủ</span>
        <span style={styles.sep}>›</span>
        <span style={{ color: "#0F172A" }}>Khách hàng</span>
      </div>

      {/* Header */}
      <div style={styles.headerRow}>
        <h1 style={styles.title}>Khách hàng</h1>
        <a href="/customers/new" data-discover="true" style={styles.addBtn}>
          <span aria-hidden="true">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path
                d="M12 5v14M5 12h14"
                stroke="white"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
            </svg>
          </span>
          Thêm khách hàng
        </a>
      </div>

      {/* Card */}
      <section style={styles.card} aria-label="Customers list">
        {/* Toolbar (UI-only like reference) */}
        <div style={styles.toolbar}>
          <div style={styles.toolbarInner} className="__cust_toolbar">
            <div style={styles.searchWrap} aria-label="Search customers (UI only)">
              <span style={styles.searchIcon} aria-hidden="true">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M21 21l-4.3-4.3"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                  <path
                    d="M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14Z"
                    stroke="currentColor"
                    strokeWidth="2"
                  />
                </svg>
              </span>
              <input
                placeholder="Tìm theo tên, SĐT, hoặc ID..."
                style={styles.searchInput}
                disabled
              />
            </div>

            <div style={styles.dropdown} aria-label="Status filter (UI only)">
              <span style={{ display: "inline-flex", alignItems: "center", gap: 10 }}>
                <span aria-hidden="true" style={{ color: "#94A3B8" }}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M4 6h16M7 12h10M10 18h4"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
                Tất cả trạng thái
              </span>
              <span aria-hidden="true" style={{ color: "#94A3B8" }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                  <path
                    d="m7 10 5 5 5-5"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </div>
          </div>
        </div>

        {err && <div style={styles.err}>{err}</div>}

        {/* Table */}
        <div style={styles.tableWrap}>
          <table style={styles.table}>
            <thead style={styles.thead}>
              <tr>
                <th style={styles.th}>ID</th>
                <th style={styles.th}>HỌ TÊN</th>
                <th style={styles.th}>SĐT</th>
                <th style={styles.th}>EMAIL</th>
                <th style={styles.th}>ĐỊA CHỈ</th>
                <th style={styles.th}>GHI CHÚ</th>
                <th style={{ ...styles.th, textAlign: "right" }}></th>
              </tr>
            </thead>

            <tbody>
              {list.map((c) => (
                <tr key={c.id} style={styles.tr}>
                  <td style={{ ...styles.td, ...styles.idCell }}>{c.id}</td>

                  <td style={styles.td}>
                    <div style={styles.nameCell}>
                      <div style={styles.avatar(Number(c.id) || 0)} aria-hidden="true">
                        {initials(c.fullName)}
                      </div>
                      <div style={styles.nameText}>
                        <div style={styles.fullName}>{c.fullName || "—"}</div>
                        <div style={styles.muted}>#{c.id}</div>
                      </div>
                    </div>
                  </td>

                  <td style={styles.td}>{c.phone || "—"}</td>

                  <td style={styles.td}>
                    {c.email ? (
                      <a href={`mailto:${c.email}`} style={styles.emailLink}>
                        {c.email}
                      </a>
                    ) : (
                      <span style={styles.muted}>—</span>
                    )}
                  </td>

                  <td style={styles.td}>
                    <span style={{ color: "#1E3A8A", fontWeight: 850 }}>
                      {c.address || "—"}
                    </span>
                  </td>

                  {/* Reference table does not show DOB column, so we hide it in the new layout (UI only) */}
                  <td style={styles.td}>
                    <span style={styles.notePill(c.notes)}>
                      {c.notes ? (
                        <>
                          {String(c.notes).toLowerCase().includes("allergy") ? (
                            <span aria-hidden="true" style={{ display: "grid", placeItems: "center" }}>
                              <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                                <path
                                  d="M12 9v4"
                                  stroke="currentColor"
                                  strokeWidth="2.2"
                                  strokeLinecap="round"
                                />
                                <path
                                  d="M12 17h.01"
                                  stroke="currentColor"
                                  strokeWidth="3"
                                  strokeLinecap="round"
                                />
                                <path
                                  d="M10.3 3.3 2.6 17.1A2 2 0 0 0 4.3 20h15.4a2 2 0 0 0 1.7-2.9L13.7 3.3a2 2 0 0 0-3.4 0Z"
                                  stroke="currentColor"
                                  strokeWidth="2"
                                  strokeLinejoin="round"
                                />
                              </svg>
                            </span>
                          ) : null}
                          {c.notes}
                        </>
                      ) : (
                        "Không"
                      )}
                    </span>
                  </td>

                  <td style={{ ...styles.td, textAlign: "right" }}>
                    <button
                      onClick={() => nav(`/customers/${c.id}`)}
                      style={styles.viewBtn}
                    >
                      Xem
                    </button>
                  </td>
                </tr>
              ))}

              {list.length === 0 && (
                <tr>
                  <td colSpan="7" style={styles.empty}>
                    Không có dữ liệu
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Footer / pagination (UI-only to match reference) */}
        <div style={styles.footer} aria-label="Pagination (UI only)">
          <div style={styles.footerLeft}>
            Hiển thị 1 đến {Math.min(5, list.length || 0)} trong tổng số {list.length} kết quả
          </div>

          <div style={styles.pager}>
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
            <span style={{ color: "#94A3B8", fontWeight: 950 }}>…</span>
            <button type="button" style={styles.pagerBtn(false)}>
              Sau
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
