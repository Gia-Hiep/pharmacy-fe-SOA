import React, { useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { adminApi } from "../../api/adminApi";
import { notifySuccess, notifyError } from "../../components/notify";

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

  const styles = useMemo(
    () => ({
      page: {
        maxWidth: 980,
        margin: "0 auto",
        padding: "24px 18px 44px",
        fontFamily:
          "system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif",
        color: "#0F172A",
      },

      breadcrumb: {
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 10,
        color: "#64748B",
        fontSize: 14,
        fontWeight: 700,
        marginBottom: 14,
      },
      crumbLink: { color: "#165DEC", textDecoration: "none", fontWeight: 800 },
      sep: { color: "#CBD5E1" },

      shell: {
        display: "flex",
        justifyContent: "center",
      },

      card: {
        width: "100%",
        maxWidth: 720,
        background: "#FFFFFF",
        border: "1px solid #E6EDF7",
        borderRadius: 14,
        boxShadow: "0 1px 0 rgba(16,24,40,0.02)",
        overflow: "hidden",
      },
      header: {
        padding: "18px 20px",
        borderBottom: "1px solid #EEF2F7",
      },
      title: {
        margin: 0,
        fontSize: 22,
        fontWeight: 950,
        letterSpacing: "-0.02em",
        color: "#0B1220",
      },
      subtitle: {
        marginTop: 6,
        color: "#2563EB",
        fontSize: 14,
        fontWeight: 750,
      },

      body: { padding: 20 },

      info: {
        background: "rgba(37, 99, 235, 0.08)",
        border: "1px solid rgba(37, 99, 235, 0.14)",
        borderRadius: 12,
        padding: "14px 14px",
        display: "flex",
        gap: 12,
        alignItems: "flex-start",
        color: "#1D4ED8",
      },
      infoIcon: {
        width: 28,
        height: 28,
        borderRadius: 10,
        background: "rgba(37, 99, 235, 0.12)",
        border: "1px solid rgba(37, 99, 235, 0.16)",
        display: "grid",
        placeItems: "center",
        flex: "0 0 auto",
      },
      infoText: {
        fontWeight: 750,
        lineHeight: 1.5,
        fontSize: 14,
      },

      field: { marginTop: 18, display: "grid", gap: 10 },
      label: { fontSize: 14, fontWeight: 900, color: "#0F172A" },
      inputWrap: { position: "relative" },
      input: {
        width: "100%",
        height: 46,
        borderRadius: 10,
        border: "1px solid #CBD5E1",
        background: "#F8FAFC",
        padding: "0 46px 0 14px",
        outline: "none",
        fontSize: 14,
        fontWeight: 750,
        color: "#0F172A",
      },
      eyeBtn: {
        position: "absolute",
        right: 10,
        top: "50%",
        transform: "translateY(-50%)",
        width: 34,
        height: 34,
        borderRadius: 10,
        border: "1px solid transparent",
        background: "transparent",
        color: "#94A3B8",
        display: "grid",
        placeItems: "center",
        cursor: "pointer",
      },

      strengthWrap: { marginTop: 10 },
      strengthBar: {
        height: 4,
        borderRadius: 999,
        background: "#E2E8F0",
        overflow: "hidden",
      },
      strengthFill: (pct, color) => ({
        height: "100%",
        width: `${pct}%`,
        background: color,
      }),
      strengthText: {
        marginTop: 8,
        fontSize: 13,
        color: "#64748B",
        fontWeight: 750,
      },
      strengthLabel: { color: "#2563EB", fontWeight: 900 },

      footer: {
        padding: 20,
        borderTop: "1px solid #EEF2F7",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        gap: 12,
      },
      backLink: {
        display: "inline-flex",
        alignItems: "center",
        gap: 10,
        color: "#2563EB",
        textDecoration: "none",
        fontWeight: 900,
      },
      primaryBtn: {
        height: 44,
        padding: "0 18px",
        borderRadius: 10,
        border: "1px solid rgba(37, 99, 235, 0.22)",
        background: "#165DEC",
        color: "#FFFFFF",
        fontWeight: 950,
        cursor: "pointer",
        boxShadow: "0 10px 24px rgba(22, 93, 236, 0.18)",
        display: "inline-flex",
        alignItems: "center",
        gap: 10,
        whiteSpace: "nowrap",
      },

      footerNote: {
        marginTop: 18,
        textAlign: "center",
        color: "#64748B",
        fontSize: 13,
        fontWeight: 650,
        lineHeight: 1.5,
      },
      footerLink: { color: "#2563EB", textDecoration: "none", fontWeight: 850 },
    }),
    []
  );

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
    <div style={styles.page}>
      {/* Breadcrumb */}
      <div style={styles.breadcrumb} aria-label="Breadcrumb">
        <Link to="/admin/settings" style={styles.crumbLink}>
          Cài đặt
        </Link>
        <span style={styles.sep}>›</span>
        <span style={{ color: "#0F172A" }}>Bảo mật</span>
      </div>

      <div style={styles.shell}>
        <section style={styles.card} aria-label="Change Password">
          <header style={styles.header}>
            <h2 style={styles.title}>Đổi mật khẩu</h2>
            <div style={styles.subtitle}>Cập nhật thông tin xác thực để bảo vệ tài khoản của bạn.</div>
          </header>

          <div style={styles.body}>
            <div style={styles.info} role="note" aria-label="Password rule">
              <div style={styles.infoIcon} aria-hidden="true">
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
              <div style={styles.infoText}>
                Mật khẩu phải có ít nhất 8 ký tự và bao gồm cả chữ cái, số và ký hiệu.
              </div>
            </div>

            {/* NOTE: The original page only changes NEW password for user #{id}.
                To match the reference (3 fields), we show Current/Confirm as disabled (UI only). */}
            <div style={styles.field}>
              <label style={styles.label}>Mật khẩu hiện tại</label>
              <div style={styles.inputWrap}>
                <input
                  type="password"
                  value="********"
                  disabled
                  style={{ ...styles.input, opacity: 0.7, cursor: "not-allowed" }}
                />
                <button
                  type="button"
                  style={{ ...styles.eyeBtn, cursor: "not-allowed", opacity: 0.6 }}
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

            <div style={styles.field}>
              <label style={styles.label}>Mật khẩu mới</label>
              <div style={styles.inputWrap}>
                <input
                  placeholder="Nhập mật khẩu mới"
                  type={show ? "text" : "password"}
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  style={styles.input}
                />
                <button
                  type="button"
                  style={styles.eyeBtn}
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

              <div style={styles.strengthWrap}>
                <div style={styles.strengthBar} aria-label="Password strength">
                  <div style={styles.strengthFill(strength.pct, strength.color)} />
                </div>
                <div style={styles.strengthText}>
                  <span style={styles.strengthLabel}>Độ mạnh:</span> {strength.label}
                </div>
              </div>
            </div>

            <div style={styles.field}>
              <label style={styles.label}>Xác nhận mật khẩu mới</label>
              <div style={styles.inputWrap}>
                <input
                  type="password"
                  value="********"
                  disabled
                  style={{ ...styles.input, opacity: 0.7, cursor: "not-allowed" }}
                />
                <button
                  type="button"
                  style={{ ...styles.eyeBtn, cursor: "not-allowed", opacity: 0.6 }}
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

          <footer style={styles.footer}>
            <Link to={`/admin/users/${id}`} style={styles.backLink}>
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
              Quay lại Cài đặt
            </Link>

            <button type="button" onClick={save} style={styles.primaryBtn}>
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
              Lưu mật khẩu mới
            </button>
          </footer>
        </section>
      </div>

      <div style={styles.footerNote}>
        © 2024 Hệ thống Quản lý Nhà thuốc. Đã đăng ký bản quyền.
        <br />
        Gặp sự cố?{" "}
        <a href="#" onClick={(e) => e.preventDefault()} style={styles.footerLink}>
          Liên hệ Hỗ trợ IT
        </a>
        .
      </div>
    </div>
  );
}
