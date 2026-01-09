import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { customerApi } from "../../api/customerApi";
import "../../assets/styles/customer.css";

export default function CustomerCreatePage() {
  const nav = useNavigate();
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    address: "",
    notes: "",
  });
  const [msg, setMsg] = useState("");
  const [err, setErr] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    setErr("");
    try {
      const c = await customerApi.create(form);
      setMsg("Tạo khách hàng thành công");
      setTimeout(() => nav(`/customers/${c.id}`), 800);
    } catch (e) {
      setErr(e?.response?.data?.message || "Tạo thất bại");
    }
  };

  return (
    <div className="cc-page">
      {/* Breadcrumb */}
      <div className="cc-breadcrumb" aria-label="Breadcrumb">
        <span>Trang chủ</span>
        <span className="cc-sep">›</span>
        <span>Khách hàng</span>
        <span className="cc-sep">›</span>
        <span style={{ color: "#0F172A" }}>Thêm khách hàng</span>
      </div>

      {/* Header */}
      <div className="cc-header-row">
        <div className="cc-title-block">
          <h1 className="cc-h1">Thêm khách hàng</h1>
          <p className="cc-sub">Nhập thông tin bên dưới để đăng ký hồ sơ khách hàng mới.</p>
        </div>

        <button type="button" className="cc-cancel-btn-top" onClick={() => nav(-1)}>
          Hủy
        </button>
      </div>

      <section className="cc-card" aria-label="Add Customer Form">
        <div className="cc-status-msg-wrap">
          {err && <div className="cc-err">{err}</div>}
          {msg && <div className="cc-ok">{msg}</div>}
        </div>

        <form onSubmit={submit}>
          {/* Personal Information */}
          <div className="cc-section">
            <div className="cc-section-head">
              <span className="cc-section-icon-wrap" aria-hidden="true">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                  <path
                    d="M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z"
                    stroke="currentColor"
                    strokeWidth="2"
                  />
                </svg>
              </span>
              Thông tin cá nhân
            </div>
            <div className="cc-divider" />

            <div className="cc-grid2">
              <div className="cc-field">
                <label className="cc-label">
                  Họ và tên<span className="cc-req">*</span>
                </label>
                <input
                  placeholder="VD: Nguyễn Văn A"
                  value={form.fullName}
                  onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                  className="cc-input"
                />
              </div>

              {/* UI-only date-of-birth field (not in current API/form model) */}
              <div className="cc-field">
                <label className="cc-label">Ngày sinh</label>
                <div className="cc-input-wrap">
                  <input
                    placeholder="dd/mm/yyyy"
                    disabled
                    className="cc-input"
                    style={{ background: "#F8FAFC", opacity: 0.75 }}
                  />
                  <button
                    type="button"
                    disabled
                    className="cc-right-icon-btn"
                    style={{ opacity: 0.65, cursor: "not-allowed" }}
                    aria-label="Calendar"
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                      <path
                        d="M8 2v3M16 2v3"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                      />
                      <path
                        d="M3 9h18"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                      />
                      <path
                        d="M5 5h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Z"
                        stroke="currentColor"
                        strokeWidth="2"
                      />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Details */}
          <div className="cc-section">
            <div className="cc-section-head">
              <span className="cc-section-icon-wrap" aria-hidden="true">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07A19.5 19.5 0 0 1 3.15 10.8 19.8 19.8 0 0 1 .08 2.18 2 2 0 0 1 2.06 0h3a2 2 0 0 1 2 1.72c.12.86.3 1.7.54 2.5a2 2 0 0 1-.45 2.11L6.1 7.39a16 16 0 0 0 10.51 10.51l1.06-1.05a2 2 0 0 1 2.11-.45c.8.24 1.64.42 2.5.54A2 2 0 0 1 22 16.92Z"
                    stroke="currentColor"
                    strokeWidth="1.8"
                  />
                </svg>
              </span>
              Thông tin liên hệ
            </div>
            <div className="cc-divider" />

            <div className="cc-grid2">
              <div className="cc-field">
                <label className="cc-label">
                  Số điện thoại<span className="cc-req">*</span>
                </label>
                <div className="cc-input-wrap">
                  <span className="cc-left-icon" aria-hidden="true">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                      <path
                        d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07A19.5 19.5 0 0 1 3.15 10.8 19.8 19.8 0 0 1 .08 2.18 2 2 0 0 1 2.06 0h3a2 2 0 0 1 2 1.72c.12.86.3 1.7.54 2.5a2 2 0 0 1-.45 2.11L6.1 7.39a16 16 0 0 0 10.51 10.51l1.06-1.05a2 2 0 0 1 2.11-.45c.8.24 1.64.42 2.5.54A2 2 0 0 1 22 16.92Z"
                        stroke="currentColor"
                        strokeWidth="1.8"
                      />
                    </svg>
                  </span>
                  <input
                    placeholder="(024) 000-0000"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="cc-input cc-input-with-icon"
                    inputMode="tel"
                  />
                </div>
              </div>

              <div className="cc-field">
                <label className="cc-label">Địa chỉ Email</label>
                <div className="cc-input-wrap">
                  <span className="cc-left-icon" aria-hidden="true">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                      <path
                        d="M4 4h16v16H4V4Z"
                        stroke="currentColor"
                        strokeWidth="0"
                        fill="none"
                      />
                      <path
                        d="M4 6h16"
                        stroke="currentColor"
                        strokeWidth="0"
                        fill="none"
                      />
                      <path
                        d="m4 8 8 6 8-6"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M5 6h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2Z"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                  <input
                    placeholder="nguyen.van.a@example.com"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="cc-input cc-input-with-icon"
                    inputMode="email"
                  />
                </div>
              </div>
            </div>

            <div className="cc-grid1">
              <div className="cc-field">
                <label className="cc-label">Địa chỉ thường trú</label>
                <div className="cc-input-wrap">
                  <span className="cc-left-icon" aria-hidden="true">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                      <path
                        d="M12 21s7-4.4 7-11a7 7 0 1 0-14 0c0 6.6 7 11 7 11Z"
                        stroke="currentColor"
                        strokeWidth="2"
                      />
                      <path
                        d="M12 10.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z"
                        stroke="currentColor"
                        strokeWidth="2"
                      />
                    </svg>
                  </span>
                  <input
                    placeholder="Số 123, Phố ABC, Quận XYZ"
                    value={form.address}
                    onChange={(e) => setForm({ ...form, address: e.target.value })}
                    className="cc-input cc-input-with-icon"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Medical Notes & Preferences */}
          <div className="cc-section">
            <div className="cc-section-head">
              <span className="cc-section-icon-wrap" aria-hidden="true">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M19 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2Z"
                    stroke="currentColor"
                    strokeWidth="2"
                  />
                  <path
                    d="M12 7v10M7 12h10"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
              Ghi chú y tế & Tùy chọn
            </div>
            <div className="cc-divider" />

            <div style={{ marginTop: 14 }}>
              <div className="cc-label">Dị ứng / Tình trạng y tế</div>
              <div className="cc-chips-row">
                <span className="cc-chip-danger">
                  Penicillin
                  <span aria-hidden="true" style={{ opacity: 0.75 }}>×</span>
                </span>
                <span className="cc-chip-add">
                  <span aria-hidden="true">＋</span> Thêm dị ứng
                </span>
              </div>
            </div>

            <div style={{ marginTop: 16 }}>
              <div className="cc-label">Ghi chú chung</div>
              <textarea
                placeholder="Nhập thêm ghi chú về khách hàng tại đây..."
                value={form.notes}
                onChange={(e) => setForm({ ...form, notes: e.target.value })}
                className="cc-textarea"
                maxLength={500}
              />
              <div className="cc-helper-row">
                {String(form.notes || "").length}/500 ký tự
              </div>
            </div>
          </div>

          {/* Footer actions */}
          <div className="cc-footer">
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                nav("/customers");
              }}
              className="cc-back-link"
            >
              <span aria-hidden="true">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M15 18 9 12l6-6"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              Quay lại danh sách khách hàng
            </a>

            <div className="cc-footer-right">
              <button
                type="button"
                className="cc-ghost-btn"
                onClick={() => {
                  // UI-only "Save Draft": no API changes requested
                  setMsg("Đã lưu nháp (UI)");
                  setErr("");
                  setTimeout(() => setMsg(""), 900);
                }}
              >
                Lưu nháp
              </button>

              <button type="submit" className="cc-primary-btn">
                <span aria-hidden="true">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2Z"
                      stroke="white"
                      strokeWidth="2"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M17 21v-8H7v8"
                      stroke="white"
                      strokeWidth="2"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M7 3v5h8"
                      stroke="white"
                      strokeWidth="2"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                Lưu khách hàng
              </button>
            </div>
          </div>
        </form>
      </section>
    </div>
  );
}
