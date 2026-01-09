import React, { useState } from "react";
import "../../assets/styles/prescription.css";

export default function AddPrescriptionItemBox({ onAdd }) {
  const [medicineId, setMedicineId] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [dosageInstructions, setDosageInstructions] = useState("");

  const submit = (e) => {
    e.preventDefault();
    if (!medicineId) return;
    onAdd({
      medicineId: Number(medicineId),
      quantity: Number(quantity),
      dosageInstructions: dosageInstructions || null,
    });
    setMedicineId("");
    setQuantity(1);
    setDosageInstructions("");
  };

  return (
    <section className="aib-card" aria-label="Thêm thuốc vào đơn">
      <header className="aib-header">
        <div className="aib-header-left">
          <div className="aib-icon" aria-hidden="true">
            🧾
          </div>
          <div className="aib-title-wrap">
            <h3 className="aib-title">Thêm thuốc vào đơn</h3>
            <p className="aib-subtitle">
              Thêm mới cho Đơn thuốc <b>#RX-2023-891</b>
            </p>
          </div>
        </div>

        <div className="aib-status">
          <span className="aib-dot" aria-hidden="true" />
          Hệ thống trực tuyến
        </div>
      </header>

      <form onSubmit={submit} className="aib-body">
        <div className="aib-grid">
          {/* Medicine */}
          <div className="aib-field">
            <div className="aib-label-row">
              <span className="aib-label">Mã / Tên thuốc</span>
              <span className="aib-req" aria-hidden="true">
                *
              </span>
            </div>

            <div className="aib-input-wrap">
              <span className="aib-left-icon" aria-hidden="true">
                🔎
              </span>

              <input
                className="aib-input"
                placeholder="Tìm theo tên hoặc mã (vd: MED-001)"
                value={medicineId}
                onChange={(e) => setMedicineId(e.target.value)}
              />

              {/* purely decorative (does not change logic) */}
              <button
                type="button"
                className="aib-right-icon-btn"
                aria-label="Quét mã"
                title="Quét mã"
                onClick={() => {}}
              >
                ⌁
              </button>
            </div>
          </div>

          {/* Qty */}
          <div className="aib-field">
            <div className="aib-label-row">
              <span className="aib-label">Số lượng</span>
              <span className="aib-req" aria-hidden="true">
                *
              </span>
            </div>
            <input
              className="aib-qty-input"
              type="number"
              min={1}
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
            />
          </div>

          {/* Dosage */}
          <div className="aib-field">
            <div className="aib-label-row">
              <span className="aib-label">Hướng dẫn sử dụng</span>
              <span className="aib-opt">(Tùy chọn)</span>
            </div>

            <div className="aib-input-wrap">
              <input
                className="aib-dosage-input"
                placeholder="vd: 2 lần/ngày sau ăn"
                value={dosageInstructions}
                onChange={(e) => setDosageInstructions(e.target.value)}
              />
              {/* decorative */}
              <button
                type="button"
                className="aib-right-icon-btn"
                aria-label="Sửa liều dùng"
                title="Sửa"
                onClick={() => {}}
              >
                ✎
              </button>
            </div>
          </div>

          {/* Button */}
          <div className="aib-btn-wrap">
            <button type="submit" className="aib-primary-btn">
              <span className="aib-plus" aria-hidden="true">
                +
              </span>
              Thêm thuốc
            </button>
          </div>
        </div>

        <div className="aib-divider" />

        <div className="aib-footer">
          <div className="aib-hint">
            <span className="aib-hint-icon" aria-hidden="true">
              i
            </span>
            Nhập mã thuốc, số lượng, và hướng dẫn dùng (nếu có).
          </div>
          <div className="aib-meta">Số mục trong danh sách: 0</div>
        </div>
      </form>
    </section>
  );
}

