import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { customerApi } from "../../api/customerApi";
import "../../assets/styles/customer.css";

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

  const initials = (name) => {
    const s = String(name || "").trim();
    if (!s) return "CU";
    const parts = s.split(/\s+/).filter(Boolean);
    const a = parts[0]?.[0] || "C";
    const b = parts.length > 1 ? parts[parts.length - 1]?.[0] : parts[0]?.[1] || "U";
    return (a + b).toUpperCase();
  };

  const getAvatarStyle = (seed) => {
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
  };

  const getNotePillStyle = (type) => {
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
  };

  return (
    <div className="cust-page">
      {/* Breadcrumb */}
      <div className="cust-breadcrumb" aria-label="Breadcrumb">
        <span>Trang chủ</span>
        <span className="cust-breadcrumb-sep">›</span>
        <span style={{ color: "var(--slate-900)" }}>Khách hàng</span>
      </div>

      {/* Header */}
      <div className="clist-header-row">
        <h1 className="clist-title">Khách hàng</h1>
        <a href="/customers/new" data-discover="true" className="clist-add-btn">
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
      <section className="clist-card" aria-label="Customers list">
        {/* Toolbar (UI-only like reference) */}
        <div className="clist-toolbar">
          <div className="clist-toolbar-inner">
            <div className="clist-search-wrap" aria-label="Search customers (UI only)">
              <span className="clist-search-icon" aria-hidden="true">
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
                className="clist-search-input"
                disabled
              />
            </div>

            <div className="clist-dropdown" aria-label="Status filter (UI only)">
              <span style={{ display: "inline-flex", alignItems: "center", gap: 10 }}>
                <span aria-hidden="true" style={{ color: "var(--slate-400)" }}>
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
              <span aria-hidden="true" style={{ color: "var(--slate-400)" }}>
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

        {err && <div className="clist-err">{err}</div>}

        {/* Table */}
        <div className="clist-table-wrap">
          <table className="clist-table">
            <thead className="clist-thead">
              <tr>
                <th className="clist-th">ID</th>
                <th className="clist-th">HỌ TÊN</th>
                <th className="clist-th">SĐT</th>
                <th className="clist-th">EMAIL</th>
                <th className="clist-th">ĐỊA CHỈ</th>
                <th className="clist-th">GHI CHÚ</th>
                <th className="clist-th" style={{ textAlign: "right" }}></th>
              </tr>
            </thead>

            <tbody>
              {list.map((c) => (
                <tr key={c.id} className="clist-tr">
                  <td className="clist-td clist-id-cell">{c.id}</td>

                  <td className="clist-td">
                    <div className="clist-name-cell">
                      <div style={getAvatarStyle(Number(c.id) || 0)} aria-hidden="true">
                        {initials(c.fullName)}
                      </div>
                      <div className="clist-name-text">
                        <div className="clist-full-name">{c.fullName || "—"}</div>
                        <div className="clist-muted">#{c.id}</div>
                      </div>
                    </div>
                  </td>

                  <td className="clist-td">{c.phone || "—"}</td>

                  <td className="clist-td">
                    {c.email ? (
                      <a href={`mailto:${c.email}`} className="clist-email-link">
                        {c.email}
                      </a>
                    ) : (
                      <span className="clist-muted">—</span>
                    )}
                  </td>

                  <td className="clist-td">
                    <span style={{ color: "#1E3A8A", fontWeight: 850 }}>
                      {c.address || "—"}
                    </span>
                  </td>

                  {/* Reference table does not show DOB column, so we hide it in the new layout (UI only) */}
                  <td className="clist-td">
                    <span style={getNotePillStyle(c.notes)}>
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

                  <td className="clist-td" style={{ textAlign: "right" }}>
                    <button
                      onClick={() => nav(`/customers/${c.id}`)}
                      className="clist-view-btn"
                    >
                      Xem
                    </button>
                  </td>
                </tr>
              ))}

              {list.length === 0 && (
                <tr>
                  <td colSpan="7" className="clist-empty">
                    Không có dữ liệu
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Footer / pagination (UI-only to match reference) */}
        <div className="clist-footer" aria-label="Pagination (UI only)">
          <div className="clist-footer-left">
            Hiển thị 1 đến {Math.min(5, list.length || 0)} trong tổng số {list.length} kết quả
          </div>

          <div className="clist-pager">
            <button type="button" className="clist-pager-btn" disabled>
              Trước
            </button>
            <button type="button" className="clist-pager-btn active">
              1
            </button>
            <button type="button" className="clist-pager-btn">
              2
            </button>
            <button type="button" className="clist-pager-btn">
              3
            </button>
            <span style={{ color: "var(--slate-400)", fontWeight: 950 }}>…</span>
            <button type="button" className="clist-pager-btn">
              Sau
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
