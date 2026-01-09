import React from "react";
import "../../assets/styles/prescription.css";

export default function PrescriptionItemsTable({ items }) {
  const count = Array.isArray(items) ? items.length : 0;

  return (
    <section className="pit-card" aria-label="Danh sách thuốc">
      <header className="pit-header">
        <div className="pit-header-left">
          <div className="pit-icon" aria-hidden="true">
            ◐
          </div>
          <h3 className="pit-title">Danh sách thuốc</h3>
        </div>

        <div className="pit-badge">{count} Thuốc</div>
      </header>

      {count > 0 ? (
        <>
          <div className="pit-table-wrap">
            <table className="pit-table">
              <thead className="pit-thead">
                <tr>
                  <th className="pit-th" style={{ width: 70 }}>
                    #
                  </th>
                  <th className="pit-th">Mã thuốc</th>
                  <th className="pit-th" style={{ width: 130 }}>
                    Số lượng
                  </th>
                  <th className="pit-th col-dosage">Hướng dẫn sử dụng</th>
                </tr>
              </thead>

              <tbody>
                {items.map((it, idx) => {
                  const line = it.id ?? idx + 1;
                  const medId = it.medicineId ?? "-";
                  const qty = it.quantity ?? "-";
                  const dosage = it.dosageInstructions || "";

                  return (
                    <tr key={it.id || idx} className="rx-row">
                      <td className="pit-td pit-td-muted">{line}</td>

                      <td className="pit-td">
                        <a
                          href="#"
                          onClick={(e) => e.preventDefault()}
                          className="pit-code-link"
                        >
                          {String(medId).startsWith("MED-")
                            ? medId
                            : `MED-${medId}`}
                        </a>
                        <div className="pit-td-muted">
                          {it.medicineName || it.medicineDisplayName || ""}
                        </div>
                      </td>

                      <td className="pit-td">
                        <span className="pit-qty">{qty}</span>
                      </td>

                      <td className="pit-td">
                        <div className="pit-dosage">
                          {dosage ? dosage : "-"}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <footer className="pit-footer">
            <div className="pit-footer-text">
              Hiển thị tất cả {count} thuốc trong đơn này
            </div>

            <div className="pit-footer-actions">
              <button type="button" className="pit-ghost-btn">
                Đơn trước
              </button>
              <button type="button" className="pit-ghost-btn">
                Đơn sau
              </button>
            </div>
          </footer>
        </>
      ) : (
        <div className="pit-empty">
          <div className="pit-empty-icon" aria-hidden="true">
            💊
          </div>
          <h4 className="pit-empty-title">Chưa có thuốc nào</h4>
          <p className="pit-empty-desc">
            Đơn thuốc này chưa có mục nào. Vui lòng kiểm tra lại mã đơn hoặc
            thêm thủ công.
          </p>

          {/* UI-only: không thay đổi logic (không có handler trong component gốc) */}
          <button type="button" className="pit-primary-soft">
            <span className="pit-plus" aria-hidden="true">
              +
            </span>
            Thêm thuốc vào đơn
          </button>
        </div>
      )}
    </section>
  );
}

