import React, { useEffect, useMemo, useState } from "react";
import { purchaseApi } from "../../api/purchaseApi";
import { supplierApi } from "../../api/supplierApi";
import { useNavigate } from "react-router-dom";
import "../../assets/styles/purchase.css";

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
    <div className="pur-page wide">
      {/* Breadcrumb (visual only) */}
      <nav className="pur-breadcrumb" aria-label="Breadcrumb">
        <a
          href="#"
          className="pur-crumb-link"
          onClick={(e) => e.preventDefault()}
        >
          Trang chủ
        </a>
        <span className="pur-crumb-sep">›</span>
        <span className="pur-crumb-current">
          Phiếu nhập
        </span>
      </nav>

      {/* Header row */}
      <div className="plist-header-row">
        <h1 className="plist-title">Phiếu nhập</h1>

        <button
          type="button"
          className="plist-top-btn"
          onClick={() => nav("/purchase/purchases/new")}
        >
          <span className="plist-plus-circle" aria-hidden="true">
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
      <section className="plist-filter-card" aria-label="Filters">
        <div className="plist-field">
          <div className="plist-label">Tìm kiếm</div>
          <div className="plist-input-wrap">
            <span className="plist-icon-left" aria-hidden="true">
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
              className="plist-input"
              onChange={() => {}}
              value={""}
              aria-label="Search (UI only)"
            />
          </div>
        </div>

        <div className="plist-field">
          <div className="plist-label">Nhà cung cấp</div>
          <div className="plist-input-wrap">
            <select
              value={filter.supplierId}
              onChange={(e) =>
                setFilter({ ...filter, supplierId: e.target.value })
              }
              className="plist-select"
              aria-label="Supplier"
            >
              <option value="">Tất cả nhà cung cấp</option>
              {suppliers.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name} (#{s.id})
                </option>
              ))}
            </select>
            <span className="plist-chevron" aria-hidden="true">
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

        <div className="plist-field">
          <div className="plist-label">Trạng thái</div>
          <div className="plist-input-wrap">
            <select
              value={filter.status}
              onChange={(e) => setFilter({ ...filter, status: e.target.value })}
              className="plist-select"
              aria-label="Status"
            >
              <option value="">Tất cả trạng thái</option>
              <option value="DRAFT">DRAFT</option>
              <option value="RECEIVED">RECEIVED</option>
              <option value="CANCELLED">CANCELLED</option>
            </select>
            <span className="plist-chevron" aria-hidden="true">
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

        <button type="button" className="plist-apply-btn" onClick={load}>
          Áp dụng
        </button>
      </section>

      {err && <div className="plist-err">{err}</div>}

      {/* Table */}
      <section className="plist-table-card" aria-label="Purchase orders">
        <div className="plist-responsive-wrap">
          <table className="plist-table">
            <thead className="plist-thead">
              <tr>
                <th className="plist-th">ID</th>
                <th className="plist-th">Mã phiếu</th>
                <th className="plist-th">Nhà cung cấp</th>
                <th className="plist-th">Ngày tạo</th>
                <th className="plist-th">Trạng thái</th>
                <th className="plist-th">Tổng tiền</th>
                <th className="plist-th" style={{ textAlign: "right" }}>Thao tác</th>
              </tr>
            </thead>

            <tbody>
              {rows.map((p) => {
                const sup = supplierById.get(String(p.supplierId));
                const supName = sup?.name || `#${p.supplierId}`;
                const av = supplierAvatar(supName);

                return (
                  <tr key={p.id}>
                    <td className="plist-td">
                      <span className="plist-muted">#{p.id}</span>
                    </td>

                    <td className="plist-td">{p.code}</td>

                    <td className="plist-td">
                      <div className="plist-supplier-cell">
                        <span className="plist-avatar" style={{ background: av.bg }} aria-hidden="true">
                          {av.letter}
                        </span>
                        <span>{supName}</span>
                      </div>
                    </td>

                    <td className="plist-td">
                      {/* backend may not provide createdAt; keep safe and UI-only */}
                      <span className="plist-muted">{p.createdAt || "-"}</span>
                    </td>

                    <td className="plist-td">
                      <span className={`plist-status-pill ${p.status ? p.status.toLowerCase() : 'default'}`}>
                        {p.status}
                      </span>
                    </td>

                    <td className="plist-td plist-total">
                      {formatTotal(p.total)}
                    </td>

                    <td className="plist-td plist-actions-cell">
                      <button
                        type="button"
                        className="plist-icon-btn"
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
                  <td colSpan={7} className="plist-td" style={{ color: "#64748B" }}>
                    Chưa có dữ liệu.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Footer (visual pager like mock; non-functional) */}
        <div className="plist-table-footer">
          <div>
            Hiển thị 1 đến {Math.min(rows.length || 0, 5)} trong {rows.length || 0}{" "}
            kết quả
          </div>

          <div className="plist-pager" aria-label="Pagination (UI only)">
            <button type="button" className="plist-pager-ghost" disabled>
              Trước
            </button>
            <button
              type="button"
              className="plist-pager-btn active"
              onClick={() => {}}
            >
              1
            </button>
            <button
              type="button"
              className="plist-pager-btn"
              onClick={() => {}}
            >
              2
            </button>
            <button
              type="button"
              className="plist-pager-btn"
              onClick={() => {}}
            >
              3
            </button>
            <span style={{ padding: "0 6px", fontWeight: 900 }}>…</span>
            <button
              type="button"
              className="plist-pager-btn"
              onClick={() => {}}
            >
              8
            </button>
            <button type="button" className="plist-pager-ghost" onClick={() => {}}>
              Sau
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
