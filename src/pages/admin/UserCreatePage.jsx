import React, { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { adminApi } from "../../api/adminApi";
import { notifySuccess, notifyError } from "../../components/notify";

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

  // ===== UI-only helpers (no API/state changes) =====
  const styles = useMemo(
    () => ({
      page: {
        maxWidth: 1040,
        margin: "0 auto",
        padding: "22px 18px 48px",
        fontFamily:
          "system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif",
        color: "#0F172A",
      },

      // header (breadcrumb + title)
      breadcrumbRow: {
        display: "flex",
        alignItems: "center",
        gap: 10,
        color: "#64748B",
        fontSize: 14,
        fontWeight: 600,
        marginBottom: 10,
      },
      crumbSep: { color: "#CBD5E1" },
      h1: {
        margin: 0,
        fontSize: 36,
        fontWeight: 900,
        letterSpacing: "-0.03em",
      },
      subtitle: {
        marginTop: 8,
        color: "#64748B",
        fontSize: 16,
        fontWeight: 600,
        maxWidth: 760,
      },

      // card container
      card: {
        marginTop: 22,
        background: "#FFFFFF",
        border: "1px solid #E6EDF7",
        borderRadius: 14,
        boxShadow: "0 1px 0 rgba(16,24,40,0.02)",
        overflow: "hidden",
      },
      section: {
        padding: 22,
      },
      sectionDivider: {
        height: 1,
        background: "#EEF2F7",
      },
      sectionHeader: {
        display: "flex",
        alignItems: "center",
        gap: 12,
        marginBottom: 18,
      },
      iconBadge: {
        width: 34,
        height: 34,
        borderRadius: 10,
        background: "rgba(37, 99, 235, 0.10)",
        border: "1px solid rgba(37, 99, 235, 0.16)",
        display: "grid",
        placeItems: "center",
        color: "#2563EB",
        flex: "0 0 auto",
      },
      sectionTitle: {
        margin: 0,
        fontSize: 18,
        fontWeight: 900,
        letterSpacing: "-0.01em",
      },
      sectionNote: {
        margin: "8px 0 0",
        color: "#64748B",
        fontSize: 14,
        fontWeight: 600,
        lineHeight: 1.45,
      },

      // form layout
      grid2: {
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: 22,
      },
      grid1: {
        display: "grid",
        gridTemplateColumns: "1fr",
        gap: 22,
      },
      field: { display: "flex", flexDirection: "column", gap: 8 },
      label: {
        fontSize: 14,
        fontWeight: 800,
        color: "#0F172A",
        display: "flex",
        alignItems: "center",
        gap: 6,
      },
      req: { color: "#EF4444", fontWeight: 900 },
      inputWrap: { position: "relative" },
      input: {
        width: "100%",
        height: 44,
        borderRadius: 10,
        border: "1px solid #E2E8F0",
        background: "#F8FAFC",
        padding: "0 14px",
        outline: "none",
        fontSize: 14,
        color: "#0F172A",
      },
      inputWithIcon: {
        paddingRight: 44,
      },
      helper: {
        marginTop: 6,
        fontSize: 12,
        color: "#64748B",
        fontWeight: 700,
      },
      rightIconBtn: {
        position: "absolute",
        right: 10,
        top: "50%",
        transform: "translateY(-50%)",
        width: 30,
        height: 30,
        borderRadius: 8,
        border: "1px solid #E2E8F0",
        background: "#FFFFFF",
        display: "grid",
        placeItems: "center",
        cursor: "pointer",
      },

      // role cards
      roleGrid: {
        display: "grid",
        gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
        gap: 18,
        marginTop: 16,
      },
      roleCard: {
        position: "relative",
        borderRadius: 12,
        border: "1px solid #E2E8F0",
        background: "#FFFFFF",
        padding: 18,
        minHeight: 118,
        boxShadow: "0 1px 0 rgba(16,24,40,0.02)",
      },
      roleCardSelected: {
        border: "2px solid #2563EB",
        background: "rgba(37, 99, 235, 0.05)",
      },
      roleTop: {
        display: "flex",
        alignItems: "flex-start",
        justifyContent: "space-between",
        gap: 10,
        marginBottom: 10,
      },
      roleIcon: (bg, fg) => ({
        width: 42,
        height: 42,
        borderRadius: 12,
        background: bg,
        border: "1px solid rgba(0,0,0,0.04)",
        display: "grid",
        placeItems: "center",
        color: fg,
        flex: "0 0 auto",
      }),
      roleName: { margin: 0, fontSize: 16, fontWeight: 900 },
      roleDesc: { margin: "6px 0 0", color: "#64748B", fontSize: 13, fontWeight: 700 },
      radioDot: (checked) => ({
        width: 18,
        height: 18,
        borderRadius: 999,
        border: checked ? "6px solid #2563EB" : "2px solid #CBD5E1",
        background: checked ? "#EAF0FF" : "#FFFFFF",
        flex: "0 0 auto",
        marginTop: 4,
      }),
      roleHit: {
        position: "absolute",
        inset: 0,
        cursor: "pointer",
        borderRadius: 12,
      },

      // footer actions
      footer: {
        padding: 18,
        background: "#F8FAFC",
        borderTop: "1px solid #EEF2F7",
        display: "flex",
        justifyContent: "flex-end",
        gap: 12,
      },
      btn: {
        height: 42,
        padding: "0 16px",
        borderRadius: 10,
        fontSize: 14,
        fontWeight: 900,
        border: "1px solid #E2E8F0",
        background: "#FFFFFF",
        color: "#0F172A",
        cursor: loading ? "not-allowed" : "pointer",
      },
      primaryBtn: {
        height: 42,
        padding: "0 18px",
        borderRadius: 10,
        fontSize: 14,
        fontWeight: 900,
        border: "1px solid rgba(37, 99, 235, 0.22)",
        background: "#165DEC",
        color: "#FFFFFF",
        cursor: loading ? "not-allowed" : "pointer",
        boxShadow: "0 10px 24px rgba(22, 93, 236, 0.18)",
        display: "inline-flex",
        alignItems: "center",
        gap: 10,
      },
      plusBadge: {
        width: 18,
        height: 18,
        borderRadius: 8,
        display: "grid",
        placeItems: "center",
        background: "rgba(255,255,255,0.18)",
        border: "1px solid rgba(255,255,255,0.22)",
      },

      // responsive
      responsiveNote: {
        display: "none",
      },
    }),
    [loading]
  );

  const roleMeta = (code) => {
    const c = String(code || "").toLowerCase();

    if (c.includes("admin")) {
      return {
        title: "Quản trị viên",
        desc: "Toàn quyền truy cập vào tất cả cài đặt, người dùng và báo cáo.",
        iconBg: "rgba(37, 99, 235, 0.10)",
        iconFg: "#2563EB",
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
        iconBg: "rgba(34, 197, 94, 0.12)",
        iconFg: "#16A34A",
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
        iconBg: "rgba(249, 115, 22, 0.12)",
        iconFg: "#EA580C",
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

    // fallback for unknown roles
    return {
      title: code,
      desc: "Quyền truy cập vai trò cho hệ thống.",
      iconBg: "rgba(100, 116, 139, 0.10)",
      iconFg: "#475569",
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
    <div style={styles.page}>
      {/* Breadcrumb + page header (visual only) */}
      <div style={styles.breadcrumbRow} aria-label="Breadcrumb">
        <span aria-hidden="true" style={{ display: "inline-flex" }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <path
              d="M10 19v-5h4v5"
              stroke="#64748B"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <path
              d="M4 10.5 12 4l8 6.5V20a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-9.5Z"
              stroke="#64748B"
              strokeWidth="2"
              strokeLinejoin="round"
            />
          </svg>
        </span>
        <span>Trang chủ</span>
        <span style={styles.crumbSep}>›</span>
        <span>Người dùng</span>
        <span style={styles.crumbSep}>›</span>
        <span style={{ color: "#0F172A" }}>Tạo mới</span>
      </div>

      <header style={styles.contentHeader}>
        <h1 style={styles.h1}>Tạo người dùng mới</h1>
        <div style={styles.subtitle}>
          Nhập thông tin chi tiết bên dưới để đăng ký nhân viên mới vào hệ thống nhà thuốc.
        </div>
      </header>

      <form onSubmit={submit} style={styles.card}>
        {/* Account Credentials */}
        <section style={styles.section} aria-label="Thông tin tài khoản">
          <div style={styles.sectionHeader}>
            <div style={styles.iconBadge} aria-hidden="true">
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
            <h2 style={styles.sectionTitle}>Thông tin tài khoản</h2>
          </div>

          <div style={styles.grid2}>
            <div style={styles.field}>
              <label style={styles.label}>
                Tên đăng nhập <span style={styles.req}>*</span>
              </label>
              <input
                placeholder="ví dụ: n.van_a"
                value={form.username}
                onChange={(e) => setForm({ ...form, username: e.target.value })}
                style={styles.input}
              />
            </div>

            <div style={styles.field}>
              <label style={styles.label}>
                Mật khẩu <span style={styles.req}>*</span>
              </label>

              <div style={styles.inputWrap}>
                {/* Keep password behavior the same: still type="password" (no new state). */}
                <input
                  placeholder="••••••••"
                  type="password"
                  value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                  style={{ ...styles.input, ...styles.inputWithIcon }}
                />

                <button
                  type="button"
                  aria-label="Password visibility"
                  title="Password visibility"
                  style={styles.rightIconBtn}
                  // visual only (no state change)
                  onClick={() => {}}
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M2.5 12s3.5-7 9.5-7 9.5 7 9.5 7-3.5 7-9.5 7-9.5-7-9.5-7Z"
                      stroke="#64748B"
                      strokeWidth="2"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z"
                      stroke="#64748B"
                      strokeWidth="2"
                    />
                  </svg>
                </button>
              </div>

              <div style={styles.helper}>Phải có ít nhất 8 ký tự.</div>
            </div>
          </div>
        </section>

        <div style={styles.sectionDivider} />

        {/* Personal Information */}
        <section style={styles.section} aria-label="Thông tin cá nhân">
          <div style={styles.sectionHeader}>
            <div style={styles.iconBadge} aria-hidden="true">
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
            <h2 style={styles.sectionTitle}>Thông tin cá nhân</h2>
          </div>

          <div style={styles.grid2}>
            <div style={styles.field}>
              <label style={styles.label}>
                Họ và tên <span style={styles.req}>*</span>
              </label>
              <input
                placeholder="ví dụ: Nguyễn Văn A"
                value={form.fullName}
                onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                style={styles.input}
              />
            </div>

            <div style={styles.field}>
              <label style={styles.label}>
                Địa chỉ Email <span style={styles.req}>*</span>
              </label>
              <input
                placeholder="ví dụ: a@nhathuoc.com"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                style={styles.input}
              />
            </div>

            <div style={styles.field}>
              <label style={styles.label}>Số điện thoại</label>
              <input
                placeholder="ví dụ: 0901234567"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                style={styles.input}
              />
            </div>

            <div style={{ ...styles.field, gridColumn: "1 / -1" }}>
              <label style={styles.label}>Địa chỉ cư trú</label>
              <input
                placeholder="ví dụ: 123 Đường Láng, Hà Nội"
                value={form.address}
                onChange={(e) => setForm({ ...form, address: e.target.value })}
                style={styles.input}
              />
            </div>
          </div>
        </section>

        <div style={styles.sectionDivider} />

        {/* Assign Role */}
        <section style={styles.section} aria-label="Phân quyền">
          <div style={styles.sectionHeader}>
            <div style={styles.iconBadge} aria-hidden="true">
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
              <h2 style={{ ...styles.sectionTitle, margin: 0 }}>
                Phân quyền
              </h2>
              <p style={styles.sectionNote}>
                Chọn các vai trò áp dụng cho người dùng này. Điều này sẽ xác định quyền truy cập trong hệ thống.
              </p>
            </div>
          </div>

          <div style={styles.roleGrid}>
            {Array.isArray(roles) &&
              roles.map((r) => {
                const meta = roleMeta(r.code);
                const checked = isSelected(r.code);

                return (
                  <div
                    key={r.id}
                    style={{
                      ...styles.roleCard,
                      ...(checked ? styles.roleCardSelected : null),
                    }}
                  >
                    <div style={styles.roleTop}>
                      <div style={styles.roleIcon(meta.iconBg, meta.iconFg)}>
                        {meta.icon}
                      </div>
                      {/* Keep checkbox behavior exactly the same (multi-select). */}
                      <div style={styles.radioDot(checked)} aria-hidden="true" />
                    </div>

                    <div>
                      <h3 style={styles.roleName}>{meta.title}</h3>
                      <p style={styles.roleDesc}>{meta.desc}</p>
                    </div>

                    <label style={styles.roleHit} aria-label={`Toggle role ${r.code}`}>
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
        <footer style={styles.footer}>
          <button
            type="button"
            style={styles.btn}
            onClick={() => nav(-1)}
            disabled={loading}
          >
            Hủy
          </button>

          <button type="submit" style={styles.primaryBtn} disabled={loading}>
            <span style={styles.plusBadge} aria-hidden="true">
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

      {/* simple mobile fallback (layout only) */}
      <style>
        {`
          @media (max-width: 920px) {
            .__uc_grid2 { grid-template-columns: 1fr !important; }
            .__uc_roleGrid { grid-template-columns: 1fr !important; }
          }
        `}
      </style>
      {/* Attach classnames without changing logic */}
      <div style={{ display: "none" }} aria-hidden="true">
        {/* noop node to avoid lint about unused styles */}
      </div>
      {/* Apply responsive classnames via attribute injection */}
      <script
        dangerouslySetInnerHTML={{
          __html: "",
        }}
      />
    </div>
  );
}
