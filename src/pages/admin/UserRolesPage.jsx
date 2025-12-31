import React, { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { adminApi } from "../../api/adminApi";
import { notifySuccess, notifyError } from "../../components/notify";

export default function UserRolesPage() {
  const { id } = useParams();
  const [roles, setRoles] = useState([]);
  const [u, setU] = useState(null);
  const [selected, setSelected] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const [rs, ud] = await Promise.all([
          adminApi.listRoles(),
          adminApi.getUser(id),
        ]);
        setRoles(Array.isArray(rs) ? rs : rs?.data || []);
        setU(ud.data);
        setSelected(ud.data.roles || []);
      } catch (e) {
        notifyError(e?.response?.data?.message || e?.message || "Tải dữ liệu thất bại");
      } finally {
        setLoading(false);
      }
    })();
  }, [id]);

  const toggle = (code) => {
    setSelected((s) =>
      s.includes(code) ? s.filter((x) => x !== code) : [...s, code]
    );
  };

  const save = async () => {
    try {
      await adminApi.setRoles(id, selected);
      notifySuccess("Cập nhật vai trò thành công");
      const ud = await adminApi.getUser(id);
      setU(ud.data);
      setSelected(ud.data.roles || []);
    } catch (e) {
      notifyError(
        e?.response?.data?.message || e?.message || "Lưu vai trò thất bại"
      );
    }
  };

  const styles = useMemo(
    () => ({
      page: {
        maxWidth: 1120,
        margin: "0 auto",
        padding: "22px 18px 52px",
        fontFamily:
          "system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif",
        color: "#0F172A",
      },

      // breadcrumb row
      breadcrumb: {
        display: "flex",
        alignItems: "center",
        gap: 10,
        color: "#64748B",
        fontSize: 14,
        fontWeight: 700,
        marginBottom: 10,
      },
      sep: { color: "#CBD5E1" },

      // header
      headerRow: {
        display: "flex",
        alignItems: "flex-start",
        justifyContent: "space-between",
        gap: 16,
        marginBottom: 16,
      },
      h1: {
        margin: 0,
        fontSize: 36,
        fontWeight: 950,
        letterSpacing: "-0.03em",
        color: "#0B1220",
      },
      sub: {
        marginTop: 8,
        color: "#64748B",
        fontSize: 16,
        fontWeight: 650,
      },
      headerActions: { display: "flex", gap: 12, alignItems: "center" },
      btn: {
        height: 40,
        padding: "0 14px",
        borderRadius: 10,
        border: "1px solid #E2E8F0",
        background: "#FFFFFF",
        color: "#0F172A",
        fontWeight: 900,
        cursor: "pointer",
        textDecoration: "none",
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        whiteSpace: "nowrap",
      },
      btnPrimary: {
        height: 40,
        padding: "0 16px",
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

      // main grid
      grid: {
        display: "grid",
        gridTemplateColumns: "1.55fr 0.85fr",
        gap: 18,
        alignItems: "start",
      },

      // user info card
      userCard: {
        background: "#FFFFFF",
        border: "1px solid #E6EDF7",
        borderRadius: 14,
        boxShadow: "0 1px 0 rgba(16,24,40,0.02)",
        padding: 18,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 16,
        marginBottom: 16,
      },
      userLeft: { display: "flex", alignItems: "center", gap: 16, minWidth: 0 },
      avatar: {
        width: 64,
        height: 64,
        borderRadius: 999,
        background: "#FFFFFF",
        border: "1px solid #E2E8F0",
        boxShadow: "0 8px 18px rgba(15, 23, 42, 0.08)",
        display: "grid",
        placeItems: "center",
        overflow: "hidden",
        flex: "0 0 auto",
      },
      avatarInner: {
        width: 56,
        height: 56,
        borderRadius: 999,
        background: "rgba(37, 99, 235, 0.10)",
        border: "1px solid rgba(37, 99, 235, 0.16)",
        display: "grid",
        placeItems: "center",
        color: "#165DEC",
        fontWeight: 950,
        fontSize: 18,
      },
      userNameRow: {
        display: "flex",
        alignItems: "center",
        gap: 10,
        flexWrap: "wrap",
      },
      userName: {
        margin: 0,
        fontSize: 20,
        fontWeight: 950,
        color: "#0B1220",
      },
      statusPill: {
        display: "inline-flex",
        alignItems: "center",
        padding: "5px 10px",
        borderRadius: 999,
        background: "rgba(34, 197, 94, 0.12)",
        border: "1px solid rgba(34, 197, 94, 0.18)",
        color: "#16A34A",
        fontSize: 12,
        fontWeight: 950,
        whiteSpace: "nowrap",
      },
      statusPillOff: {
        background: "rgba(239, 68, 68, 0.10)",
        border: "1px solid rgba(239, 68, 68, 0.18)",
        color: "#DC2626",
      },
      userMeta: {
        marginTop: 6,
        color: "#64748B",
        fontSize: 14,
        fontWeight: 750,
        display: "flex",
        flexWrap: "wrap",
        gap: 10,
        alignItems: "center",
      },
      metaDot: { color: "#CBD5E1" },

      // role list
      sectionLabel: {
        margin: "10px 0 10px",
        fontSize: 13,
        fontWeight: 950,
        letterSpacing: "0.06em",
        color: "#0F172A",
      },
      roleStack: { display: "grid", gap: 14 },

      roleCard: (checked, danger) => ({
        position: "relative",
        background: danger ? "rgba(239, 68, 68, 0.05)" : "#FFFFFF",
        border: checked
          ? "2px solid #165DEC"
          : danger
          ? "1px solid rgba(239, 68, 68, 0.35)"
          : "1px solid #E6EDF7",
        borderRadius: 12,
        boxShadow: "0 1px 0 rgba(16,24,40,0.02)",
        padding: 16,
        display: "grid",
        gridTemplateColumns: "32px 1fr auto",
        gap: 12,
        alignItems: "start",
      }),
      checkbox: {
        width: 18,
        height: 18,
        borderRadius: 4,
        marginTop: 2,
      },
      roleTitle: {
        margin: 0,
        fontSize: 16,
        fontWeight: 950,
        color: "#0B1220",
      },
      roleDesc: (danger) => ({
        margin: "6px 0 0",
        color: danger ? "#DC2626" : "#64748B",
        fontSize: 13,
        fontWeight: 700,
        lineHeight: 1.45,
      }),
      chips: { marginTop: 10, display: "flex", gap: 8, flexWrap: "wrap" },
      chip: {
        padding: "6px 10px",
        borderRadius: 9,
        border: "1px solid #E2E8F0",
        background: "#F8FAFC",
        color: "#0F172A",
        fontSize: 12,
        fontWeight: 900,
      },
      endIcon: {
        width: 28,
        height: 28,
        borderRadius: 10,
        border: "1px solid #E2E8F0",
        background: "#FFFFFF",
        display: "grid",
        placeItems: "center",
        color: "#94A3B8",
      },

      // summary card
      summaryCard: {
        background: "#FFFFFF",
        border: "1px solid #E6EDF7",
        borderRadius: 14,
        boxShadow: "0 1px 0 rgba(16,24,40,0.02)",
        overflow: "hidden",
      },
      summaryHead: {
        padding: "14px 16px",
        borderBottom: "1px solid #EEF2F7",
        display: "flex",
        alignItems: "center",
        gap: 10,
        fontWeight: 950,
      },
      checkBadge: {
        width: 28,
        height: 28,
        borderRadius: 10,
        background: "rgba(37, 99, 235, 0.10)",
        border: "1px solid rgba(37, 99, 235, 0.16)",
        display: "grid",
        placeItems: "center",
        color: "#165DEC",
      },
      summaryBody: { padding: 16, display: "grid", gap: 12 },
      kv: {
        display: "grid",
        gridTemplateColumns: "140px 1fr",
        gap: 10,
        alignItems: "center",
        fontSize: 14,
      },
      k: { color: "#64748B", fontWeight: 800 },
      v: { color: "#0F172A", fontWeight: 900 },
      divider: { height: 1, background: "#EEF2F7", margin: "2px 0" },
      subLabel: {
        fontSize: 12,
        fontWeight: 950,
        letterSpacing: "0.12em",
        color: "#94A3B8",
      },
      permList: { display: "grid", gap: 10, marginTop: 6 },
      permItem: (ok) => ({
        display: "flex",
        alignItems: "center",
        gap: 10,
        color: ok ? "#0F172A" : "#94A3B8",
        textDecoration: ok ? "none" : "line-through",
        fontWeight: 800,
        fontSize: 14,
      }),
      applyBtn: {
        marginTop: 10,
        height: 42,
        borderRadius: 10,
        border: "1px solid rgba(15, 23, 42, 0.14)",
        background: "#0F172A",
        color: "#FFFFFF",
        fontWeight: 950,
        cursor: "pointer",
        width: "100%",
      },

      // info card
      infoCard: {
        marginTop: 18,
        background: "rgba(37, 99, 235, 0.06)",
        border: "1px solid rgba(37, 99, 235, 0.16)",
        borderRadius: 14,
        padding: 16,
        color: "#1D4ED8",
      },
      infoTitle: { display: "flex", alignItems: "center", gap: 10, fontWeight: 950 },
      infoText: {
        marginTop: 10,
        color: "#1E3A8A",
        fontWeight: 750,
        lineHeight: 1.55,
      },

      responsiveCss: `
        @media (max-width: 980px) {
          .__ur_grid { grid-template-columns: 1fr !important; }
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

  const guessRoleDesc = (code) => {
    const c = String(code || "").toLowerCase();

    if (c.includes("pharm"))
      return {
        title: "Dược sĩ",
        desc: "Quyền truy cập chính để xử lý/cấp phát thuốc, xem lịch sử bệnh nhân và quản lý nhật ký đơn thuốc hằng ngày.",
        chips: ["Nhật ký cấp phát", "Lịch sử bệnh nhân", "Kiểm tra tương tác"],
        danger: false,
        icon: (
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <path
              d="M10 3h4v5h5v4h-5v5h-4v-5H5V8h5V3Z"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinejoin="round"
            />
          </svg>
        ),
      };

    if (c.includes("inventory") || c.includes("stock") || c.includes("inv"))
      return {
        title: "Quản lý kho",
        desc: "Cho phép quản lý tồn kho, đơn nhập nhà cung cấp và theo dõi hạn dùng. Không bao gồm quyền truy cập dữ liệu bệnh nhân.",
        chips: ["Nhập kho", "Quản lý NCC"],
        danger: false,
        icon: (
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <path
              d="M21 16V8a2 2 0 0 0-1-1.73L13 2.27a2 2 0 0 0-2 0L4 6.27A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <path
              d="M3.3 7 12 12l8.7-5"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinejoin="round"
            />
          </svg>
        ),
      };

    if (c.includes("cash") || c.includes("bill") || c.includes("pos"))
      return {
        title: "Thu ngân & Thanh toán",
        desc: "Quyền truy cập giới hạn, tập trung vào POS, tạo hóa đơn và báo cáo bán hàng hằng ngày.",
        chips: [],
        danger: false,
        icon: (
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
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

    if (c.includes("admin") || c.includes("system"))
      return {
        title: "Quản trị hệ thống",
        desc: "Cấp toàn quyền hệ thống bao gồm quản lý người dùng, cài đặt và nhật ký kiểm tra. Cần sử dụng thận trọng.",
        chips: [],
        danger: true,
        icon: (
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <path
              d="M12 2 19 6v6c0 5-3 9-7 10C8 21 5 17 5 12V6l7-4Z"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <path
              d="M12 9v4"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <path
              d="M12 17h.01"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
            />
          </svg>
        ),
      };

    return {
      title: code,
      desc: "Quyền truy cập theo vai trò trong hệ thống.",
      chips: [],
      danger: false,
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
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
        </svg>
      ),
    };
  };

  // UI-only: derive a fake summary permissions list based on currently selected roles
  const effectivePermissions = useMemo(() => {
    const codes = selected.map((x) => String(x).toLowerCase());
    const hasAdmin = codes.some((c) => c.includes("admin") || c.includes("system"));
    const hasPharm = codes.some((c) => c.includes("pharm"));
    const hasInv = codes.some(
      (c) => c.includes("inventory") || c.includes("inv") || c.includes("stock")
    );
    return [
      { ok: hasPharm || hasAdmin, text: "Truy cập hồ sơ bệnh nhân" },
      { ok: hasPharm || hasAdmin, text: "Cấp phát thuốc kiểm soát" },
      { ok: hasPharm || hasAdmin, text: "Xem lịch sử đơn thuốc" },
      { ok: hasAdmin, text: "Quản lý người dùng hệ thống" },
      { ok: hasInv || hasAdmin, text: "Quản lý kho & nhà cung cấp" },
    ];
  }, [selected]);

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
      <div style={styles.breadcrumb} aria-label="Điều hướng">
        <span>Quản lý nhân sự</span>
        <span style={styles.sep}>›</span>
        <span>{u.fullName || u.username}</span>
        <span style={styles.sep}>›</span>
        <span style={{ color: "#0F172A" }}>Gán vai trò</span>
      </div>

      {/* Header */}
      <div style={styles.headerRow}>
        <div>
          <h1 style={styles.h1}>Thiết lập vai trò &amp; phân quyền</h1>
          <div style={styles.sub}>
            Quản lý mức truy cập và quyền bảo mật cho người dùng này.
          </div>
        </div>

        <div style={styles.headerActions}>
          <Link to={`/admin/users/${id}`} style={styles.btn}>
            Hủy
          </Link>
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
            Lưu vai trò
          </button>
        </div>
      </div>

      {/* Main grid */}
      <div style={styles.grid} className="__ur_grid">
        {/* Left column */}
        <div>
          {/* User card */}
          <section style={styles.userCard} aria-label="Tóm tắt người dùng">
            <div style={styles.userLeft}>
              <div style={styles.avatar} aria-hidden="true">
                <div style={styles.avatarInner}>{initials(u)}</div>
              </div>

              <div style={{ minWidth: 0 }}>
                <div style={styles.userNameRow}>
                  <h2 style={styles.userName}>{u.fullName || u.username}</h2>
                  <span
                    style={{
                      ...styles.statusPill,
                      ...(u.active ? null : styles.statusPillOff),
                    }}
                  >
                    {u.active ? "Đang hoạt động" : "Đã vô hiệu hóa"}
                  </span>
                </div>

                <div style={styles.userMeta}>
                  <span style={{ fontWeight: 850 }}>{(u.roles || [])[0] || "—"}</span>
                  <span style={styles.metaDot}>•</span>
                  <span>ID: {u.id}</span>
                </div>

                <div style={{ marginTop: 10, display: "flex", gap: 10, flexWrap: "wrap" }}>
                  {u.email && (
                    <span
                      style={{
                        padding: "6px 10px",
                        borderRadius: 999,
                        background: "#F8FAFC",
                        border: "1px solid #E2E8F0",
                        color: "#64748B",
                        fontWeight: 800,
                        fontSize: 13,
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 8,
                      }}
                    >
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                        <path
                          d="M4 4h16v16H4V4Z"
                          stroke="#64748B"
                          strokeWidth="2"
                          strokeLinejoin="round"
                        />
                        <path
                          d="m4 6 8 7 8-7"
                          stroke="#64748B"
                          strokeWidth="2"
                          strokeLinejoin="round"
                        />
                      </svg>
                      {u.email}
                    </span>
                  )}
                  {u.phone && (
                    <span
                      style={{
                        padding: "6px 10px",
                        borderRadius: 999,
                        background: "#F8FAFC",
                        border: "1px solid #E2E8F0",
                        color: "#64748B",
                        fontWeight: 800,
                        fontSize: 13,
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 8,
                      }}
                    >
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                        <path
                          d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07A19.5 19.5 0 0 1 3.15 10.8 19.8 19.8 0 0 1 .08 2.18 2 2 0 0 1 2.06 0h3a2 2 0 0 1 2 1.72c.12.86.3 1.7.54 2.5a2 2 0 0 1-.45 2.11L6.1 7.39a16 16 0 0 0 10.51 10.51l1.06-1.05a2 2 0 0 1 2.11-.45c.8.24 1.64.42 2.5.54A2 2 0 0 1 22 16.92Z"
                          stroke="#64748B"
                          strokeWidth="1.5"
                          fill="none"
                        />
                      </svg>
                      {u.phone}
                    </span>
                  )}
                </div>
              </div>
            </div>

            <div style={{ textAlign: "right", color: "#64748B", fontWeight: 850 }}>
              <div style={{ fontSize: 12, letterSpacing: "0.12em" }}>
                ĐĂNG NHẬP GẦN NHẤT
              </div>
              {/* placeholder UI-only */}
              <div style={{ marginTop: 6, color: "#0F172A", fontWeight: 950 }}>
                Hôm nay, 09:42
              </div>
              <div style={{ marginTop: 6, fontSize: 13 }}>IP: —</div>
            </div>
          </section>

          <div style={styles.sectionLabel}>DANH SÁCH VAI TRÒ</div>

          {/* Role cards */}
          <div style={styles.roleStack}>
            {roles.map((r) => {
              const checked = selected.includes(r.code);
              const meta = guessRoleDesc(r.code);

              return (
                <div
                  key={r.id}
                  style={styles.roleCard(checked, meta.danger)}
                  aria-label={`Vai trò ${r.code}`}
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggle(r.code)}
                    style={styles.checkbox}
                  />

                  <div>
                    <h3
                      style={{
                        ...styles.roleTitle,
                        color: meta.danger ? "#DC2626" : styles.roleTitle.color,
                      }}
                    >
                      {meta.title}
                    </h3>
                    <p style={styles.roleDesc(meta.danger)}>{meta.desc}</p>

                    {meta.chips && meta.chips.length > 0 && (
                      <div style={styles.chips} aria-label="Tính năng vai trò">
                        {meta.chips.map((t) => (
                          <span key={t} style={styles.chip}>
                            {t}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  <div
                    style={{
                      ...styles.endIcon,
                      borderColor: meta.danger
                        ? "rgba(239, 68, 68, 0.25)"
                        : styles.endIcon.border,
                      color: meta.danger ? "#DC2626" : styles.endIcon.color,
                    }}
                    aria-hidden="true"
                  >
                    {meta.icon}
                  </div>

                  {/* full-card click target (keeps same toggle logic) */}
                  <label
                    style={{
                      position: "absolute",
                      inset: 0,
                      cursor: "pointer",
                      borderRadius: 12,
                    }}
                    aria-label={`Bật/tắt vai trò ${r.code}`}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggle(r.code)}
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
        </div>

        {/* Right column: Summary */}
        <aside>
          <section style={styles.summaryCard} aria-label="Tóm tắt">
            <div style={styles.summaryHead}>
              <div style={styles.checkBadge} aria-hidden="true">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                  <path
                    d="m20 6-11 11-5-5"
                    stroke="currentColor"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              Tóm tắt
            </div>

            <div style={styles.summaryBody}>
              <div style={styles.kv}>
                <div style={styles.k}>Người dùng:</div>
                <div style={styles.v}>{u.fullName || u.username}</div>
              </div>
              <div style={styles.kv}>
                <div style={styles.k}>Bộ phận:</div>
                <div style={styles.v}>—</div>
              </div>

              <div style={styles.divider} />

              <div style={styles.subLabel}>QUYỀN HIỆU LỰC</div>
              <div style={styles.permList}>
                {effectivePermissions.map((p) => (
                  <div key={p.text} style={styles.permItem(p.ok)}>
                    <span
                      aria-hidden="true"
                      style={{ color: p.ok ? "#16A34A" : "#CBD5E1" }}
                    >
                      {p.ok ? (
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                          <path
                            d="m20 6-11 11-5-5"
                            stroke="currentColor"
                            strokeWidth="2.6"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      ) : (
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                          <path
                            d="M6 6l12 12M18 6 6 18"
                            stroke="currentColor"
                            strokeWidth="2.6"
                            strokeLinecap="round"
                          />
                        </svg>
                      )}
                    </span>
                    {p.text}
                  </div>
                ))}
              </div>

              {/* Keep existing behavior: save() persists changes */}
              <button type="button" style={styles.applyBtn} onClick={save}>
                Áp dụng thay đổi
              </button>
            </div>
          </section>

          <section style={styles.infoCard} aria-label="Phân cấp vai trò">
            <div style={styles.infoTitle}>
              <span aria-hidden="true">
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
              </span>
              Phân cấp vai trò
            </div>
            <div style={styles.infoText}>
              Gán nhiều vai trò sẽ cộng dồn quyền của tất cả vai trò đã chọn. Vai trò có quyền
              cao hơn có thể ghi đè các hạn chế của vai trò thấp hơn.
            </div>
          </section>
        </aside>
      </div>
    </div>
  );
}
