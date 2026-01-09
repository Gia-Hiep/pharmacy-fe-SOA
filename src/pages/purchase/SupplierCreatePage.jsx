import React, { useState } from "react";
import { supplierApi } from "../../api/supplierApi";
import { useNavigate } from "react-router-dom";
import "../../assets/styles/purchase.css";

export default function SupplierCreatePage() {
  const nav = useNavigate();
  const [form, setForm] = useState({
    code: "",
    name: "",
    contactPerson: "",
    phone: "",
    email: "",
    address: "",
    notes: "",
  });
  const [err, setErr] = useState("");
  const [msg, setMsg] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    setErr("");
    setMsg("");
    try {
      await supplierApi.create(form);
      setMsg("Tạo nhà cung cấp thành công");
      nav("/purchase/suppliers");
    } catch (e) {
      setErr(
        e?.response?.data?.message || e?.message || "Tạo nhà cung cấp thất bại"
      );
    }
  };

  const onChange = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  return (
    <div className="pur-page">
      {/* Breadcrumb */}
      <div className="pur-breadcrumb">
        <span className="pur-crumb-link">Trang chủ</span>
        <span className="pur-crumb-sep">/</span>
        <span className="pur-crumb-link">Nhập hàng</span>
        <span className="pur-crumb-sep">/</span>
        <span className="pur-crumb-link">Nhà cung cấp</span>
        <span className="pur-crumb-sep">/</span>
        <span className="pur-crumb-current">Thêm mới</span>
      </div>

      <h1 className="sc-title">Thêm nhà cung cấp</h1>
      <p className="sc-subtitle">
        Tạo hồ sơ nhà cung cấp mới vào hệ thống quản lý.
      </p>

      {(err || msg) && (
        <div className="sc-alerts">
          {err && <div className="sc-alert-err">{err}</div>}
          {msg && <div className="sc-alert-ok">{msg}</div>}
        </div>
      )}

      <form onSubmit={submit}>
        <div className="sc-card">
          {/* Thông tin chung */}
          <div className="sc-section">
            <div className="sc-section-head">
              <span className="sc-icon-wrap" aria-hidden="true">
                <InfoIcon />
              </span>
              <h3 className="sc-section-title">Thông tin chung</h3>
            </div>

            <div className="sc-grid2">
              <div className="sc-field">
                <label className="sc-label">
                  Mã nhà cung cấp<span className="sc-req">*</span>
                </label>
                <input
                  value={form.code}
                  onChange={onChange("code")}
                  placeholder="VD: NCC001"
                  className="sc-input"
                />
                <div className="sc-helper">
                  Mã định danh duy nhất trong hệ thống.
                </div>
              </div>

              <div className="sc-field">
                <label className="sc-label">
                  Tên nhà cung cấp<span className="sc-req">*</span>
                </label>
                <input
                  value={form.name}
                  onChange={onChange("name")}
                  placeholder="VD: Công ty Dược phẩm ABC"
                  className="sc-input"
                />
              </div>
            </div>
          </div>

          <div className="sc-divider" />

          {/* Thông tin liên hệ */}
          <div className="sc-section">
            <div className="sc-section-head">
              <span className="sc-icon-wrap" aria-hidden="true">
                <ContactIcon />
              </span>
              <h3 className="sc-section-title">Thông tin liên hệ</h3>
            </div>

            <div className="sc-grid2">
              <div className="sc-field">
                <label className="sc-label">Người liên hệ</label>
                <div className="sc-control-wrap">
                  <span className="sc-input-icon" aria-hidden="true">
                    <UserIcon />
                  </span>
                  <input
                    value={form.contactPerson}
                    onChange={onChange("contactPerson")}
                    placeholder="Tên người đại diện"
                    className="sc-input has-icon"
                  />
                </div>
              </div>

              <div className="sc-field">
                <label className="sc-label">Số điện thoại</label>
                <div className="sc-control-wrap">
                  <span className="sc-input-icon" aria-hidden="true">
                    <PhoneIcon />
                  </span>
                  <input
                    value={form.phone}
                    onChange={onChange("phone")}
                    placeholder="VD: 0912345678"
                    className="sc-input has-icon"
                  />
                </div>
              </div>
            </div>

            <div style={{ height: 14 }} />

            <div className="sc-grid1">
              <div className="sc-field">
                <label className="sc-label">Email</label>
                <div className="sc-control-wrap">
                  <span className="sc-input-icon" aria-hidden="true">
                    <MailIcon />
                  </span>
                  <input
                    value={form.email}
                    onChange={onChange("email")}
                    placeholder="contact@example.com"
                    className="sc-input has-icon"
                  />
                </div>
              </div>

              <div className="sc-field">
                <label className="sc-label">Địa chỉ</label>
                <div className="sc-control-wrap">
                  <span className="sc-input-icon" aria-hidden="true">
                    <PinIcon />
                  </span>
                  <input
                    value={form.address}
                    onChange={onChange("address")}
                    placeholder="Số nhà, Tên đường, Quận/Huyện, Tỉnh/Thành phố"
                    className="sc-input has-icon"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="sc-divider" />

          {/* Ghi chú */}
          <div className="sc-section">
            <div className="sc-section-head">
              <span className="sc-icon-wrap" aria-hidden="true">
                <NoteIcon />
              </span>
              <h3 className="sc-section-title">Ghi chú</h3>
            </div>

            <div className="sc-field">
              <label className="sc-label">Ghi chú thêm</label>
              <textarea
                value={form.notes}
                onChange={onChange("notes")}
                placeholder="Nhập ghi chú về nhà cung cấp này..."
                className="sc-textarea"
              />
            </div>
          </div>

          {/* Actions */}
          <div className="sc-actions">
            <button type="button" className="sc-btn" onClick={() => nav(-1)}>
              Quay lại
            </button>
            <button type="submit" className="sc-btn-primary">
              <PlusIcon />
              Tạo nhà cung cấp
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}

