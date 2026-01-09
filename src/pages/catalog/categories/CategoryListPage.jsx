import React, { useEffect, useState } from "react";
import { catalogApi } from "../../../api/catalogApi";
import { useNavigate } from "react-router-dom";
import "../../../assets/styles/catalog.css";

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
    <div className="cm-page">
      <div className="cat-lp-top">
        <div>
          <div className="cm-breadcrumb" aria-label="Breadcrumb">
            <a
              href="#/"
              onClick={(e) => e.preventDefault()}
              className="cm-crumb-link"
            >
              Trang chủ
            </a>
            <span className="cm-crumb-sep">/</span>
            <a
              href="#/"
              onClick={(e) => e.preventDefault()}
              className="cm-crumb-link"
            >
              Danh mục
            </a>
            <span className="cm-crumb-sep">/</span>
            <span className="cm-crumb-active">Danh sách</span>
          </div>

          <h1 className="cat-lp-title">Danh mục thuốc</h1>
          <p className="cat-lp-subtitle">
            Quản lý các danh mục và phân loại thuốc.
          </p>
        </div>

        <button
          onClick={() => nav("/catalog/categories/new")}
          className="cat-lp-primary-btn"
        >
          <span aria-hidden="true" className="cat-inline-flex">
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

      {err && <div className="cat-lp-err">{err}</div>}

      <div className="cat-mt-14">
        <div className="cat-lp-card">
          {/* Toolbar (visual only – search/filter/export are non-functional in reference too) */}
          <div className="cat-lp-toolbar">
            <div className="cat-lp-search-wrap">
              <span className="cat-lp-search-icon" aria-hidden="true">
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
                className="cat-lp-search-input"
                // purely UI in this screen; no state change required
              />
            </div>

            <div className="cat-lp-tool-btns">
              <button type="button" className="cat-lp-tool-btn">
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
                <span className="cat-lp-hide-sm">Lọc</span>
              </button>

              <button type="button" className="cat-lp-tool-btn">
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
                <span className="cat-lp-hide-sm">Xuất file</span>
              </button>
            </div>
          </div>

          {/* Table */}
          <div className="cat-overflow-x-auto">
            <table className="cat-lp-table">
              <thead>
                <tr className="cat-lp-thead-row">
                  <th className="cat-lp-th">ID</th>
                  <th className="cat-lp-th">Mã</th>
                  <th className="cat-lp-th">Tên</th>
                  <th className="cat-lp-th">Mô tả</th>
                  <th className="cat-lp-th">Trạng thái</th>
                  <th className="cat-lp-th cat-text-right" runat="server">Thao tác</th>
                </tr>
              </thead>

              <tbody>
                {loading && (
                  <tr>
                    <td className="cat-lp-td" colSpan={6}>
                      Đang tải...
                    </td>
                  </tr>
                )}

                {!loading &&
                  rows.map((c) => {
                    const active = isActive(c);
                    return (
                      <tr key={c.id}>
                        <td className="cat-lp-td">
                          <a
                            href="#/"
                            onClick={(e) => e.preventDefault()}
                            className="cat-lp-id-link"
                          >
                            #{safeText(c.id)}
                          </a>
                        </td>

                        <td className="cat-lp-td">
                          {c.code ? (
                            <span className="cat-lp-code-pill">{c.code}</span>
                          ) : (
                            <span className="cat-text-slate-400">—</span>
                          )}
                        </td>

                        <td className="cat-lp-td cat-font-black">
                          {safeText(c.name)}
                        </td>

                        <td className="cat-lp-td">
                          <a
                            href="#/"
                            onClick={(e) => e.preventDefault()}
                            className="cat-lp-desc-link"
                            title={safeText(c.description)}
                          >
                            {truncate(c.description || "")}
                          </a>
                        </td>

                        <td className="cat-lp-td">
                          <span className={`cat-lp-status-pill ${active ? "cat-lp-status-active" : "cat-lp-status-inactive"}`}>
                            <span className={`cat-lp-dot ${active ? "cat-lp-dot-active" : "cat-lp-dot-inactive"}`} />
                            {active ? "Hoạt động" : "Vô hiệu"}
                          </span>
                        </td>

                        <td className="cat-lp-td cat-text-right">
                          <div className="cat-lp-actions">
                            <button
                              type="button"
                              className="cat-lp-icon-btn"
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
                    <td className="cat-lp-td" colSpan={6}>
                      Chưa có dữ liệu
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Footer (pagination UI only) */}
          <div className="cat-lp-footer">
            <div className="cat-lp-footer-left">
              Hiển thị 1 đến {Math.min(5, rows.length)} trong tổng số {rows.length} kết quả
            </div>

            <div className="cat-lp-pager" aria-label="Pagination">
              <button type="button" className="cat-lp-pager-btn" aria-label="Prev">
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
              <button type="button" className="cat-lp-pager-num cat-lp-pager-num-active">
                1
              </button>
              <button type="button" className="cat-lp-pager-num cat-lp-pager-num-inactive">
                2
              </button>
              <button type="button" className="cat-lp-pager-num cat-lp-pager-num-inactive">
                3
              </button>
              <button type="button" className="cat-lp-pager-btn" aria-label="Next">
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
