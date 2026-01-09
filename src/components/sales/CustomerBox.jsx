import React, { useState } from "react";
import "../../assets/styles/sale.css";

export default function CustomerBox({ form, setForm }) {
  const doReset = () => {
    setForm({
      ...form,
      customerPhone: "",
      customerName: "",
    });
  };

  return (
    <section className="customer-card" aria-label="Khách hàng (tùy chọn)">
      <header className="customer-header">
        <div className="sales-flex sales-gap-10" style={{ alignItems: "center" }}>
          <span className="customer-icon-wrap" aria-hidden="true">
            <CustomerIcon />
          </span>

          <div className="customer-title-wrap">
            <div className="customer-title">Khách hàng</div>
            <div className="customer-optional">(TÙY CHỌN)</div>
          </div>
        </div>

        <div className="customer-pill">Hệ thống POS</div>
      </header>

      <div className="customer-body">
        {/* Phone */}
        <div className="sales-field" style={{ marginBottom: 14 }}>
          <div className="sales-flex-between">
            <label className="sales-label">Số điện thoại</label>
          </div>

          <div className="customer-control-wrap">
            <span className="additem-left-icon" aria-hidden="true">
              <PhoneIcon />
            </span>

            <input
              placeholder="0912..."
              value={form.customerPhone || ""}
              onChange={(e) =>
                setForm({ ...form, customerPhone: e.target.value })
              }
              className="customer-input"
              inputMode="tel"
            />

            {/* purely UI icon button (no behavior change) */}
            <span
              className="customer-right-icon-btn"
              aria-hidden="true"
              title="Tìm kiếm"
            >
              <SearchIcon />
            </span>
          </div>

          <div className="customer-helper">
            <span className="customer-helper-dot" aria-hidden="true">
              i
            </span>
            <span>Nếu chưa có khách hàng, chỉ cần nhập số điện thoại</span>
          </div>
        </div>

        {/* Name */}
        <div className="sales-field">
          <div className="sales-flex-between">
            <label className="sales-label">Tên khách hàng</label>
            <span className="customer-new-pill">
              <DotIcon />
              KHÁCH MỚI
            </span>
          </div>

          <div className="customer-control-wrap">
            <span className="additem-left-icon" aria-hidden="true">
              <IdIcon />
            </span>

            <input
              placeholder="Nhập họ tên (nếu khách mới)"
              value={form.customerName || ""}
              onChange={(e) => setForm({ ...form, customerName: e.target.value })}
              className="sales-input"
              style={{ paddingLeft: "40px" }}
            />
          </div>
        </div>
      </div>

      <footer className="customer-footer">
        <button type="button" className="customer-reset-btn" onClick={doReset}>
          <ResetIcon />
          Đặt lại
        </button>
      </footer>
    </section>
  );
}

/* ===== Icons (UI-only) ===== */
function CustomerIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M16 21v-1.2c0-1.4-1.8-2.6-4-2.6s-4 1.2-4 2.6V21"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M12 12.3a3.7 3.7 0 1 0 0-7.4 3.7 3.7 0 0 0 0 7.4Z"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path
        d="M19.5 8.8a2.3 2.3 0 1 0 0-4.6 2.3 2.3 0 0 0 0 4.6Z"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path
        d="M22 21v-1c0-1.2-1.1-2.1-2.6-2.4"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M8 2h8a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Z"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path
        d="M11 19h2"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function SearchIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M10.5 18a7.5 7.5 0 1 0 0-15 7.5 7.5 0 0 0 0 15Z"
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

function IdIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M4 7a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7Z"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path
        d="M9 12a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path
        d="M7.5 16.5c.6-1.5 2-2.5 3.5-2.5s2.9 1 3.5 2.5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M14.5 9h4"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M14.5 13h4"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function DotIcon() {
  return (
    <span
      aria-hidden="true"
      style={{
        width: 6,
        height: 6,
        borderRadius: 999,
        background: "#2563EB",
        display: "inline-block",
      }}
    />
  );
}

function ResetIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M20 12a8 8 0 1 1-2.3-5.7"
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