/* ===== UI-only icons ===== */
function InfoIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M12 17v-6"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M12 7h.01"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
        stroke="currentColor"
        strokeWidth="2.2"
      />
    </svg>
  );
}
function ContactIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M16 11c1.657 0 3-1.567 3-3.5S17.657 4 16 4s-3 1.567-3 3.5S14.343 11 16 11Z"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path
        d="M8 13c2.761 0 5-2.239 5-5S10.761 3 8 3 3 5.239 3 8s2.239 5 5 5Z"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path
        d="M2 21c0-3.314 2.686-6 6-6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M14 21c0-2.761 2.239-5 5-5h3"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}
function UserIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M12 12a4 4 0 1 0-4-4 4 4 0 0 0 4 4Z"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path
        d="M20 21a8 8 0 0 0-16 0"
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
        d="M22 16.92v3a2 2 0 0 1-2.18 2 19.86 19.86 0 0 1-8.63-3.07A19.5 19.5 0 0 1 3.15 10.8 19.86 19.86 0 0 1 .08 2.18 2 2 0 0 1 2.06 0h3a2 2 0 0 1 2 1.72c.12.86.3 1.7.54 2.5a2 2 0 0 1-.45 2.11L6 7a16 16 0 0 0 11 11l.67-1.15a2 2 0 0 1 2.11-.45c.8.24 1.64.42 2.5.54A2 2 0 0 1 22 16.92Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
    </svg>
  );
}
function MailIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path
        d="m22 7-8.97 6.3a2 2 0 0 1-2.06 0L2 7"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}
function PinIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M12 22s7-4.5 7-11a7 7 0 1 0-14 0c0 6.5 7 11 7 11Z"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path
        d="M12 11.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z"
        stroke="currentColor"
        strokeWidth="2"
      />
    </svg>
  );
}
function NoteIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M4 4h12l4 4v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path
        d="M8 13h8"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M8 17h6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}
function PlusIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M12 5v14M5 12h14"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    </svg>
  );
}
