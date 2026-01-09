import React, { useState } from "react";
import "../../assets/styles/inventory.css";

export default function LotActionForm({ title, onSubmit }) {
  const [lotId, setLotId] = useState("");
  const [qty, setQty] = useState("");
  const [note, setNote] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    await onSubmit({
      lotId: lotId ? Number(lotId) : null,
      qty: qty === "" ? null : Number(qty),
      note: note || null,
    });
  };

  const stepQty = (delta) => {
    const current = qty === "" ? 0 : Number(qty);
    const next = (Number.isNaN(current) ? 0 : current) + delta;
    setQty(String(next));
  };

  return (
    <section className="lotform-card" aria-label={title || "Biểu mẫu thao tác lô hàng"}>
      <div className="lotform-header">
        <h3 className="lotform-title">{title}</h3>
        <span className="lotform-pill">Bản ghi mới</span>
      </div>
      <div className="inv-divider" />

      <form onSubmit={submit} className="lotform-body">
        <div className="lotform-field">
          <div className="lotform-label-row">
            <div className="lotform-label">Mã lô hàng</div>
          </div>

          <div className="lotform-input-wrap">
            <span className="lotform-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none">
                <path
                  d="M4 4h6v6H4V4Zm10 0h6v6h-6V4ZM4 14h6v6H4v-6Zm10 10v-4h4v4h-4Zm4-6h2v-2h-2v2Zm-6 2h2v-2h-2v2Zm0-6h4v4h-4v-4Z"
                  fill="currentColor"
                  opacity="0.9"
                />
              </svg>
            </span>
            <input
              placeholder="Nhập mã lô"
              value={lotId}
              onChange={(e) => setLotId(e.target.value)}
              className="lotform-input"
              inputMode="numeric"
            />
          </div>
        </div>

        <div className="lotform-field">
          <div className="lotform-label-row">
            <div className="lotform-label">Loại thao tác</div>
          </div>

          <div className="lotform-input-wrap">
            <span className="lotform-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none">
                <path
                  d="M12 3l7 12H5l7-12Z"
                  fill="currentColor"
                  opacity="0.35"
                />
                <path
                  d="M7 19a5 5 0 0 0 10 0c0-2.4-2.2-4.9-5-8-2.8 3.1-5 5.6-5 8Z"
                  fill="currentColor"
                  opacity="0.75"
                />
              </svg>
            </span>
            <select className={qty === "" ? "lotform-select lotform-select-placeholder" : "lotform-select"} defaultValue="">
              <option value="" disabled>
                Chọn thao tác...
              </option>
              <option value="ADJUST">Điều chỉnh</option>
              <option value="WASTE">Hủy hàng</option>
              <option value="RECEIVE">Nhập hàng</option>
            </select>
            <span
              className="lotform-icon"
              style={{ marginLeft: "auto" }}
              aria-hidden="true"
            >
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none">
                <path
                  d="M7 10l5 5 5-5"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          </div>
        </div>

        <div className="lotform-field">
          <div className="lotform-label-row">
            <div className="lotform-label">Số lượng</div>
            <div className="lotform-hint">(Đơn vị)</div>
          </div>

          <div className="lotform-qty-wrap">
            <div className="lotform-qty-left">
              <span className="lotform-qty-prefix" aria-hidden="true">
                #
              </span>
              <input
                placeholder="0"
                type="number"
                value={qty}
                onChange={(e) => setQty(e.target.value)}
                className="lotform-qty-input"
              />
            </div>

            <div className="lotform-qty-btns" aria-hidden="false">
              <button
                type="button"
                onClick={() => stepQty(-1)}
                className="lotform-qty-btn"
                aria-label="Giảm số lượng"
              >
                −
              </button>
              <button
                type="button"
                onClick={() => stepQty(1)}
                className="lotform-qty-btn"
                aria-label="Tăng số lượng"
              >
                +
              </button>
            </div>
          </div>

          <div className="lotform-helper">
            Số dương để thêm, số âm để giảm.
          </div>
        </div>

        <div className="lotform-field">
          <div className="lotform-label-row">
            <div className="lotform-label">Ghi chú</div>
            <div className="lotform-hint">(Tùy chọn)</div>
          </div>

          <textarea
            placeholder="Lý do điều chỉnh, thông tin lô hàng, v.v..."
            value={note}
            onChange={(e) => setNote(e.target.value)}
            className="lotform-textarea"
          />
        </div>

        <div className="lotform-footer">
          <button
            type="button"
            onClick={() => {
              setLotId("");
              setQty("");
              setNote("");
            }}
            className="lotform-btn"
          >
            Hủy
          </button>

          <button type="submit" className="lotform-btn-primary">
            <span className="lotform-check-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none">
                <path
                  d="M20 6L9 17l-5-5"
                  stroke="currentColor"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
            Xác nhận
          </button>
        </div>
      </form>
    </section>
  );
}
