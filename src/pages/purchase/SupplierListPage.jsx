import React, { useEffect, useState } from "react";
import { supplierApi } from "../../api/supplierApi";
import { useNavigate } from "react-router-dom";
import "../../assets/styles/purchase.css";

export default function SupplierListPage() {
  const nav = useNavigate();
  const [rows, setRows] = useState([]);
  const [err, setErr] = useState("");

  const load = async () => {
    setErr("");
    try {
      setRows(await supplierApi.list());
    } catch (e) {
      setErr(
        e?.response?.data?.message || e?.message || "Tải danh sách nhà cung cấp thất bại"
      );
    }
  };

  useEffect(() => {
    (async () => {
      await load();
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // UI-only: show a search box like the mock (does NOT filter data to avoid logic changes)
  const [searchUi, setSearchUi] = useState("");

  const total = rows.length;
  const showFrom = total === 0 ? 0 : 1;
  const showTo = Math.min(total, 5); // UI-only pagination display like the mock

  // UI-only helpers (best-effort if API doesn’t have these fields)
  const getStatus = (s) => {
    if (typeof s?.status === "string") return s.status;
    return "Hoạt động";
  };
  const isActive = (s) => {
    const st = String(getStatus(s)).toLowerCase();
    return st.includes("hoat") || st.includes("active") || st === "true";
  };

  const getAddress = (s) => s?.address || s?.addr || s?.location || ""; // show only if you already have it from API

  return (
    <div className="pur-page">
      {/* Breadcrumb */}
      <div className="pur-breadcrumb">
        <span className="pur-crumb-link">Trang chủ</span>
        <span className="pur-crumb-sep">/</span>
        <span className="pur-crumb-link">Nhập hàng</span>
        <span className="pur-crumb-sep">/</span>
        <span className="pur-crumb-current">Nhà cung cấp</span>
      </div>

      {/* Title */}
      <h1 className="sc-title">Nhà cung cấp</h1>
      <p className="sc-subtitle">
        Quản lý danh sách và thông tin liên hệ nhà cung cấp dược phẩm
      </p>

      {/* Toolbar */}
      <div className="sl-toolbar">
        <div className="sl-search-wrap">
          <span className="sl-search-icon" aria-hidden="true">
            <SearchIcon />
          </span>
          <input
            placeholder="Tìm kiếm theo tên, mã, SĐT..."
            value={searchUi}
            onChange={(e) => setSearchUi(e.target.value)}
            className="sl-search-input"
            aria-label="Search suppliers (UI only)"
          />
        </div>

        <div className="sl-tools-right">
          <button
            type="button"
            className="sl-icon-btn"
            onClick={load}
            title="Tải lại"
            aria-label="Tải lại"
          >
            <ReloadIcon />
          </button>
          <button
            type="button"
            className="sl-icon-btn"
            title="Bộ lọc"
            aria-label="Bộ lọc (chỉ xem)"
            onClick={() => {
              // UI-only
              // eslint-disable-next-line no-alert
              alert("Giao diện bộ lọc (chỉ xem).");
            }}
          >
            <FilterIcon />
          </button>

          <button
            type="button"
            className="sl-btn-primary"
            onClick={() => nav("/purchase/suppliers/new")}
          >
            <PlusIcon />
            Thêm NCC
          </button>
        </div>
      </div>

      {err && <div className="sl-err-banner">{err}</div>}

      {/* Table card */}
      <section className="sl-table-card" aria-label="Suppliers table">
        <table className="sl-table">
          <thead className="sl-thead">
            <tr>
              <th className="sl-th">#</th>
              <th className="sl-th">Mã NCC</th>
              <th className="sl-th">Tên nhà cung cấp</th>
              <th className="sl-th">Số điện thoại</th>
              <th className="sl-th">Trạng thái</th>
              <th className="sl-th" style={{ textAlign: "right" }}>Thao tác</th>
            </tr>
          </thead>

          <tbody>
            {rows.map((s, idx) => {
              const st = getStatus(s);
              const active = isActive(s);
              const address = getAddress(s);

              return (
                <tr key={s.id}>
                  <td className="sl-td" style={{ width: 60, color: "#334155" }}>
                    {idx + 1}
                  </td>

                  <td className="sl-td" style={{ width: 140 }}>
                    <span className="sl-code-pill">
                      {s.code || `SUP${s.id}`}
                    </span>
                  </td>

                  <td className="sl-td">
                    <div className="sl-name-cell">
                      <div className="sl-supplier-name">{s.name}</div>
                      {!!address && (
                        <div className="sl-supplier-meta">{address}</div>
                      )}
                    </div>
                  </td>

                  <td className="sl-td" style={{ width: 200, color: "#334155" }}>
                    {s.phone}
                  </td>

                  <td className="sl-td" style={{ width: 160 }}>
                    <span className={`sl-status-pill ${active ? "active" : ""}`}>
                      {st}
                    </span>
                  </td>

                  <td className="sl-td" style={{ width: 110, textAlign: "right" }}>
                    {/* UI only action placeholder to match layout */}
                    <button
                      type="button"
                      style={{
                        border: "none",
                        background: "transparent",
                        cursor: "pointer",
                        color: "#94A3B8",
                      }}
                      aria-label="Xem (chỉ xem)"
                      title="Xem (chỉ xem)"
                      onClick={() => {
                        // UI-only: don’t change routing/behavior
                        // eslint-disable-next-line no-alert
                        alert("Chưa có trang chi tiết NCC trong page này.");
                      }}
                    >
                      <EyeIcon />
                    </button>
                  </td>
                </tr>
              );
            })}

            {rows.length === 0 && (
              <tr>
                <td colSpan={6} className="sl-td" style={{ color: "#64748B" }}>
                  Chưa có dữ liệu.
                </td>
              </tr>
            )}
          </tbody>
        </table>

        {/* Footer / pagination (UI only) */}
        <div className="sl-footer">
          <div>
            Hiển thị {showFrom}-{showTo} trong tổng số {total} nhà cung cấp
          </div>

          <div className="sl-pager">
            <button type="button" className="sl-page-link" disabled>
              Trước
            </button>
            <button type="button" className="sl-page-btn active">
              1
            </button>
            <button type="button" className="sl-page-btn">
              2
            </button>
            <button type="button" className="sl-page-btn">
              3
            </button>
            <span style={{ color: "#94A3B8", fontWeight: 900 }}>…</span>
            <button type="button" className="sl-page-link" disabled>
              Sau
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

/* ===== UI-only icons ===== */
function SearchIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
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
  );
}
function ReloadIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M20 12a8 8 0 1 1-2.34-5.66"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M20 4v6h-6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
function FilterIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M4 6h16M7 12h10M10 18h4"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
function PlusIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M12 5v14M5 12h14"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    </svg>
  );
}
function EyeIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M2.5 12s3.5-7 9.5-7 9.5 7 9.5 7-3.5 7-9.5 7-9.5-7-9.5-7Z"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path
        d="M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z"
        stroke="currentColor"
        strokeWidth="2"
      />
    </svg>
  );
}
