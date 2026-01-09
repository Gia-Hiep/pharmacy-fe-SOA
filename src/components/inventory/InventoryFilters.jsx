import React from "react";
import "../../assets/styles/inventory.css";

export default function InventoryFilters({
  medicineId,
  setMedicineId,
  expBefore,
  setExpBefore,
  onlyAvailable,
  setOnlyAvailable,
  onApply,
  showExpBefore = true,
  showOnlyAvailable = true,
}) {
  const doReset = () => {
    setMedicineId("");
    setExpBefore("");
    setOnlyAvailable(false);
  };

  return (
    <section className="invfilter-card" aria-label="Lọc tồn kho">
      <div className="invfilter-header">
        <span className="invfilter-header-icon" aria-hidden="true">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <path
              d="M4 7h10M18 7h2M8 7v10M4 17h6M12 17h8"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
          </svg>
        </span>
        <p className="invfilter-header-text">LỌC TỒN KHO</p>
      </div>

      <div className="invfilter-body">
        <div className="invfilter-field">
          <div className="invfilter-label">Mã thuốc</div>
          <div className="invfilter-input-wrap">
            <span className="invfilter-prefix" aria-hidden="true">
              #
            </span>
            <input
              placeholder="VD: 40291"
              value={medicineId}
              onChange={(e) => setMedicineId(e.target.value)}
              className="invfilter-input"
            />
          </div>
        </div>

        {showExpBefore ? (
          <div className="invfilter-field">
            <div className="invfilter-date-row">
              <div className="invfilter-label">Hết hạn trước</div>

              <div className="invfilter-date-toggle" aria-hidden="true">
                Bật
                <span className="invfilter-switch">
                  <span className={expBefore ? "invfilter-knob invfilter-knob-on" : "invfilter-knob invfilter-knob-off"} />
                </span>
              </div>
            </div>

            <input
              type="date"
              value={expBefore}
              onChange={(e) => setExpBefore(e.target.value)}
              className="invfilter-date-input"
              placeholder="mm/dd/yyyy"
            />
          </div>
        ) : (
          <div />
        )}

        {showOnlyAvailable ? (
          <div className="invfilter-field">
            <div style={{ height: 22 }} />
            <div className="invfilter-checkbox-wrap">
              <input
                type="checkbox"
                checked={onlyAvailable}
                onChange={(e) => setOnlyAvailable(e.target.checked)}
                className="invfilter-checkbox"
                id="onlyAvailable"
              />
              <label htmlFor="onlyAvailable" className="invfilter-checkbox-label">
                Chỉ hiển thị tồn kho còn hàng
              </label>
            </div>
          </div>
        ) : (
          <div />
        )}

        <div className="invfilter-actions" style={{ display: "contents" }}>
          <button type="button" className="invfilter-reset-btn" onClick={doReset}>
            Đặt lại
          </button>

          <button type="button" onClick={onApply} className="invfilter-apply-btn">
            Áp dụng bộ lọc
          </button>
        </div>
      </div>
    </section>
  );
}
