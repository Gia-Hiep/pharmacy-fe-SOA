import React, { useEffect, useState, useCallback, useMemo } from "react";
import { Link, useParams } from "react-router-dom";
import { adminApi } from "../../api/adminApi";
import { notifySuccess, notifyError } from "../../components/notify";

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

  const styles = useMemo(
    () => ({
      page: {
        maxWidth: 1120,
        margin: "0 auto",
        padding: "22px 18px 48px",
        fontFamily:
          "system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif",
        color: "#0F172A",
      },

      // breadcrumb
      breadcrumbRow: {
        display: "flex",
        alignItems: "center",
        gap: 10,
        color: "#64748B",
        fontSize: 14,
        fontWeight: 600,
        marginBottom: 12,
      },
      crumbSep: { color: "#CBD5E1" },

      // top profile card
      heroCard: {
        background: "#FFFFFF",
        border: "1px solid #E6EDF7",
        borderRadius: 14,
        boxShadow: "0 1px 0 rgba(16,24,40,0.02)",
        padding: 18,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 18,
      },
      heroLeft: { display: "flex", alignItems: "center", gap: 16, minWidth: 0 },
      avatar: {
        width: 64,
        height: 64,
        borderRadius: 999,
        background: "linear-gradient(180deg, #F1F5F9, #FFFFFF)",
        border: "1px solid #E2E8F0",
        boxShadow: "0 6px 18px rgba(15, 23, 42, 0.06)",
        display: "grid",
        placeItems: "center",
        overflow: "hidden",
        flex: "0 0 auto",
      },
      avatarInner: {
        width: 56,
        height: 56,
        borderRadius: 999,
        background: "#EEF2FF",
        border: "1px solid rgba(99, 102, 241, 0.18)",
        display: "grid",
        placeItems: "center",
        color: "#4F46E5",
        fontWeight: 900,
        fontSize: 18,
      },
      heroText: { minWidth: 0 },
      name: {
        margin: 0,
        fontSize: 28,
        fontWeight: 900,
        letterSpacing: "-0.03em",
        color: "#0B1220",
        whiteSpace: "nowrap",
        overflow: "hidden",
        textOverflow: "ellipsis",
        maxWidth: 520,
      },
      metaRow: {
        marginTop: 6,
        display: "flex",
        flexWrap: "wrap",
        gap: 10,
        alignItems: "center",
        color: "#64748B",
        fontWeight: 700,
        fontSize: 14,
      },
      metaDot: { color: "#CBD5E1" },
      lastLogin: {
        marginTop: 6,
        display: "flex",
        alignItems: "center",
        gap: 8,
        color: "#94A3B8",
        fontSize: 13,
        fontWeight: 700,
      },

      heroActions: { display: "flex", gap: 12, alignItems: "center" },
      actionLinkBtn: {
        display: "inline-flex",
        alignItems: "center",
        gap: 10,
        padding: "10px 14px",
        borderRadius: 10,
        border: "1px solid #E2E8F0",
        background: "#FFFFFF",
        textDecoration: "none",
        color: "#0F172A",
        fontWeight: 900,
        fontSize: 14,
        boxShadow: "0 1px 0 rgba(16,24,40,0.02)",
        whiteSpace: "nowrap",
      },

      // main grid
      grid: {
        marginTop: 18,
        display: "grid",
        gridTemplateColumns: "1.35fr 0.65fr",
        gap: 18,
        alignItems: "start",
      },

      card: {
        background: "#FFFFFF",
        border: "1px solid #E6EDF7",
        borderRadius: 14,
        boxShadow: "0 1px 0 rgba(16,24,40,0.02)",
        overflow: "hidden",
      },
      cardHeader: {
        padding: "16px 18px",
        borderBottom: "1px solid #EEF2F7",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      },
      cardTitle: {
        margin: 0,
        fontSize: 18,
        fontWeight: 900,
        letterSpacing: "-0.01em",
        color: "#0B1220",
      },
      cardHint: {
        fontSize: 12,
        fontWeight: 900,
        letterSpacing: "0.12em",
        color: "#94A3B8",
      },

      cardBody: { padding: 18 },

      // fields
      fieldsGrid: {
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: 16,
      },
      field: { display: "flex", flexDirection: "column", gap: 8 },
      fieldFull: { gridColumn: "1 / -1" },
      label: { fontSize: 14, fontWeight: 900, color: "#0F172A" },
      inputWrap: { position: "relative" },
      inputIcon: {
        position: "absolute",
        left: 12,
        top: "50%",
        transform: "translateY(-50%)",
        color: "#94A3B8",
      },
      input: {
        width: "100%",
        height: 44,
        borderRadius: 10,
        border: "1px solid #CBD5E1",
        background: "#F8FAFC",
        padding: "0 14px 0 42px",
        outline: "none",
        fontSize: 14,
        fontWeight: 700,
        color: "#0F172A",
      },
      textarea: {
        width: "100%",
        minHeight: 90,
        borderRadius: 10,
        border: "1px solid #CBD5E1",
        background: "#F8FAFC",
        padding: "12px 14px",
        outline: "none",
        fontSize: 14,
        fontWeight: 700,
        color: "#0F172A",
        resize: "vertical",
      },

      // footer buttons (left card)
      cardFooter: {
        padding: 18,
        borderTop: "1px solid #EEF2F7",
        display: "flex",
        justifyContent: "flex-end",
        gap: 12,
      },
      btn: {
        height: 40,
        padding: "0 14px",
        borderRadius: 10,
        border: "1px solid #E2E8F0",
        background: "#FFFFFF",
        color: "#0F172A",
        fontWeight: 900,
        cursor: "pointer",
      },
      btnPrimary: {
        height: 40,
        padding: "0 16px",
        borderRadius: 10,
        border: "1px solid rgba(37, 99, 235, 0.22)",
        background: "#165DEC",
        color: "#FFFFFF",
        fontWeight: 900,
        cursor: "pointer",
        boxShadow: "0 10px 24px rgba(22, 93, 236, 0.18)",
        display: "inline-flex",
        alignItems: "center",
        gap: 10,
      },

      // right column cards
      rightStack: { display: "grid", gap: 18 },

      statusTitle: {
        margin: 0,
        fontSize: 13,
        fontWeight: 900,
        letterSpacing: "0.06em",
        color: "#64748B",
      },
      statusRow: {
        marginTop: 10,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 12,
      },
      statusPill: (active) => ({
        display: "inline-flex",
        alignItems: "center",
        gap: 10,
        fontWeight: 900,
        fontSize: 16,
        color: active ? "#059669" : "#DC2626",
      }),
      statusDot: (active) => ({
        width: 14,
        height: 14,
        borderRadius: 999,
        background: active ? "#22C55E" : "#EF4444",
        boxShadow: active
          ? "0 0 0 4px rgba(34, 197, 94, 0.18)"
          : "0 0 0 4px rgba(239, 68, 68, 0.18)",
      }),
      togglePill: (active) => ({
        width: 54,
        height: 28,
        borderRadius: 999,
        border: "1px solid #E2E8F0",
        background: active ? "#165DEC" : "#E2E8F0",
        position: "relative",
        cursor: "pointer",
        flex: "0 0 auto",
        display: "inline-block",
      }),
      toggleKnob: (active) => ({
        position: "absolute",
        top: 3,
        left: active ? 28 : 3,
        width: 22,
        height: 22,
        borderRadius: 999,
        background: "#FFFFFF",
        boxShadow: "0 6px 14px rgba(15, 23, 42, 0.16)",
        display: "grid",
        placeItems: "center",
        color: active ? "#165DEC" : "#94A3B8",
        transition: "left 120ms ease",
      }),
      statusDesc: {
        marginTop: 14,
        color: "#64748B",
        fontSize: 14,
        fontWeight: 700,
        lineHeight: 1.55,
      },
      dangerBtn: {
        marginTop: 14,
        width: "100%",
        height: 42,
        borderRadius: 10,
        border: "1px solid rgba(239, 68, 68, 0.25)",
        background: "rgba(239, 68, 68, 0.08)",
        color: "#DC2626",
        fontWeight: 900,
        cursor: "pointer",
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 10,
      },

      // assigned roles chips
      rolesHeaderRow: {
        padding: "14px 18px",
        borderBottom: "1px solid #EEF2F7",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      },
      rolesTitle: {
        margin: 0,
        fontSize: 13,
        fontWeight: 900,
        letterSpacing: "0.06em",
        color: "#64748B",
      },
      addLink: {
        color: "#165DEC",
        textDecoration: "none",
        fontWeight: 900,
      },
      chips: { padding: 18, display: "grid", gap: 10 },
      chip: {
        display: "inline-flex",
        alignItems: "center",
        gap: 10,
        padding: "8px 12px",
        borderRadius: 999,
        border: "1px solid #E2E8F0",
        background: "#F8FAFC",
        width: "fit-content",
        fontWeight: 900,
        fontSize: 12,
        color: "#0F172A",
      },
      chipPrimary: {
        borderColor: "rgba(37, 99, 235, 0.25)",
        background: "rgba(37, 99, 235, 0.08)",
        color: "#165DEC",
      },
      chipIcon: { color: "currentColor" },
      chipX: {
        width: 20,
        height: 20,
        borderRadius: 999,
        border: "1px solid rgba(148, 163, 184, 0.45)",
        display: "grid",
        placeItems: "center",
        color: "#64748B",
      },
      roleNote: {
        padding: "0 18px 18px",
        color: "#94A3B8",
        fontSize: 13,
        fontWeight: 700,
      },

      // responsive
      responsiveCss: `
        @media (max-width: 980px) {
          .__ud_grid { grid-template-columns: 1fr !important; }
        }
        @media (max-width: 760px) {
          .__ud_fields { grid-template-columns: 1fr !important; }
          .__ud_actions { flex-wrap: wrap !important; justify-content: flex-start !important; }
        }
      `,
    }),
    []
  );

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
    // mimic reference: show a single role label in the header
    return list[0];
  };

  if (loading) return <div style={{ padding: 20 }}>Đang tải...</div>;
  if (!u)
    return (
      <div style={{ color: "crimson", padding: 20 }}>
        Không tìm thấy người dùng
      </div>
    );

  return (
    <div style={styles.page}>
      <style>{styles.responsiveCss}</style>

      {/* Breadcrumb */}
      <div style={styles.breadcrumbRow} aria-label="Điều hướng">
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
        <span style={{ color: "#0F172A" }}>Chi tiết người dùng</span>
      </div>

      {/* Top profile card */}
      <section style={styles.heroCard} aria-label="Tiêu đề người dùng">
        <div style={styles.heroLeft}>
          <div style={styles.avatar} aria-hidden="true">
            <div style={styles.avatarInner}>{initials(u)}</div>
          </div>

          <div style={styles.heroText}>
            <h1 style={styles.name}>
              {u.fullName || u.username || `User #${u.id}`}
            </h1>
            <div style={styles.metaRow}>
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

              <span style={styles.metaDot}>•</span>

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

            {/* No real last-login data in current API payload, keep visual placeholder only */}
            <div style={styles.lastLogin}>
              <span aria-hidden="true">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M12 8v4l3 2"
                    stroke="#94A3B8"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M12 22a10 10 0 1 0-10-10 10 10 0 0 0 10 10Z"
                    stroke="#94A3B8"
                    strokeWidth="2"
                  />
                </svg>
              </span>
              <span>Lần đăng nhập gần nhất: —</span>
            </div>
          </div>
        </div>

        <div style={styles.heroActions} className="__ud_actions">
          <Link to="/admin/users" style={styles.actionLinkBtn}>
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
            Quay lại danh sách
          </Link>

          <Link to={`/admin/users/${id}/password`} style={styles.actionLinkBtn}>
            <span aria-hidden="true">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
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
      <div style={styles.grid} className="__ud_grid">
        {/* Left: Personal Information */}
        <section style={styles.card} aria-label="Thông tin cá nhân">
          <header style={styles.cardHeader}>
            <h2 style={styles.cardTitle}>Thông tin cá nhân</h2>
            <span style={styles.cardHint}>CHẾ ĐỘ CHỈNH SỬA</span>
          </header>

          <div style={styles.cardBody}>
            <div style={styles.fieldsGrid} className="__ud_fields">
              <div style={{ ...styles.field, ...styles.fieldFull }}>
                <label style={styles.label}>Họ và tên</label>
                <div style={styles.inputWrap}>
                  <span style={styles.inputIcon} aria-hidden="true">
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
                    style={styles.input}
                  />
                </div>
              </div>

              <div style={styles.field}>
                <label style={styles.label}>Tên đăng nhập</label>
                <div style={styles.inputWrap}>
                  <span style={styles.inputIcon} aria-hidden="true">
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
                  <input value={u.username || ""} readOnly style={styles.input} />
                </div>
              </div>

              <div style={styles.field}>
                <label style={styles.label}>Số điện thoại</label>
                <div style={styles.inputWrap}>
                  <span style={styles.inputIcon} aria-hidden="true">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                      <path
                        d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07A19.5 19.5 0 0 1 3.15 10.8 19.8 19.8 0 0 1 .08 2.18 2 2 0 0 1 2.06 0h3a2 2 0 0 1 2 1.72c.12.86.3 1.7.54 2.5a2 2 0 0 1-.45 2.11L6.1 7.39a16 16 0 0 0 10.51 10.51l1.06-1.05a2 2 0 0 1 2.11-.45c.8.24 1.64.42 2.5.54A2 2 0 0 1 22 16.92Z"
                        fill="currentColor"
                        opacity="0.2"
                      />
                      <path
                        d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07A19.5 19.5 0 0 1 3.15 10.8 19.8 19.8 0 0 1 .08 2.18 2 2 0 0 1 2.06 0h3a2 2 0 0 1 2 1.72c.12.86.3 1.7.54 2.5a2 2 0 0 1-.45 2.11L6.1 7.39a16 16 0 0 0 10.51 10.51l1.06-1.05a2 2 0 0 1 2.11-.45c.8.24 1.64.42 2.5.54A2 2 0 0 1 22 16.92Z"
                        stroke="currentColor"
                        strokeWidth="1.2"
                        fill="none"
                      />
                    </svg>
                  </span>
                  <input
                    value={u.phone || ""}
                    onChange={(e) => setU({ ...u, phone: e.target.value })}
                    style={styles.input}
                  />
                </div>
              </div>

              <div style={{ ...styles.field, ...styles.fieldFull }}>
                <label style={styles.label}>Email</label>
                <div style={styles.inputWrap}>
                  <span style={styles.inputIcon} aria-hidden="true">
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
                    style={styles.input}
                  />
                </div>
              </div>

              <div style={{ ...styles.field, ...styles.fieldFull }}>
                <label style={styles.label}>Địa chỉ</label>
                <textarea
                  value={u.address || ""}
                  onChange={(e) => setU({ ...u, address: e.target.value })}
                  style={styles.textarea}
                />
              </div>
            </div>
          </div>

          <footer style={styles.cardFooter}>
            <button type="button" style={styles.btn} onClick={load}>
              Hủy
            </button>
            <button type="button" style={styles.btnPrimary} onClick={save}>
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
              Lưu thay đổi
            </button>
          </footer>
        </section>

        {/* Right stack */}
        <aside style={styles.rightStack} aria-label="Thanh bên">
          {/* Account Status */}
          <section style={styles.card} aria-label="Trạng thái tài khoản">
            <div style={{ padding: 18 }}>
              <div style={styles.statusTitle}>TRẠNG THÁI TÀI KHOẢN</div>

              <div style={styles.statusRow}>
                <div style={styles.statusPill(!!u.active)}>
                  <span style={styles.statusDot(!!u.active)} />
                  {u.active ? "Hoạt động" : "Vô hiệu hóa"}
                </div>

                {/* Toggle visual matches reference but uses same toggle() handler */}
                <button
                  type="button"
                  onClick={toggle}
                  style={{
                    border: "none",
                    background: "transparent",
                    padding: 0,
                    cursor: "pointer",
                  }}
                  aria-label="Bật/tắt trạng thái tài khoản"
                  title="Bật/tắt trạng thái tài khoản"
                >
                  <span style={styles.togglePill(!!u.active)}>
                    <span style={styles.toggleKnob(!!u.active)}>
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

              <div style={styles.statusDesc}>
                Vô hiệu hóa tài khoản sẽ thu hồi toàn bộ quyền truy cập ngay lập tức. Người
                dùng sẽ không thể đăng nhập vào hệ thống.
              </div>

              <button type="button" style={styles.dangerBtn} onClick={toggle}>
                <span aria-hidden="true">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Z"
                      stroke="#DC2626"
                      strokeWidth="2"
                    />
                    <path
                      d="M15 9 9 15M9 9l6 6"
                      stroke="#DC2626"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
                {u.active ? "Vô hiệu hóa tài khoản" : "Kích hoạt tài khoản"}
              </button>
            </div>
          </section>

          {/* Assigned Roles */}
          <section style={styles.card} aria-label="Vai trò được gán">
            <div style={styles.rolesHeaderRow}>
              <div style={styles.rolesTitle}>VAI TRÒ ĐƯỢC GÁN</div>
              <Link to={`/admin/users/${id}/roles`} style={styles.addLink}>
                + Thêm
              </Link>
            </div>

            <div style={styles.chips}>
              {(u.roles || []).map((r, idx) => (
                <div
                  key={`${r}-${idx}`}
                  style={{
                    ...styles.chip,
                    ...(idx === 0 ? styles.chipPrimary : null),
                  }}
                >
                  <span style={styles.chipIcon} aria-hidden="true">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                      <path
                        d="M12 2 19 6v6c0 5-3 9-7 10C8 21 5 17 5 12V6l7-4Z"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                  {String(r).toUpperCase()}
                  <span style={styles.chipX} aria-hidden="true">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
                      <path
                        d="M6 6l12 12M18 6 6 18"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                      />
                    </svg>
                  </span>
                </div>
              ))}
              {(u.roles || []).length === 0 && (
                <div style={{ color: "#94A3B8", fontWeight: 800, fontSize: 13 }}>
                  Chưa gán vai trò nào.
                </div>
              )}
            </div>

            <div style={styles.roleNote}>
              Người dùng có vai trò <b>Dược sĩ</b> sẽ có quyền truy cập module xử lý đơn thuốc
              và cấp phát thuốc.
            </div>
          </section>

          {/* Optional security info card (visual only) */}
          <section style={styles.card} aria-label="Kiểm tra bảo mật">
            <div style={{ padding: 16, display: "flex", alignItems: "center", gap: 12 }}>
              <div
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: 12,
                  background: "rgba(245, 158, 11, 0.14)",
                  border: "1px solid rgba(245, 158, 11, 0.22)",
                  display: "grid",
                  placeItems: "center",
                  color: "#B45309",
                  flex: "0 0 auto",
                }}
                aria-hidden="true"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M12 2 19 6v6c0 5-3 9-7 10C8 21 5 17 5 12V6l7-4Z"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <div style={{ minWidth: 0, flex: 1 }}>
                <div style={{ fontWeight: 900, color: "#0F172A" }}>Kiểm tra bảo mật</div>
                <div style={{ color: "#64748B", fontWeight: 700, fontSize: 13 }}>
                  2FA hiện đang{" "}
                  <span style={{ color: "#DC2626", fontWeight: 900 }}>tắt</span>.
                </div>
              </div>
              <a
                href="#"
                onClick={(e) => e.preventDefault()}
                style={{ color: "#165DEC", fontWeight: 900, textDecoration: "none" }}
              >
                Thiết lập
              </a>
            </div>
          </section>
        </aside>
      </div>
    </div>
  );
}
