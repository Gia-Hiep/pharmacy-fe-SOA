import React, { useState } from "react";
import { purchaseApi } from "../../api/purchaseApi";
import "../../assets/styles/purchase.css";

export default function PurchaseItemsTable({ purchase, items, onRun }) {
  const [form, setForm] = useState({
    medicineId: "",
    lotNumber: "",
    expiryDate: "",
    importPrice: "",
    qty: "",
  });

  const canEdit = purchase.status === "DRAFT";

  const add = async (e) => {
    e.preventDefault();
    await onRun(
      () =>
        purchaseApi.addItem(purchase.id, {
          medicineId: Number(form.medicineId),
          lotNumber: form.lotNumber,
          expiryDate: form.expiryDate, // YYYY-MM-DD
          importPrice: Number(form.importPrice),
          qty: Number(form.qty),
        }),
      "Đã thêm item"
    );

    setForm({
      medicineId: "",
      lotNumber: "",
      expiryDate: "",
      importPrice: "",
      qty: "",
    });
  };

  const update = async (itemId) => {
    const newQty = prompt("Số lượng mới?");
    if (newQty == null) return;
    await onRun(
      () =>
        purchaseApi.updateItem(purchase.id, itemId, { qty: Number(newQty) }),
      "Đã cập nhật item"
    );
  };

  const del = async (itemId) => {
    if (!window.confirm("Xóa item?")) return;
    await onRun(
      () => purchaseApi.deleteItem(purchase.id, itemId),
      "Đã xóa item"
    );
  };

  const prettyItemId = (id) => (id != null ? `#${id}` : "");

  return (
    <section className="pit-wrap" aria-label="Danh sách item">
      <header className="pit-head">
        <div className="pit-title-wrap">
          <h3 className="pit-title">Danh sách item</h3>
          <p className="pit-subtitle">
            Quản lý chi tiết phiếu nhập và nhập kho.
          </p>
        </div>

        <div
          className="pit-status-pill"
          title={`Trạng thái phiếu nhập: ${purchase.status}`}
        >
          <span className="pit-status-dot" />
          {purchase.status || "—"}
        </div>
      </header>

      <div className="pit-body">
        {!canEdit && (
          <div className="pit-warn" role="alert">
            <div className="pit-warn-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none">
                <path
                  d="M12 9v5"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
                <path
                  d="M12 17h.01"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
                <path
                  d="M10.3 4.5a2 2 0 0 1 3.4 0L22 19.2a2 2 0 0 1-1.7 3H3.7a2 2 0 0 1-1.7-3L10.3 4.5Z"
                  fill="currentColor"
                  opacity="0.15"
                />
              </svg>
            </div>
            <div>
              <p className="pit-warn-title">Bị giới hạn chỉnh sửa</p>
              <p className="pit-warn-text">
                Chỉ sửa được khi DRAFT (Items can only be edited when status is
                DRAFT).
              </p>
            </div>
          </div>
        )}

        <div className="pit-table-card">
          <table className="pit-table">
            <thead>
              <tr>
                <th className="pit-th">Mã item</th>
                <th className="pit-th">Mã thuốc</th>
                <th className="pit-th">Số lô</th>
                <th className="pit-th">Ngày hết hạn</th>
                <th className="pit-th">Giá nhập</th>
                <th className="pit-th">Số lượng</th>
                <th className="pit-th pit-th-right">Thao tác</th>
              </tr>
            </thead>
            <tbody>
              {items.map((it) => (
                <tr key={it.id}>
                  <td className="pit-td pit-text-slate">
                    {prettyItemId(it.id)}
                  </td>

                  <td className="pit-td">{it.medicineId}</td>

                  <td className="pit-td pit-text-dark">{it.lotNumber}</td>

                  <td className="pit-td">
                    <span
                      style={{
                        display: "inline-flex",
                        gap: 10,
                        alignItems: "center",
                      }}
                    >
                      <span aria-hidden="true" style={{ color: "#94A3B8" }}>
                        <svg
                          viewBox="0 0 24 24"
                          width="18"
                          height="18"
                          fill="none"
                        >
                          <path
                            d="M7 3v3M17 3v3"
                            stroke="currentColor"
                            strokeWidth="2.2"
                            strokeLinecap="round"
                          />
                          <path
                            d="M4 7h16"
                            stroke="currentColor"
                            strokeWidth="2.2"
                            strokeLinecap="round"
                          />
                          <path
                            d="M6 21h12a2 2 0 0 0 2-2V7H4v12a2 2 0 0 0 2 2Z"
                            stroke="currentColor"
                            strokeWidth="2.2"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </span>
                      {it.expiryDate || <span className="pit-muted">—</span>}
                    </span>
                  </td>

                  <td className="pit-td">
                    {it.importPrice != null
                      ? `$${Number(it.importPrice).toFixed(2)}`
                      : "—"}
                  </td>

                  <td className="pit-td">
                    <span className="pit-qty-pill">{it.qty}</span>
                  </td>

                  <td className="pit-td pit-td-right">
                    <span className="pit-actions-wrap">
                      <button
                        type="button"
                        disabled={!canEdit}
                        onClick={() => update(it.id)}
                        className={`pit-icon-btn blue`}
                        title="Sửa số lượng"
                        aria-label="Sửa số lượng"
                      >
                        <svg
                          viewBox="0 0 24 24"
                          width="18"
                          height="18"
                          fill="none"
                        >
                          <path
                            d="M4 20h4l10.5-10.5a2 2 0 0 0 0-2.8l-1.2-1.2a2 2 0 0 0-2.8 0L4 16v4Z"
                            stroke="currentColor"
                            strokeWidth="2.2"
                            strokeLinejoin="round"
                          />
                          <path
                            d="M13 6l5 5"
                            stroke="currentColor"
                            strokeWidth="2.2"
                            strokeLinecap="round"
                          />
                        </svg>
                      </button>

                      <button
                        type="button"
                        disabled={!canEdit}
                        onClick={() => del(it.id)}
                        className={`pit-icon-btn red`}
                        title="Xóa item"
                        aria-label="Xóa item"
                      >
                        <svg
                          viewBox="0 0 24 24"
                          width="18"
                          height="18"
                          fill="none"
                        >
                          <path
                            d="M9 3h6l1 2h4v3H4V5h4l1-2Z"
                            stroke="currentColor"
                            strokeWidth="2.2"
                            strokeLinejoin="round"
                          />
                          <path
                            d="M6 8h12v13H6z"
                            stroke="currentColor"
                            strokeWidth="2.2"
                            strokeLinejoin="round"
                          />
                          <path
                            d="M10 12v6M14 12v6"
                            stroke="currentColor"
                            strokeWidth="2.2"
                            strokeLinecap="round"
                          />
                        </svg>
                      </button>
                    </span>
                  </td>
                </tr>
              ))}

              {items.length === 0 && (
                <tr>
                  <td colSpan={7} className="pit-td pit-muted">
                    Chưa có item.
                  </td>
                </tr>
              )}
            </tbody>
          </table>

          <div className="pit-footer-row">Hiển thị {items.length} item</div>
        </div>

        <div className="pit-add-head">
          <span className="pit-plus" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="14" height="14" fill="none">
              <path
                d="M12 5v14M5 12h14"
                stroke="currentColor"
                strokeWidth="2.6"
                strokeLinecap="round"
              />
            </svg>
          </span>
          Thêm item mới
        </div>

        <form onSubmit={add} className="pit-form-card">
          <div className="pit-grid">
            <div className="pit-field">
              <div className="pit-label">
                Mã thuốc <span className="pit-star">*</span>
              </div>
              <div className="pit-control-wrap">
                <span className="pit-control-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="none">
                    <path
                      d="m21 21-4.3-4.3"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                    />
                    <path
                      d="M10.5 18a7.5 7.5 0 1 1 0-15 7.5 7.5 0 0 1 0 15Z"
                      stroke="currentColor"
                      strokeWidth="2.2"
                    />
                  </svg>
                </span>
                <input
                  placeholder="Tìm thuốc..."
                  value={form.medicineId}
                  onChange={(e) =>
                    setForm({ ...form, medicineId: e.target.value })
                  }
                  className="pit-input pit-input-icon"
                  disabled={!canEdit}
                />
              </div>
            </div>

            <div className="pit-field">
              <div className="pit-label">
                Số lô <span className="pit-star">*</span>
              </div>
              <input
                placeholder="VD: LOT-123"
                value={form.lotNumber}
                onChange={(e) =>
                  setForm({ ...form, lotNumber: e.target.value })
                }
                className="pit-input"
                disabled={!canEdit}
              />
            </div>

            <div className="pit-field">
              <div className="pit-label">
                Ngày hết hạn <span className="pit-star">*</span>
              </div>
              <input
                type="date"
                value={form.expiryDate}
                onChange={(e) =>
                  setForm({ ...form, expiryDate: e.target.value })
                }
                className="pit-input"
                disabled={!canEdit}
              />
            </div>

            <div className="pit-field">
              <div className="pit-label">
                Giá nhập <span className="pit-star">*</span>
              </div>
              <div className="pit-control-wrap">
                <span className="pit-control-icon" aria-hidden="true">
                  <span style={{ fontWeight: 950 }}>$</span>
                </span>
                <input
                  type="number"
                  step="0.01"
                  placeholder="0.00"
                  value={form.importPrice}
                  onChange={(e) =>
                    setForm({ ...form, importPrice: e.target.value })
                  }
                  className="pit-input pit-input-icon"
                  disabled={!canEdit}
                />
              </div>
            </div>

            <div className="pit-field">
              <div className="pit-label">
                Số lượng <span className="pit-star">*</span>
              </div>
              <input
                type="number"
                placeholder="1"
                value={form.qty}
                onChange={(e) => setForm({ ...form, qty: e.target.value })}
                className="pit-input"
                disabled={!canEdit}
              />
            </div>

            <div className="pit-btn-col">
              <button
                type="submit"
                className="pit-btn-primary"
                disabled={!canEdit}
              >
                <span aria-hidden="true" style={{ display: "inline-flex" }}>
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="none">
                    <path
                      d="M12 5v14M5 12h14"
                      stroke="currentColor"
                      strokeWidth="2.6"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
                Thêm item
              </button>

              {!canEdit && (
                <div className="pit-helper">
                  Chỉ sửa được khi DRAFT (Items can only be edited when status
                  is DRAFT).
                </div>
              )}
            </div>
          </div>
        </form>
      </div>
    </section>
  );
}
