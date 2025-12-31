import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { authApi } from "../api/authApi";
import { useAuth } from "../auth/AuthProvider";
import { notifySuccess, notifyError } from "../components/notify";

export default function LoginPage() {
  const [username, setUsername] = useState("admin");
  const [password, setPassword] = useState("anhhiepdz");
  const [loading, setLoading] = useState(false);

  const nav = useNavigate();
  const { login } = useAuth();

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await authApi.login(username, password);
      login(response.data);
      notifySuccess("Đăng nhập thành công");

      setTimeout(() => {
        nav("/", { replace: true });
      }, 100);
    } catch (e) {
      const errorMessage =
        e?.response?.data?.message || e?.message || "Đăng nhập thất bại";
      notifyError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="login-page">
      <section className="login-card">
        <div className="login-header-bar" />

        <div className="login-content">
          {/* Logo */}
          <div className="login-logo">
            <span className="logo-icon">+</span>
          </div>

          <h1 className="login-title">PharmaCore</h1>
          <p className="login-subtitle">
            Chào mừng trở lại! Vui lòng đăng nhập để truy cập trang quản lý.
          </p>

          <form onSubmit={submit} className="login-form">
            {/* Username */}
            <div className="form-group">
              <label htmlFor="username">Tên đăng nhập</label>
              <div className="input-wrapper">
                <input
                  id="username"
                  type="text"
                  placeholder="Nhập ID hoặc Email"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required
                />
                <span className="input-icon">👤</span>
              </div>
            </div>

            {/* Password */}
            <div className="form-group">
              <div className="password-label">
                <label htmlFor="password">Mật khẩu</label>
                <button
                  type="button"
                  className="link-button"
                  tabIndex={-1}
                >
                  Quên mật khẩu?
                </button>
              </div>

              <div className="input-wrapper">
                <input
                  id="password"
                  type="password"
                  placeholder="Nhập mật khẩu..."
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                <span className="input-icon">👁</span>
              </div>
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="login-button"
              disabled={loading}
            >
              {loading ? "Đang đăng nhập..." : "Đăng nhập →"}
            </button>
          </form>

          <div className="login-footer">
            <span>Cần hỗ trợ truy cập?</span>
            <button type="button" className="link-button">
              Liên hệ IT
            </button>
          </div>
        </div>
      </section>

      {/* Styles scoped to this page */}
      <style>{`
        .login-page {
          min-height: 100vh;
          background: #f5f7fb;
          display: flex;
          align-items: center;
          justify-content: center;
          font-family: system-ui, -apple-system, BlinkMacSystemFont, sans-serif;
        }

        .login-card {
          width: 380px;
          background: #ffffff;
          border-radius: 12px;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.08);
          overflow: hidden;
        }

        .login-header-bar {
          height: 6px;
          background: #1e5eff;
        }

        .login-content {
          padding: 32px 28px 28px;
          text-align: center;
        }

        .login-logo {
          width: 56px;
          height: 56px;
          margin: 0 auto 12px;
          border-radius: 12px;
          background: #eef3ff;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .logo-icon {
          font-size: 28px;
          color: #1e5eff;
          font-weight: 700;
        }

        .login-title {
          margin: 8px 0 6px;
          font-size: 22px;
          font-weight: 700;
          color: #111827;
        }

        .login-subtitle {
          margin-bottom: 24px;
          font-size: 13px;
          color: #6b7280;
          line-height: 1.5;
        }

        .login-form {
          text-align: left;
        }

        .form-group {
          margin-bottom: 16px;
        }

        label {
          display: block;
          margin-bottom: 6px;
          font-size: 13px;
          font-weight: 600;
          color: #374151;
        }

        .password-label {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .input-wrapper {
          position: relative;
        }

        input {
          width: 100%;
          padding: 10px 36px 10px 12px;
          border-radius: 8px;
          border: 1px solid #d1d5db;
          font-size: 14px;
          outline: none;
        }

        input:focus {
          border-color: #1e5eff;
          box-shadow: 0 0 0 2px rgba(30, 94, 255, 0.15);
        }

        .input-icon {
          position: absolute;
          right: 10px;
          top: 50%;
          transform: translateY(-50%);
          font-size: 14px;
          color: #9ca3af;
          pointer-events: none;
        }

        .login-button {
          margin-top: 8px;
          width: 100%;
          padding: 12px;
          background: #1e5eff;
          color: #ffffff;
          font-size: 15px;
          font-weight: 600;
          border: none;
          border-radius: 8px;
          cursor: pointer;
        }

        .login-button:disabled {
          opacity: 0.7;
          cursor: not-allowed;
        }

        .login-footer {
          margin-top: 20px;
          padding-top: 14px;
          border-top: 1px solid #e5e7eb;
          font-size: 12px;
          color: #6b7280;
          display: flex;
          justify-content: center;
          gap: 4px;
        }

        .link-button {
          background: none;
          border: none;
          color: #1e5eff;
          font-size: 12px;
          cursor: pointer;
          padding: 0;
        }
      `}</style>
    </main>
  );
}
