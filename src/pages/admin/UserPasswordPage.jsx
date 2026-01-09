import React, { useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { adminApi } from "../../api/adminApi";
import { notifySuccess, notifyError } from "../../components/notify";
import "../../assets/styles/admin.css";

export default function UserPasswordPage() {
  const { id } = useParams();
  const [newPassword, setNewPassword] = useState("");

  const save = async () => {
    if (!newPassword.trim()) {
      notifyError("Vui lòng nhập mật khẩu mới");
      return;
    }
    try {
      await adminApi.changePassword(id, newPassword);
      notifySuccess("Đổi mật khẩu thành công");
      setNewPassword("");
    } catch (e) {
      notifyError(e?.response?.data?.message || e?.message || "Đổi mật khẩu thất bại");
    }
  };

  // UI-only helpers (does not change behavior)
  const [show, setShow] = useState(false);
  const strength = useMemo(() => {
    const p = newPassword || "";
    let score = 0;
    if (p.length >= 8) score += 1;
    if (/[A-Z]/.test(p)) score += 1;
    if (/[a-z]/.test(p)) score += 1;
    if (/[0-9]/.test(p)) score += 1;
    if (/[^A-Za-z0-9]/.test(p)) score += 1;

    // Map score to UI like reference (simple)
    if (p.length === 0) return { label: "—", pct: 0, color: "#E2E8F0" };
    if (score <= 2) return { label: "Yếu", pct: 33, color: "#EF4444" };
    if (score === 3) return { label: "Trung bình", pct: 66, color: "#F59E0B" };
    return { label: "Mạnh", pct: 100, color: "#22C55E" };
  }, [newPassword]);

  return (
    <div className="ad-page" style={{ maxWidth: 980 }}>
      {/* Breadcrumb */}
      <div className="ad-breadcrumb" style={{ justifyContent: "center", marginBottom: 14 }}>
        <Link to="/admin/users" className="ad-crumb-link" style={{ color: "#165DEC", fontWeight: 800 }}>
          Người dùng
        </Link>
        <span style={{ color: "#CBD5E1" }}>›</span>
        <span>Chi tiết</span>
        <span style={{ color: "#CBD5E1" }}>›</span>
        <span style={{ color: "#0F172A" }}>Bảo mật</span>
      </div>

      <div className="ad-pass-shell">
        <section className="ad-pass-card" aria-label="Change Password">
          <header className="ad-card-header">
            <div>
              <h2 className="ad-h1-small" style={{ fontWeight: 950 }}>Đổi mật khẩu</h2>
              <div style={{ marginTop: 6, color: "#2563EB", fontSize: 14, fontWeight: 750 }}>
                Cập nhật thông tin xác thực để bảo vệ tài khoản.
              </div>
            </div>
          </header>

          <div className="ad-section">
            <div className="ad-info-box" role="note" aria-label="Password rule">
              <div className="ad-info-icon" aria-hidden="true">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Z"
                    stroke="currentColor"
                    strokeWidth="2"
                  />
                  <path
                    d="M12 10v6"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                  <path
                    d="M12 7h.01"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
              <div style={{ fontWeight: 750, lineHeight: 1.5, fontSize: 14 }}>
                Mật khẩu phải có ít nhất 8 ký tự và bao gồm cả chữ cái, số và ký hiệu.
              </div>
            </div>

            {/* Current/Confirm password visual Placeholders (Disabled) */}
            <div className="ad-field" style={{ marginTop: 18 }}>
              <label className="ad-label">Mật khẩu hiện tại</label>
              <div className="ad-input-wrap">
                <input
                  type="password"
                  value="********"
                  disabled
                  className="ad-input"
                  style={{ opacity: 0.7, cursor: "not-allowed", paddingRight: 46 }}
                />
                <button
                  type="button"
                  className="ad-icon-btn"
                  style={{ cursor: "not-allowed", opacity: 0.6 }}
                  disabled
                  aria-label="Show current password"
                >
                   <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M3 3l18 18"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                    <path
                      d="M10.6 10.6a3 3 0 0 0 4.24 4.24"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                    <path
                      d="M9.9 5.1A10.7 10.7 0 0 1 12 5c7 0 10 7 10 7a18.2 18.2 0 0 1-4.3 5.4M6.1 6.1A18.2 18.2 0 0 0 2 12s3 7 10 7a10.7 10.7 0 0 0 3.1-.5"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                  </svg>
                </button>
              </div>
            </div>

            <div className="ad-field">
              <label className="ad-label">Mật khẩu mới</label>
              <div className="ad-input-wrap">
                <input
                  placeholder="Nhập mật khẩu mới"
                  type={show ? "text" : "password"}
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  className="ad-input"
                  style={{ paddingRight: 46 }}
                />
                <button
                  type="button"
                  className="ad-icon-btn"
                  onClick={() => setShow((s) => !s)}
                  aria-label={show ? "Ẩn mật khẩu" : "Hiện mật khẩu"}
                  title={show ? "Ẩn" : "Hiện"}
                >
                  {show ? (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                      <path
                        d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M12 15a3 3 0 1 0-3-3 3 3 0 0 0 3 3Z"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinejoin="round"
                      />
                    </svg>
                  ) : (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                      <path
                        d="M3 3l18 18"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                      />
                      <path
                        d="M10.6 10.6a3 3 0 0 0 4.24 4.24"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                      />
                      <path
                        d="M9.9 5.1A10.7 10.7 0 0 1 12 5c7 0 10 7 10 7a18.2 18.2 0 0 1-4.3 5.4M6.1 6.1A18.2 18.2 0 0 0 2 12s3 7 10 7a10.7 10.7 0 0 0 3.1-.5"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                      />
                    </svg>
                  )}
                </button>
              </div>

              <div style={{ marginTop: 10 }}>
                <div className="ad-strength-bar" aria-label="Password strength">
                  <div style={{ height: "100%", width: `${strength.pct}%`, background: strength.color }} />
                </div>
                <div style={{ marginTop: 8, fontSize: 13, color: "#64748B", fontWeight: 750 }}>
                  <span style={{ color: "#2563EB", fontWeight: 900 }}>Độ mạnh:</span> {strength.label}
                </div>
              </div>
            </div>

            <div className="ad-field">
              <label className="ad-label">Xác nhận mật khẩu mới</label>
              <div className="ad-input-wrap">
                <input
                  type="password"
                  value="********"
                  disabled
                  className="ad-input"
                  style={{ opacity: 0.7, cursor: "not-allowed", paddingRight: 46 }}
                />
                 <button
                  type="button"
                  className="ad-icon-btn"
                  style={{ cursor: "not-allowed", opacity: 0.6 }}
                  disabled
                  aria-label="Show confirm password"
                >
                   <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M3 3l18 18"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                    <path
                      d="M10.6 10.6a3 3 0 0 0 4.24 4.24"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                    <path
                      d="M9.9 5.1A10.7 10.7 0 0 1 12 5c7 0 10 7 10 7a18.2 18.2 0 0 1-4.3 5.4M6.1 6.1A18.2 18.2 0 0 0 2 12s3 7 10 7a10.7 10.7 0 0 0 3.1-.5"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                  </svg>
                </button>
              </div>
            </div>
          </div>

          <footer className="ad-footer" style={{ justifyContent: "space-between" }}>
            <Link to={`/admin/users/${id}`} className="ad-link-chip" style={{ color: "#2563EB", border: "none" }}>
              <span aria-hidden="true" style={{ marginRight: 6 }}>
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
              Quay lại Hồ sơ
            </Link>

            <button type="button" onClick={save} className="ad-btn-primary">
              <span aria-hidden="true" style={{ marginRight: 6 }}>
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
              Lưu mật khẩu mới
            </button>
          </footer>
        </section>
      </div>

      <div style={{ marginTop: 18, textAlign: "center", color: "#64748B", fontSize: 13, fontWeight: 650, lineHeight: 1.5 }}>
        © 2024 Hệ thống Quản lý Nhà thuốc. Đã đăng ký bản quyền.
        <br />
        Gặp sự cố?{" "}
        <a href="#" onClick={(e) => e.preventDefault()} style={{ color: "#2563EB", textDecoration: "none", fontWeight: 850 }}>
          Liên hệ Hỗ trợ IT
        </a>
        .
      </div>
    </div>
  );
}
