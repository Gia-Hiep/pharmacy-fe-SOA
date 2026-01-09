import React, { useEffect, useState } from "react";
import { catalogApi } from "../../../api/catalogApi";
import { useNavigate, Link } from "react-router-dom";
import MedicineSearchBar from "../../../components/catalog/MedicineSearchBar";
import "../../../assets/styles/catalog.css";

export default function MedicineListPage() {
  const nav = useNavigate();
  const [q, setQ] = useState("");
  const [rows, setRows] = useState([]);
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);

  // Helper for safe strings
  const safeStr = (v) => (v == null ? "" : String(v));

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
    search();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const money = (v) => {
    if (v == null || v === "") return "";
    const n = Number(v);
    if (Number.isFinite(n))
      return n.toLocaleString("vi-VN", { style: "currency", currency: "VND" });
    return String(v);
  };

  return (
    <div className="cm-page">
      <div className="cat-lp-top">
        <div>
          <nav className="cm-breadcrumb" aria-label="Breadcrumb">
            <Link to="/dashboard" className="cm-crumb-link">
              <span aria-hidden="true" className="cat-inline-flex">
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
            <span className="cm-crumb-sep">›</span>
            <span className="cm-crumb-inactive">Kho</span>
            <span className="cm-crumb-sep">›</span>
            <span className="cm-crumb-active">
              Danh sách thuốc
            </span>
          </nav>

          <h1 className="cat-lp-title">Thuốc</h1>
          <p className="cat-lp-subtitle">
            Quản lý danh mục thuốc và giá bán trong nhà thuốc.
          </p>
        </div>

        <button
          onClick={() => nav("/catalog/medicines/new")}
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
          Thêm thuốc
        </button>
      </div>

      {err && <div className="cat-lp-err">{err}</div>}

      <div className="med-lp-filters-row">
        {/* Reuse MedicineSearchBar but override container style inline if needed to fit row 
            However, MedicineSearchBar has its own msb-wrap. 
            For now, we place it directly. It will look like a card.
            To make it blend better, we might want to adjust later, but for now functionality > perfect pixel match of previous hacky overrides.
        */}
        <div className="cat-flex-1">
            <MedicineSearchBar
              q={q}
              setQ={setQ}
              onSearch={search}
              placeholder="Tìm theo tên thuốc, tên gốc hoặc mã thuốc..."
            />
        </div>

        {/* Quick Filters (Visual Only) */}
        <div className="cat-flex cat-gap-12">
          <select
            className="med-lp-select"
            defaultValue="allCategories"
            aria-label="Tất cả danh mục"
          >
            <option value="allCategories">Tất cả danh mục</option>
          </select>

          <select
            className="med-lp-select"
            defaultValue="allStatuses"
            aria-label="Tất cả trạng thái"
          >
            <option value="allStatuses">Tất cả trạng thái</option>
          </select>

          <button type="button" className="med-lp-icon-btn" aria-label="Bộ lọc khác">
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

      <div className="cat-lp-card">
        <div className="cat-overflow-x-auto">
          <table className="cat-lp-table">
            <thead>
              <tr className="cat-lp-thead-row">
                <th className="cat-lp-th">ID</th>
                <th className="cat-lp-th">Mã</th>
                <th className="cat-lp-th">Tên thuốc</th>
                <th className="cat-lp-th">Đơn vị</th>
                <th className="cat-lp-th">Cần đơn</th>
                <th className="cat-lp-th">Giá bán</th>
                <th className="cat-lp-th cat-text-right">
                  Thao tác
                </th>
              </tr>
            </thead>

            <tbody>
              {loading && (
                <tr>
                  <td className="cat-lp-td" colSpan={7}>
                    Đang tải...
                  </td>
                </tr>
              )}

              {!loading &&
                rows.map((m) => (
                  <tr key={m.id}>
                    <td className="cat-lp-td">#{m.id}</td>

                    <td className="cat-lp-td">
                      {m.code ? (
                        <span className="cat-lp-code-pill">{m.code}</span>
                      ) : (
                        <span className="cat-text-slate-400">—</span>
                      )}
                    </td>

                    <td className="cat-lp-td">
                      <div className="med-lp-name-cell">
                        <div className="med-lp-name">{m.name}</div>
                        <div className="med-lp-sub">
                          {m.genericName
                            ? `Tên gốc: ${m.genericName}`
                            : ""}
                        </div>
                      </div>
                    </td>

                    <td className="cat-lp-td">
                      {safeStr(m.unit).toLowerCase() === "vien"
                        ? "Viên"
                        : safeStr(m.unit)}
                    </td>

                    <td className="cat-lp-td">
                      <span
                        className={`med-lp-rx-pill ${
                          m.rx ? "med-lp-rx-yes" : "med-lp-rx-no"
                        }`}
                      >
                        {m.rx ? "CÓ" : "KHÔNG"}
                      </span>
                    </td>

                    <td className="cat-lp-td med-lp-price">
                      {money(m.salePrice)}
                    </td>

                    <td className="cat-lp-td cat-text-right">
                      <div className="cat-lp-actions">
                        <button
                          type="button"
                          className="med-lp-action-btn"
                          onClick={() => nav(`/catalog/medicines/${m.id}`)}
                        >
                          Xem
                        </button>

                        <button
                          type="button"
                          className="med-lp-action-btn"
                          onClick={() => nav(`/catalog/medicines/${m.id}/edit`)}
                        >
                          Sửa
                        </button>

                        <button
                          type="button"
                          className="med-lp-action-btn"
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
                  <td className="cat-lp-td" colSpan={7}>
                    Không có dữ liệu
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="cat-lp-footer">
          <div className="cat-lp-footer-left">
            Hiển thị {rows.length} kết quả
          </div>
          <div className="cat-lp-pager" aria-label="Phân trang">
            <button type="button" className="cat-lp-pager-btn" disabled>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <path d="M15 18 9 12l6-6" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"/>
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
            <button type="button" className="cat-lp-pager-btn">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <path d="M9 6l6 6-6 6" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
