import React, { useEffect, useState } from "react";
import { purchaseApi } from "../../api/purchaseApi";
import { supplierApi } from "../../api/supplierApi";
import { useNavigate } from "react-router-dom";
import "../../assets/styles/purchase.css";

export default function PurchaseCreatePage() {
  const nav = useNavigate();
  const [suppliers, setSuppliers] = useState([]);
  const [form, setForm] = useState(() => ({
    code: `pn_${Date.now()}`,
    supplierId: "",
    notes: "",
  }));

  const [err, setErr] = useState("");

  useEffect(() => {
    supplierApi
      .list()
      .then(setSuppliers)
      .catch(() => {});
  }, []);

  const submit = async (e) => {
    e.preventDefault();
    setErr("");
    try {
      const created = await purchaseApi.create({
        code: form.code,
        supplierId: form.supplierId ? Number(form.supplierId) : null,
        notes: form.notes || null,
      });
      nav(`/purchase/purchases/${created.id}`);
    } catch (e) {
      setErr(
        e?.response?.data?.message || e?.message || "Tạo phiếu nhập thất bại"
      );
    }
  };

  return (
    <div className="pur-page">
      {/* Breadcrumb (visual only) */}
      <nav className="pur-breadcrumb" aria-label="Breadcrumb">
        <a
          href="#"
          className="pur-crumb-link"
          onClick={(e) => e.preventDefault()}
        >
          Trang chủ
        </a>
        <span className="pur-crumb-sep">›</span>
        <a
          href="#"
          className="pur-crumb-link"
          onClick={(e) => e.preventDefault()}
        >
          Phiếu nhập
        </a>
        <span className="pur-crumb-sep">›</span>
        <span className="pur-crumb-current">Tạo mới</span>
      </nav>

      <section className="pc-card" aria-label="Create purchase order">
        <header className="pc-head">
          <h1 className="pc-title">Tạo phiếu nhập</h1>
          <p className="pc-subtitle">
            Nhập thông tin bên dưới để tạo phiếu nhập kho mới.
          </p>

          {err && <div className="pc-err">{err}</div>}
        </header>

        <div className="pc-body">
          <form onSubmit={submit}>
            <div className="pc-grid2">
              {/* Code */}
              <div className="pc-field">
                <label className="pc-label">Mã phiếu</label>

                <div className="pc-input-wrap">
                  <input
                    placeholder="mã phiếu"
                    value={form.code}
                    onChange={(e) => setForm({ ...form, code: e.target.value })}
                    className="pc-input has-icon pc-input-disabled"
                  />
                  {/* green check (visual) */}
                  <span className="pc-ok-badge" aria-hidden="true" title="OK">
                    <svg viewBox="0 0 24 24" width="14" height="14" fill="none">
                      <path
                        d="M20 6L9 17l-5-5"
                        stroke="currentColor"
                        strokeWidth="2.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                </div>

                <div className="pc-hint-row">
                  <span aria-hidden="true">
                    Mã định danh duy nhất tự động tạo.
                  </span>
                </div>
              </div>

              {/* Supplier */}
              <div className="pc-field">
                <label className="pc-label">
                  Nhà cung cấp <span className="pc-req">*</span>
                </label>

                <div className="pc-input-wrap">
                  <select
                    value={form.supplierId}
                    onChange={(e) =>
                      setForm({ ...form, supplierId: e.target.value })
                    }
                    className="pc-select"
                    aria-label="Supplier"
                  >
                    <option value="">Chọn nhà cung cấp...</option>
                    {suppliers.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.name} (#{s.id})
                      </option>
                    ))}
                  </select>

                  <span className="pc-chevron" aria-hidden="true">
                    <svg viewBox="0 0 24 24" width="18" height="18" fill="none">
                      <path
                        d="M6 9l6 6 6-6"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                </div>
              </div>

              {/* Notes (full width) */}
              <div className="pc-field pc-full-col">
                <label className="pc-label">Ghi chú</label>
                <textarea
                  placeholder="Nhập hướng dẫn cụ thể, chi tiết giao hàng hoặc ghi chú nội bộ tại đây..."
                  value={form.notes}
                  onChange={(e) => setForm({ ...form, notes: e.target.value })}
                  className="pc-notes-area"
                />
              </div>

              {/* Submit buttons */}
              <div className="pc-submit-col">
                <div className="pc-footer">
                  <button
                    type="button"
                    onClick={() => nav(-1)}
                    className="pc-btn"
                  >
                    Quay lại
                  </button>

                  <button
                    type="submit"
                    className="pc-btn pc-btn-primary"
                  >
                    <span className="pc-plus-circle" aria-hidden="true">
                      <svg
                        viewBox="0 0 24 24"
                        width="14"
                        height="14"
                        fill="none"
                      >
                        <path
                          d="M12 5v14M5 12h14"
                          stroke="currentColor"
                          strokeWidth="2.4"
                          strokeLinecap="round"
                        />
                      </svg>
                    </span>
                    Tạo
                  </button>
                </div>

                <div className="pc-footer-note">
                  © 2023 Hệ thống quản lý nhà thuốc. Bảo lưu mọi quyền.
                </div>
              </div>
            </div>
          </form>
        </div>
      </section>
    </div>
  );
}
