import React, { useState } from "react";
import "../../assets/styles/sale.css";

export default function AddItemBox({ onAdd }) {
  const [medicineId, setMedicineId] = useState("");
  const [qty, setQty] = useState(1);

  const submit = (e) => {
    e.preventDefault();
    if (!medicineId) return;
    onAdd({ medicineId: Number(medicineId), qty: Number(qty) });
    setMedicineId("");
    setQty(1);
  };

  const dec = () => setQty((q) => Math.max(1, Number(q) - 1));
  const inc = () => setQty((q) => Math.max(1, Number(q) + 1));

  const isNarrow = typeof window !== "undefined" && window.innerWidth < 860;

  return (
    <section className="additem-wrap" aria-label="Thêm nhanh sản phẩm">
      <div className="additem-header">
        <div className="additem-header-left">
          <span className="additem-bolt-wrap" aria-hidden="true">
            <BoltIcon />
          </span>
          <h3 className="additem-title">Thêm nhanh sản phẩm</h3>
        </div>
        <div className="additem-shortcut">
          Phím tắt: Nhấn&nbsp;<b>Enter</b>&nbsp;để thêm
        </div>
      </div>

      <div className="additem-body">
        <form onSubmit={submit}>
          <div className={isNarrow ? "sales-flex sales-gap-14" : "additem-grid"}>
            <div className="sales-field">
              <label className="sales-label">Mã thuốc / Mã vạch</label>
              <div className="additem-control-wrap">
                <span className="additem-left-icon" aria-hidden="true">
                  <ScanIcon />
                </span>
                <input
                  value={medicineId}
                  onChange={(e) => setMedicineId(e.target.value)}
                  placeholder="Quét mã vạch hoặc nhập mã thuốc..."
                  className="additem-input additem-input-with-icon"
                />
              </div>
            </div>

            <div className="sales-field" style={isNarrow ? { width: 220 } : {}}>
              <label className="sales-label">Số lượng</label>
              <div className="additem-qty-box">
                <button
                  type="button"
                  className="additem-qty-btn"
                  onClick={dec}
                  aria-label="Giảm số lượng"
                >
                  −
                </button>

                <input
                  type="number"
                  min={1}
                  value={qty}
                  onChange={(e) => setQty(e.target.value)}
                  className="additem-qty-input"
                  aria-label="Số lượng"
                />

                <button
                  type="button"
                  className="additem-qty-btn"
                  onClick={inc}
                  aria-label="Tăng số lượng"
                >
                  +
                </button>
              </div>
            </div>

            <button type="submit" className="additem-primary-btn" aria-label="Thêm sản phẩm">
              <CartIcon />
              Thêm sản phẩm
            </button>
          </div>

          <div className="sales-helper-text sales-mt-12">
            <InfoDotIcon />
            <span>
              Nhập mã thuốc và số lượng. Hệ thống sẽ tự động tìm kiếm thuốc
              trong kho.
            </span>
          </div>
        </form>
      </div>
    </section>
  );
}

/* ===== Icons (UI-only) ===== */
function BoltIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M13 2 3 14h8l-1 8 10-12h-8l1-8Z"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ScanIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M7 3H5a2 2 0 0 0-2 2v2M17 3h2a2 2 0 0 1 2 2v2M7 21H5a2 2 0 0 1-2-2v-2M17 21h2a2 2 0 0 0 2-2v-2"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M8 12h8"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M4 12h1M19 12h1"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function CartIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M6 6h15l-1.5 9h-12L6 6Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M6 6 5.2 3H3"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M9 21a1 1 0 1 0 0-2 1 1 0 0 0 0 2ZM18 21a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z"
        fill="currentColor"
      />
      <path
        d="M12 8v6M9 11h6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function InfoDotIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M12 17v-6"
        stroke="#64748B"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M12 7h.01"
        stroke="#64748B"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
        stroke="#CBD5E1"
        strokeWidth="2.2"
      />
    </svg>
  );
}
