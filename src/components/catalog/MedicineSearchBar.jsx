import React from "react";
import "../../assets/styles/catalog.css";

export default function MedicineSearchBar({
  q,
  setQ,
  onSearch,
  placeholder = "Tìm theo tên thuốc, mã thuốc, hoặc hoạt chất...",
}) {
  return (
    <section className="msb-wrap" aria-label="Tìm kiếm tồn kho thuốc">
      <div className="msb-row">
        <div className="msb-input-shell">
          <span className="msb-icon" aria-hidden="true">
            {/* search icon */}
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path
                d="M10.5 18a7.5 7.5 0 1 1 0-15 7.5 7.5 0 0 1 0 15Z"
                stroke="currentColor"
                strokeWidth="2"
              />
              <path
                d="M21 21l-4.35-4.35"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </span>

          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder={placeholder}
            className="msb-input"
            onKeyDown={(e) => {
              if (e.key === "Enter") onSearch?.();
            }}
            aria-label="Tìm thuốc"
          />

          <span
            className="msb-hint-pill"
            aria-hidden="true"
            title="Nhấn Enter"
          >
            Nhấn ↵
          </span>
        </div>

        <button
          type="button"
          onClick={onSearch}
          className="msb-btn"
        >
          Tìm tồn kho
        </button>
      </div>
    </section>
  );
}
