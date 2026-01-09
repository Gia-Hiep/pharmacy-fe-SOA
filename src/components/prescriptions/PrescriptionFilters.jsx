import React, { useState } from "react";
import "../../assets/styles/prescription.css";

export default function PrescriptionFilters({ initial, onSearch }) {
  const [f, setF] = useState({
    q: initial?.q || "",
    status: initial?.status || "",
    phone: initial?.phone || "",
    dateFrom: initial?.dateFrom || "",
    dateTo: initial?.dateTo || "",
    createdBy: initial?.createdBy || "",
  });

  const submit = (e) => {
    e.preventDefault();
    const params = {};
    if (f.q) params.q = f.q;
    if (f.status) params.status = f.status;
    if (f.phone) params.phone = f.phone;
    if (f.dateFrom) params.dateFrom = f.dateFrom;
    if (f.dateTo) params.dateTo = f.dateTo;
    if (f.createdBy) params.createdBy = Number(f.createdBy);
    onSearch(params);
  };

  return (
    <form onSubmit={submit} className="pf-card" aria-label="Lọc đơn thuốc">
      {/* Row 1 */}
      <div className="pf-grid">
        {/* SEARCH QUERY */}
        <div className="pf-field">
          <div className="pf-label">Từ khóa</div>
          <div className="pf-input-wrap">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="pf-left-icon"
              aria-hidden="true"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="M20 20l-3.2-3.2" />
            </svg>
            <input
              className="pf-input"
              placeholder="Tìm theo mã đơn, tên bác sĩ, hoặc tên thuốc..."
              value={f.q}
              onChange={(e) => setF({ ...f, q: e.target.value })}
            />
          </div>
        </div>

        {/* STATUS */}
        <div className="pf-field">
          <div className="pf-label">Trạng thái</div>
          <div className="pf-select-wrap">
            <select
              className="pf-select"
              value={f.status}
              onChange={(e) => setF({ ...f, status: e.target.value })}
            >
              <option value="">Tất cả trạng thái</option>
              <option value="PENDING">PENDING</option>
              <option value="PROCESSING">PROCESSING</option>
              <option value="COMPLETED">COMPLETED</option>
              <option value="CANCELLED">CANCELLED</option>
            </select>
            <svg
              className="pf-select-chevron"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <path d="M6 9l6 6 6-6" />
            </svg>
          </div>
        </div>
      </div>

      {/* Row 2 */}
      <div className="pf-row2">
        {/* PATIENT PHONE */}
        <div className="pf-field">
          <div className="pf-label">Số điện thoại khách hàng</div>
          <div className="pf-input-wrap">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="pf-left-icon"
              aria-hidden="true"
            >
              <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1A19.5 19.5 0 0 1 3.2 10.8 19.8 19.8 0 0 1 .1 2.2 2 2 0 0 1 2.1 0h3a2 2 0 0 1 2 1.7c.2 1.2.5 2.4.9 3.5a2 2 0 0 1-.5 2.1L6.2 8.6a16 16 0 0 0 9.2 9.2l1.3-1.3a2 2 0 0 1 2.1-.5c1.1.4 2.3.7 3.5.9a2 2 0 0 1 1.7 2z" />
            </svg>
            <input
              className="pf-input"
              placeholder="+84 09xx xxx xxx"
              value={f.phone}
              onChange={(e) => setF({ ...f, phone: e.target.value })}
            />
          </div>
        </div>

        {/* DATE RANGE */}
        <div className="pf-field">
          <div className="pf-label">Khoảng ngày</div>
          <div className="pf-date-wrap">
            <input
              className="pf-date"
              type="date"
              value={f.dateFrom}
              onChange={(e) => setF({ ...f, dateFrom: e.target.value })}
            />
            <input
              className="pf-date"
              type="date"
              value={f.dateTo}
              onChange={(e) => setF({ ...f, dateTo: e.target.value })}
            />
          </div>
        </div>

        {/* CREATED BY */}
        <div className="pf-field">
          <div className="pf-label">Tạo bởi</div>
          <div className="pf-input-wrap">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="pf-left-icon"
              aria-hidden="true"
            >
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
              <circle cx="12" cy="7" r="4" />
            </svg>
            <input
              className="pf-input"
              placeholder="Tên nhân viên / ID"
              value={f.createdBy}
              onChange={(e) => setF({ ...f, createdBy: e.target.value })}
            />
          </div>
        </div>

        {/* ACTIONS */}
        <div className="pf-actions">
          {/* UI-only reset button (doesn't change existing behavior since it doesn't submit) */}
          <button
            type="button"
            className="pf-icon-btn"
            onClick={() =>
              setF({
                q: "",
                status: "",
                phone: "",
                dateFrom: "",
                dateTo: "",
                createdBy: "",
              })
            }
            aria-label="Đặt lại bộ lọc"
            title="Đặt lại bộ lọc"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              width="18"
              height="18"
              aria-hidden="true"
            >
              <path d="M21 12a9 9 0 1 1-3-6.7" />
              <path d="M21 3v7h-7" />
            </svg>
          </button>

          <button type="submit" className="pf-primary-btn">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              width="18"
              height="18"
              aria-hidden="true"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="M20 20l-3.2-3.2" />
            </svg>
            Tìm kiếm
          </button>
        </div>
      </div>
    </form>
  );
}

