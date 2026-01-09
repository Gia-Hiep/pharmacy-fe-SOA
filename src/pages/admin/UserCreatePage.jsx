import React, { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { adminApi } from "../../api/adminApi";
import { notifySuccess, notifyError } from "../../components/notify";
import "../../assets/styles/admin.css";

export default function UserCreatePage() {
  const nav = useNavigate();
  const [roles, setRoles] = useState([]);
  const [form, setForm] = useState({
    username: "",
    password: "",
    fullName: "",
    phone: "",
    email: "",
    address: "",
    roles: [],
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    adminApi
      .listRoles()
      .then((res) => setRoles(Array.isArray(res) ? res : res?.data || []))
      .catch((e) => {
        notifyError(e?.response?.data?.message || e?.message || "Tải danh sách vai trò thất bại");
      });
  }, []);

  const toggleRole = (code) => {
    setForm((f) => ({
      ...f,
      roles: f.roles.includes(code) ? f.roles.filter((x) => x !== code) : [...f.roles, code],
    }));
  };

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await adminApi.createUser(form);
      const created = res.data || res;
      notifySuccess("Tạo nhân viên thành công");
      setTimeout(() => {
        nav(`/admin/users/${created.id}`);
      }, 500);
    } catch (e) {
      notifyError(e?.response?.data?.message || e?.message || "Tạo nhân viên thất bại");
    } finally {
      setLoading(false);
    }
  };

  const roleMeta = (code) => {
    const c = String(code || "").toLowerCase();

    if (c.includes("admin")) {
      return {
        title: "Quản trị viên",
        desc: "Toàn quyền truy cập vào tất cả cài đặt, người dùng và báo cáo.",
        icon: (
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <path
              d="M12 2 19 6v6c0 5-3 9-7 10C8 21 5 17 5 12V6l7-4Z"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <path
              d="M10.5 12.5 12 14l3.5-4"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        ),
      };
    }

    if (c.includes("pharm")) {
      return {
        title: "Dược sĩ",
        desc: "Quản lý kho, đơn thuốc và cấp phát thuốc.",
        icon: (
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <path
              d="M10 3h4v5h5v4h-5v5h-4v-5H5V8h5V3Z"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinejoin="round"
            />
          </svg>
        ),
      };
    }

    if (c.includes("cash")) {
      return {
        title: "Thu ngân",
        desc: "Xử lý giao dịch bán hàng và thanh toán của khách hàng.",
        icon: (
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <path
              d="M7 7h10v10H7V7Z"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <path
              d="M9 10h6M9 13h6"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        ),
      };
    }

    return {
      title: code,
      desc: "Quyền truy cập vai trò cho hệ thống.",
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
          <path
            d="M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Z"
            stroke="currentColor"
            strokeWidth="2"
          />
          <path
            d="M12 8v5"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M12 16h.01"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </svg>
      ),
    };
  };

  const isSelected = (code) => form.roles.includes(code);

  return (
    <div className="ad-page" style={{ maxWidth: 1040, paddingTop: 22, paddingBottom: 48 }}>
      {/* Breadcrumb */}
      <div className="ad-breadcrumb" aria-label="Breadcrumb">
        <span style={{ display: "inline-flex" }} aria-hidden="true">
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
        <span className="ad-crumb-current">Tạo mới</span>
      </div>

      <header style={{ marginBottom: 22 }}>
        <h1 className="ad-h1">Tạo người dùng mới</h1>
        <div className="ad-sub">
          Nhập thông tin chi tiết bên dưới để đăng ký nhân viên mới vào hệ thống nhà thuốc.
        </div>
      </header>

      <form onSubmit={submit} className="ad-card" style={{ overflow: "hidden" }}>
        {/* Account Credentials */}
        <section className="ad-section" aria-label="Thông tin tài khoản">
          <div className="ad-section-header">
            <div className="ad-icon-badge" aria-hidden="true">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                <path
                  d="M16 11V8a4 4 0 1 0-8 0v3"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <path
                  d="M7 11h10v9H7v-9Z"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <h2 className="ad-section-title">Thông tin tài khoản</h2>
          </div>

          <div className="ad-grid-2">
            <div className="ad-field">
              <label className="ad-label">
                Tên đăng nhập <span className="ad-req">*</span>
              </label>
              <input
                placeholder="ví dụ: n.van_a"
                value={form.username}
                onChange={(e) => setForm({ ...form, username: e.target.value })}
                className="ad-input"
              />
            </div>

            <div className="ad-field">
              <label className="ad-label">
                Mật khẩu <span className="ad-req">*</span>
              </label>

              <div className="ad-input-wrap">
                <input
                  placeholder="••••••••"
                  type="password"
                  value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                  className="ad-input ad-input-icon-right"
                />
                <button
                  type="button"
                  className="ad-icon-btn"
                  title="Password visibility"
                  // visual only
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M2.5 12s3.5-7 9.5-7 9.5 7 9.5 7-3.5 7-9.5 7-9.5-7-9.5-7Z"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z"
                      stroke="currentColor"
                      strokeWidth="2"
                    />
                  </svg>
                </button>
              </div>

              <div className="ad-helper">Phải có ít nhất 8 ký tự.</div>
            </div>
          </div>
        </section>

        <div className="ad-section-div" />

        {/* Personal Information */}
        <section className="ad-section" aria-label="Thông tin cá nhân">
          <div className="ad-section-header">
            <div className="ad-icon-badge" aria-hidden="true">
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
            </div>
            <h2 className="ad-section-title">Thông tin cá nhân</h2>
          </div>

          <div className="ad-grid-2">
            <div className="ad-field">
              <label className="ad-label">
                Họ và tên <span className="ad-req">*</span>
              </label>
              <input
                placeholder="ví dụ: Nguyễn Văn A"
                value={form.fullName}
                onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                className="ad-input"
              />
            </div>

            <div className="ad-field">
              <label className="ad-label">
                Địa chỉ Email <span className="ad-req">*</span>
              </label>
              <input
                placeholder="ví dụ: a@nhathuoc.com"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="ad-input"
              />
            </div>

            <div className="ad-field">
              <label className="ad-label">Số điện thoại</label>
              <input
                placeholder="ví dụ: 0901234567"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="ad-input"
              />
            </div>

            <div className="ad-field ad-field-full">
              <label className="ad-label">Địa chỉ cư trú</label>
              <input
                placeholder="ví dụ: 123 Đường Láng, Hà Nội"
                value={form.address}
                onChange={(e) => setForm({ ...form, address: e.target.value })}
                className="ad-input"
              />
            </div>
          </div>
        </section>

        <div className="ad-section-div" />

        {/* Assign Role */}
        <section className="ad-section" aria-label="Phân quyền">
          <div className="ad-section-header">
            <div className="ad-icon-badge" aria-hidden="true">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                <path
                  d="M12 2 19 6v6c0 5-3 9-7 10C8 21 5 17 5 12V6l7-4Z"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinejoin="round"
                />
                <path
                  d="M10.5 12.5 12 14l3.5-4"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <div>
              <h2 className="ad-section-title">Phân quyền</h2>
              <p className="ad-section-note">
                Chọn các vai trò áp dụng cho người dùng này. Điều này sẽ xác định quyền truy cập trong hệ thống.
              </p>
            </div>
          </div>

          <div className="ad-role-grid">
            {Array.isArray(roles) &&
              roles.map((r) => {
                const meta = roleMeta(r.code);
                const checked = isSelected(r.code);

                return (
                  <div
                    key={r.id}
                    className={`ad-role-card ${checked ? "ad-role-card-selected" : ""}`}
                  >
                    <div className="ad-role-top">
                      <div className="ad-role-icon">
                        {meta.icon}
                      </div>
                      <div
                        className={`ad-role-radio ${checked ? "ad-role-radio-on" : ""}`}
                        aria-hidden="true"
                      />
                    </div>

                    <div>
                      <h3 className="ad-role-name">{meta.title}</h3>
                      <p className="ad-role-desc">{meta.desc}</p>
                    </div>

                    <label className="ad-click-cover" aria-label={`Toggle role ${r.code}`}>
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleRole(r.code)}
                        style={{
                          position: "absolute",
                          inset: 0,
                          width: "100%",
                          height: "100%",
                          opacity: 0,
                          cursor: "pointer",
                        }}
                      />
                    </label>
                  </div>
                );
              })}
          </div>
        </section>

        {/* Footer actions */}
        <footer className="ad-footer">
          <button
            type="button"
            className="ad-btn"
            onClick={() => nav(-1)}
            disabled={loading}
          >
            Hủy
          </button>

          <button
            type="submit"
            className="ad-btn-primary"
            disabled={loading}
          >
             <span
                style={{
                  width: 18,
                  height: 18,
                  borderRadius: 8,
                  display: "grid",
                  placeItems: "center",
                  background: "rgba(255,255,255,0.18)",
                  border: "1px solid rgba(255,255,255,0.22)",
                }}
                aria-hidden="true"
              >
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
                <path
                  d="M12 5v14M5 12h14"
                  stroke="white"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
              </svg>
            </span>
            {loading ? "Đang tạo..." : "Tạo người dùng"}
          </button>
        </footer>
      </form>
    </div>
  );
}
