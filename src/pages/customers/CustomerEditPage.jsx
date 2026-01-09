import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { customerApi } from "../../api/customerApi";
import "../../assets/styles/customer.css";

export default function CustomerEditPage() {
  const { id } = useParams();
  const nav = useNavigate();
  const [form, setForm] = useState({});
  const [msg, setMsg] = useState("");

  useEffect(() => {
    customerApi.get(id).then(setForm);
  }, [id]);

  const submit = async (e) => {
    e.preventDefault();
    await customerApi.update(id, form);
    setMsg("Cập nhật thành công");
    setTimeout(() => nav(`/customers/${id}`), 800);
  };

  const displayName = form?.fullName || form?.name || "—";

  return (
    <div className="ce-page">
      {/* Breadcrumb */}
      <div className="ce-breadcrumb" aria-label="Breadcrumb">
        <span>Trang chủ</span>
        <span className="ce-sep">›</span>
        <span>Khách hàng</span>
        <span className="ce-sep">›</span>
        <span style={{ color: "#0F172A" }}>Chỉnh sửa khách hàng</span>
      </div>

      {/* Header */}
      <div className="ce-header-row">
        <div className="ce-title-block">
          <h1 className="ce-h1">Chỉnh sửa khách hàng</h1>
          <p className="ce-sub">
            Cập nhật thông tin chi tiết, liên hệ và ghi chú y tế.
          </p>
        </div>

        <div className="ce-header-actions">
          <button type="button" className="ce-ghost-btn">
            <span aria-hidden="true">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                <path
                  d="M3 12a9 9 0 1 0 9-9"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <path
                  d="M3 4v6h6"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M12 7v5l3 2"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </span>
            Xem lịch sử
          </button>

          <button type="button" className="ce-danger-btn" title="UI only">
            <span aria-hidden="true">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                <path
                  d="M3 6h18"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <path
                  d="M8 6V4h8v2"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <path
                  d="M7 6l1 16h8l1-16"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinejoin="round"
                />
                <path
                  d="M10 11v6M14 11v6"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </span>
            Xóa
          </button>
        </div>
      </div>

      {msg && <div className="ce-msg">{msg}</div>}

      <div className="ce-layout">
        {/* Left column */}
        <aside style={{ display: "grid", gap: 14 }}>
          <div className="ce-card">
            <div className="ce-left-card-inner">
              <div className="ce-avatar-wrap" aria-hidden="true">
                <svg width="64" height="64" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"
                    stroke="#94A3B8"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                  <path
                    d="M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z"
                    stroke="#94A3B8"
                    strokeWidth="2"
                  />
                </svg>

                <span className="ce-avatar-badge">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M12 20h9"
                      stroke="white"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                    <path
                      d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4 12.5-12.5Z"
                      stroke="white"
                      strokeWidth="2"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
              </div>

              <div className="ce-left-name">{displayName}</div>
              <div className="ce-left-meta">Mã KH: #{id}</div>

              <div className="ce-left-divider" />

              <div className="ce-stats-row">
                <div>
                  <div className="ce-stat-label">Đơn hàng</div>
                  <div className="ce-stat-value">24</div>
                </div>
                <div>
                  <div className="ce-stat-label">Đơn thuốc hoạt động</div>
                  <div className="ce-stat-value">3</div>
                </div>
              </div>
            </div>
          </div>

          <div className="ce-card">
            <div className="ce-status-card-inner">
              <div className="ce-status-top">
                <div className="ce-status-title">
                  <span aria-hidden="true">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                      <path
                        d="M12 2l3 3h4v4l3 3-3 3v4h-4l-3 3-3-3H5v-4l-3-3 3-3V5h4l3-3Z"
                        stroke="#165DEC"
                        strokeWidth="2"
                        strokeLinejoin="round"
                      />
                      <path
                        d="m9 12 2 2 4-4"
                        stroke="#165DEC"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                  TRẠNG THÁI
                </div>

                {/* UI-only toggle */}
                <div className="ce-status-pill" aria-hidden="true">
                  <div className="ce-status-dot" />
                </div>
              </div>

              <div style={{ fontWeight: 900, marginBottom: 10 }}>Tài khoản hoạt động</div>

              <div className="ce-status-note">
                Người dùng cập nhật lần cuối vào <b>12/11/2023</b> bởi <i>Quản trị viên</i>.
              </div>
            </div>
          </div>
        </aside>

        {/* Main column */}
        <section className="ce-card" aria-label="Edit Customer">
          <div className="ce-main-card-header">
            <span className="ce-icon-wrap" aria-hidden="true">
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

          <form onSubmit={submit}>
            <div className="ce-section">
              <div className="ce-grid2">
                <div className="ce-field">
                  <label className="ce-label">Họ và tên</label>
                  <input
                    value={form.fullName || ""}
                    onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                    className="ce-input"
                  />
                </div>

                {/* UI-only Date of Birth field */}
                <div className="ce-field">
                  <label className="ce-label">Ngày sinh</label>
                  <div className="ce-input-wrap">
                    <input
                      value={"05/12/1958"}
                      readOnly
                      className="ce-input"
                      style={{ background: "#F8FAFC", opacity: 0.85 }}
                    />
                    <span style={{ position: "absolute", right: 12, top: "50%", transform: "translateY(-50%)", color: "#94A3B8" }}>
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
                    </span>
                  </div>
                </div>

                {/* UI-only Gender */}
                <div className="ce-field">
                  <label className="ce-label">Giới tính</label>
                  <div className="ce-input-wrap">
                    <input
                      value={"Nam"}
                      readOnly
                      className="ce-input"
                      style={{ background: "#F8FAFC", opacity: 0.85 }}
                    />
                    <span style={{ position: "absolute", right: 12, top: "50%", transform: "translateY(-50%)", color: "#94A3B8" }}>
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                        <path
                          d="m7 10 5 5 5-5"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                        />
                      </svg>
                    </span>
                  </div>
                </div>

                {/* UI-only SSN last4 */}
                <div className="ce-field">
                  <label className="ce-label">CMND/CCCD (4 số cuối)</label>
                  <div className="ce-input-wrap">
                    <span className="ce-left-icon" aria-hidden="true">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                        <path
                          d="M17 11H7V8a5 5 0 0 1 10 0v3Z"
                          stroke="currentColor"
                          strokeWidth="2"
                        />
                        <path
                          d="M6 11h12v10H6V11Z"
                          stroke="currentColor"
                          strokeWidth="2"
                        />
                      </svg>
                    </span>
                    <input
                      value={"8492"}
                      readOnly
                      className="ce-input ce-input-with-icon"
                      style={{ background: "#F8FAFC", opacity: 0.85 }}
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="ce-section-divider" />

            {/* Contact Details */}
            <div className="ce-section">
              <div className="ce-main-card-header" style={{ padding: 0, borderBottom: "none", fontSize: 18 }}>
                <span className="ce-icon-wrap" aria-hidden="true">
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

              <div style={{ height: 14 }} />

              <div className="ce-grid2">
                <div className="ce-field">
                  <label className="ce-label">Địa chỉ Email</label>
                  <div className="ce-input-wrap">
                    <span className="ce-left-icon" aria-hidden="true">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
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
                        />
                      </svg>
                    </span>
                    <input
                      value={form.email || ""}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="ce-input ce-input-with-icon"
                    />
                  </div>
                </div>

                <div className="ce-field">
                  <label className="ce-label">Số điện thoại</label>
                  <div className="ce-input-wrap">
                    <span className="ce-left-icon" aria-hidden="true">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                        <path
                          d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07A19.5 19.5 0 0 1 3.15 10.8 19.8 19.8 0 0 1 .08 2.18 2 2 0 0 1 2.06 0h3a2 2 0 0 1 2 1.72c.12.86.3 1.7.54 2.5a2 2 0 0 1-.45 2.11L6.1 7.39a16 16 0 0 0 10.51 10.51l1.06-1.05a2 2 0 0 1 2.11-.45c.8.24 1.64.42 2.5.54A2 2 0 0 1 22 16.92Z"
                          stroke="currentColor"
                          strokeWidth="1.8"
                        />
                      </svg>
                    </span>
                    <input
                      value={form.phone || ""}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className="ce-input ce-input-with-icon"
                    />
                  </div>
                </div>
              </div>

              <div style={{ marginTop: 14 }}>
                <div className="ce-field">
                  <label className="ce-label">Địa chỉ thường trú</label>
                  <input
                    value={form.address || ""}
                    onChange={(e) => setForm({ ...form, address: e.target.value })}
                    className="ce-input"
                  />
                </div>
              </div>
            </div>

            {/* Pharmacy Notes */}
            <div className="ce-note-panel">
              <div className="ce-note-header-row">
                <div className="ce-note-title">
                  <span className="ce-icon-wrap" style={{ background: "rgba(245,158,11,0.16)", borderColor: "rgba(245,158,11,0.22)", color: "#B45309" }} aria-hidden="true">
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
                  Ghi chú nhà thuốc
                </div>

                <span className="ce-critical-pill">Quan trọng</span>
              </div>

              <div className="ce-field">
                <label className="ce-label">Dị ứng & Tình trạng</label>
                <textarea
                  value={form.notes || ""}
                  onChange={(e) => setForm({ ...form, notes: e.target.value })}
                  className="ce-textarea"
                  placeholder="Nhập dị ứng & tình trạng..."
                />
              </div>

              {/* UI-only Insurance row (visual only) */}
              <div style={{ marginTop: 16 }}>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 120px 1fr", gap: 14, alignItems: "center" }}>
                  <div style={{ height: 1, background: "rgba(148,163,184,0.6)" }} />
                  <div style={{ textAlign: "center", color: "#2563EB", fontWeight: 950, fontSize: 12, letterSpacing: "0.10em" }}>
                    BẢO HIỂM
                  </div>
                  <div style={{ height: 1, background: "rgba(148,163,184,0.6)" }} />
                </div>

                <div className="ce-grid2" style={{ marginTop: 14 }}>
                  <div className="ce-field">
                    <label className="ce-label">Nhà cung cấp</label>
                    <input value={"Blue Cross Blue Shield"} readOnly className="ce-input" style={{ background: "#F8FAFC", opacity: 0.85 }} />
                  </div>
                  <div className="ce-field">
                    <label className="ce-label">Số hợp đồng</label>
                    <input value={"XJ-992-0012"} readOnly className="ce-input" style={{ background: "#F8FAFC", opacity: 0.85 }} />
                  </div>
                </div>
              </div>
            </div>

            {/* Footer actions */}
            <div className="ce-footer">
              <div className="ce-required">* Trường bắt buộc</div>

              <div className="ce-footer-btns">
                <button
                  type="button"
                  className="ce-cancel-btn"
                  onClick={() => nav(`/customers/${id}`)}
                >
                  Hủy
                </button>

                <button type="submit" className="ce-save-btn">
                  Lưu thay đổi
                </button>
              </div>
            </div>
          </form>
        </section>
      </div>
    </div>
  );
}
