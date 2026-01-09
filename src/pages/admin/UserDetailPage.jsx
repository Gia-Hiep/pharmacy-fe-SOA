import React, { useEffect, useState, useCallback, useMemo } from "react";
import { Link, useParams } from "react-router-dom";
import { adminApi } from "../../api/adminApi";
import { notifySuccess, notifyError } from "../../components/notify";
import "../../assets/styles/admin.css";

export default function UserDetailPage() {
  const { id } = useParams();
  const [u, setU] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    load();
  }, [id]);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const data = await adminApi.getUser(id);
      setU(data.data);
    } catch (e) {
      notifyError(e?.response?.data?.message || e?.message || "Tải dữ liệu thất bại");
    } finally {
      setLoading(false);
    }
  }, [id]);

  const save = async () => {
    if (!u) return;
    try {
      await adminApi.updateUser(id, {
        fullName: u.fullName,
        phone: u.phone,
        email: u.email,
        address: u.address,
      });
      notifySuccess("Cập nhật thông tin thành công");
      await load();
    } catch (e) {
      notifyError(e?.response?.data?.message || e?.message || "Cập nhật thất bại");
    }
  };

  const toggle = async () => {
    if (!u) return;
    try {
      await adminApi.setStatus(id, !u.active);
      notifySuccess(u.active ? "Đã vô hiệu hóa người dùng" : "Đã kích hoạt người dùng");
      await load();
    } catch (e) {
      notifyError(
        e?.response?.data?.message || e?.message || "Cập nhật trạng thái thất bại"
      );
    }
  };

  const initials = (x) => {
    const raw = (x?.fullName || x?.username || "").trim();
    if (!raw) return "U";
    const parts = raw.split(/\s+/).filter(Boolean);
    const a = parts[0]?.[0] || "U";
    const b = parts.length > 1 ? parts[parts.length - 1]?.[0] : parts[0]?.[1];
    return (a + (b || "")).toUpperCase();
  };

  const primaryRole = (roles) => {
    const list = roles || [];
    if (!Array.isArray(list) || list.length === 0) return "—";
    return list[0];
  };

  if (loading) return <div className="ad-loading">Đang tải...</div>;
  if (!u)
    return (
      <div className="ad-empty" style={{ color: "crimson" }}>
        Không tìm thấy người dùng
      </div>
    );

  return (
    <div className="ad-page" style={{ maxWidth: 1120 }}>
      {/* Breadcrumb */}
      <div className="ad-breadcrumb" aria-label="Điều hướng">
        <span aria-hidden="true" style={{ display: "inline-flex" }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <path
              d="M10 19v-5h4v5"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <path
              d="M4 10.5 12 4l8 6.5V20a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-9.5Z"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinejoin="round"
            />
          </svg>
        </span>
        <Link to="/" className="ad-crumb-link">Trang chủ</Link>
        <span style={{ color: "#CBD5E1" }}>›</span>
        <Link to="/admin/users" className="ad-crumb-link">Người dùng</Link>
        <span style={{ color: "#CBD5E1" }}>›</span>
        <span className="ad-crumb-current">Chi tiết người dùng</span>
      </div>

      {/* Top profile card */}
      <section className="ad-hero-card" aria-label="Tiêu đề người dùng">
        <div className="ad-hero-left">
          <div className="ad-hero-avatar" aria-hidden="true">
            <div className="ad-hero-avatar-inner">{initials(u)}</div>
          </div>

          <div className="ad-hero-text" style={{ minWidth: 0 }}>
            <h1 className="ad-hero-name">
              {u.fullName || u.username || `User #${u.id}`}
            </h1>
            <div className="ad-hero-meta">
              <span style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
                <span aria-hidden="true" style={{ color: "#64748B" }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M12 2 19 6v6c0 5-3 9-7 10C8 21 5 17 5 12V6l7-4Z"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                {primaryRole(u.roles)}
              </span>

              <span style={{ color: "#CBD5E1" }}>•</span>

              <span style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
                <span aria-hidden="true" style={{ color: "#64748B" }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M6 7h12v14H6V7Z"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M9 3h6v4H9V3Z"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                ID: #{u.id}
              </span>
            </div>

            <div style={{ marginTop: 6, display: "flex", alignItems: "center", gap: 8, color: "#94A3B8", fontSize: 13, fontWeight: 700 }}>
              <span aria-hidden="true">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M12 8v4l3 2"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M12 22a10 10 0 1 0-10-10 10 10 0 0 0 10 10Z"
                    stroke="currentColor"
                    strokeWidth="2"
                  />
                </svg>
              </span>
              <span>Lần đăng nhập gần nhất: —</span>
            </div>
          </div>
        </div>

        <div className="ad-actions">
          <Link to="/admin/users" className="ad-action-btn">
             <span aria-hidden="true" style={{ marginRight: 6 }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path
                  d="M15 18 9 12l6-6"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
            Quay lại danh sách
          </Link>

          <Link to={`/admin/users/${id}/password`} className="ad-action-btn">
             <span aria-hidden="true" style={{ marginRight: 6 }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path
                  d="M12 2a7 7 0 0 1 7 7v3h1a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-6a2 2 0 0 1 2-2h1V9a7 7 0 0 1 7-7Z"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinejoin="round"
                />
                <path
                  d="M9 12V9a3 3 0 0 1 6 0v3"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </span>
            Đổi mật khẩu
          </Link>
        </div>
      </section>

      {/* Main content */}
      <div className="ad-main-grid">
        {/* Left: Personal Information */}
        <section className="ad-card" aria-label="Thông tin cá nhân">
          <header className="ad-card-header">
            <h2 className="ad-card-title">Thông tin cá nhân</h2>
            <span className="ad-card-hint">CHẾ ĐỘ CHỈNH SỬA</span>
          </header>

          <div className="ad-section">
            <div className="ad-grid-2">
              <div className="ad-field ad-field-full">
                <label className="ad-label">Họ và tên</label>
                <div className="ad-input-wrap">
                  <span className="ad-icon ad-input-icon-left" aria-hidden="true" style={{ pointerEvents: 'none', position: 'absolute', top: '50%', transform: 'translateY(-50%)', left: 12, color: '#94A3B8' }}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                      <path
                        d="M12 12a4 4 0 1 0-4-4 4 4 0 0 0 4 4Z"
                        stroke="currentColor"
                        strokeWidth="2"
                      />
                      <path
                        d="M4 20a8 8 0 0 1 16 0"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                      />
                    </svg>
                  </span>
                  <input
                    value={u.fullName || ""}
                    onChange={(e) => setU({ ...u, fullName: e.target.value })}
                    className="ad-input ad-input-icon-left"
                  />
                </div>
              </div>

              <div className="ad-field">
                <label className="ad-label">Tên đăng nhập</label>
                <div className="ad-input-wrap">
                   <span className="ad-icon ad-input-icon-left" aria-hidden="true" style={{ pointerEvents: 'none', position: 'absolute', top: '50%', transform: 'translateY(-50%)', left: 12, color: '#94A3B8' }}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                      <path
                        d="M7 10a5 5 0 1 0 10 0 5 5 0 0 0-10 0Z"
                        stroke="currentColor"
                        strokeWidth="2"
                      />
                      <path
                        d="M2 20a10 10 0 0 1 20 0"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                      />
                    </svg>
                  </span>
                  <input value={u.username || ""} readOnly className="ad-input ad-input-icon-left" />
                </div>
              </div>

              <div className="ad-field">
                <label className="ad-label">Số điện thoại</label>
                <div className="ad-input-wrap">
                   <span className="ad-icon ad-input-icon-left" aria-hidden="true" style={{ pointerEvents: 'none', position: 'absolute', top: '50%', transform: 'translateY(-50%)', left: 12, color: '#94A3B8' }}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                      <path
                        d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07A19.5 19.5 0 0 1 3.15 10.8 19.8 19.8 0 0 1 .08 2.18 2 2 0 0 1 2.06 0h3a2 2 0 0 1 2 1.72c.12.86.3 1.7.54 2.5a2 2 0 0 1-.45 2.11L6.1 7.39a16 16 0 0 0 10.51 10.51l1.06-1.05a2 2 0 0 1 2.11-.45c.8.24 1.64.42 2.5.54A2 2 0 0 1 22 16.92Z"
                        stroke="currentColor"
                        strokeWidth="1.2"
                      />
                    </svg>
                  </span>
                  <input
                    value={u.phone || ""}
                    onChange={(e) => setU({ ...u, phone: e.target.value })}
                    className="ad-input ad-input-icon-left"
                  />
                </div>
              </div>

              <div className="ad-field ad-field-full">
                <label className="ad-label">Email</label>
                <div className="ad-input-wrap">
                   <span className="ad-icon ad-input-icon-left" aria-hidden="true" style={{ pointerEvents: 'none', position: 'absolute', top: '50%', transform: 'translateY(-50%)', left: 12, color: '#94A3B8' }}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                      <path
                        d="M4 4h16v16H4V4Z"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinejoin="round"
                      />
                      <path
                        d="m4 6 8 7 8-7"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                  <input
                    value={u.email || ""}
                    onChange={(e) => setU({ ...u, email: e.target.value })}
                    className="ad-input ad-input-icon-left"
                  />
                </div>
              </div>

              <div className="ad-field ad-field-full">
                <label className="ad-label">Địa chỉ</label>
                <textarea
                  value={u.address || ""}
                  onChange={(e) => setU({ ...u, address: e.target.value })}
                  className="ad-textarea"
                />
              </div>
            </div>
          </div>

          <footer className="ad-footer">
            <button type="button" className="ad-btn" onClick={load}>
              Hủy
            </button>
            <button type="button" className="ad-btn-primary" onClick={save}>
              <span aria-hidden="true" style={{ marginRight: 6 }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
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
              Lưu thay đổi
            </button>
          </footer>
        </section>

        {/* Right stack */}
        <aside style={{ display: "grid", gap: 18 }}>
          {/* Account Status */}
          <section className="ad-card" aria-label="Trạng thái tài khoản">
            <div className="ad-section">
              <div style={{ fontSize: 13, fontWeight: 900, letterSpacing: "0.06em", color: "#64748B" }}>
                TRẠNG THÁI TÀI KHOẢN
              </div>

              <div className="ad-status-row">
                <div style={u.active ?
                      { display: "inline-flex", alignItems: "center", gap: 10, fontWeight: 900, fontSize: 16, color: "#059669" } :
                      { display: "inline-flex", alignItems: "center", gap: 10, fontWeight: 900, fontSize: 16, color: "#DC2626" }
                    }>
                  <span style={u.active ?
                        { width: 14, height: 14, borderRadius: 999, background: "#22C55E", boxShadow: "0 0 0 4px rgba(34, 197, 94, 0.18)" } :
                        { width: 14, height: 14, borderRadius: 999, background: "#EF4444", boxShadow: "0 0 0 4px rgba(239, 68, 68, 0.18)" }
                      }
                  />
                  {u.active ? "Hoạt động" : "Vô hiệu hóa"}
                </div>

                <button
                  type="button"
                  onClick={toggle}
                  style={{ border: "none", background: "transparent", padding: 0, cursor: "pointer" }}
                  aria-label="Bật/tắt trạng thái tài khoản"
                  title="Bật/tắt trạng thái tài khoản"
                >
                  <span className={`ad-toggle-pill ${u.active ? 'active' : ''}`}>
                    <span className="ad-toggle-knob">
                      {u.active ? (
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                          <path
                            d="m20 6-11 11-5-5"
                            stroke="currentColor"
                            strokeWidth="2.6"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      ) : (
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                          <path
                            d="M6 6l12 12M18 6 6 18"
                            stroke="currentColor"
                            strokeWidth="2.6"
                            strokeLinecap="round"
                          />
                        </svg>
                      )}
                    </span>
                  </span>
                </button>
              </div>

              <div style={{ marginTop: 14, color: "#64748B", fontSize: 14, fontWeight: 700, lineHeight: 1.55 }}>
                {u.active
                  ? "Tài khoản đang hoạt động bình thường và có thể đăng nhập vào hệ thống."
                  : "Tài khoản này đang bị khóa. Người dùng sẽ không thể đăng nhập cho đến khi được mở khóa."}
              </div>

              <button type="button" onClick={toggle} className="ad-danger-btn">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Z"
                    stroke="currentColor"
                    strokeWidth="2"
                  />
                  <path
                    d="M15 9l-6 6M9 9l6 6"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
                {u.active ? "Vô hiệu hóa tài khoản" : "Kích hoạt tài khoản"}
              </button>
            </div>
          </section>

          {/* Assigned Roles */}
          <section className="ad-card" aria-label="Vai trò đã gán">
            <header className="ad-card-header">
              <div style={{ fontSize: 13, fontWeight: 900, letterSpacing: "0.06em", color: "#64748B" }}>
                VAI TRÒ & PHÂN QUYỀN
              </div>
              <Link to={`/admin/users/${id}/roles`} style={{ color: "#165DEC", textDecoration: "none", fontWeight: 900 }}>
                Chỉnh sửa
              </Link>
            </header>

            <div style={{ padding: 18, display: "flex", gap: 10, flexWrap: "wrap" }}>
              {(!u.roles || u.roles.length === 0) && (
                <span style={{ color: "#94A3B8", fontStyle: "italic" }}>Chưa gán vai trò nào</span>
              )}
              {u.roles?.map((r) => (
                <span
                  key={r}
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 10,
                    padding: "8px 12px",
                    borderRadius: 999,
                    border: "1px solid rgba(37, 99, 235, 0.25)",
                    background: "rgba(37, 99, 235, 0.08)",
                    color: "#165DEC",
                    fontWeight: 900,
                    fontSize: 12,
                  }}
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M12 2 19 6v6c0 5-3 9-7 10C8 21 5 17 5 12V6l7-4Z"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinejoin="round"
                    />
                  </svg>
                  {r}
                </span>
              ))}
            </div>

            <div style={{ padding: "0 18px 18px", color: "#94A3B8", fontSize: 13, fontWeight: 700 }}>
              Vai trò xác định quyền truy cập vào các mô-đun chức năng khác nhau.
            </div>
          </section>
        </aside>
      </div>
    </div>
  );
}
