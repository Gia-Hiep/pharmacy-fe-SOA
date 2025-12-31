import React, { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { adminApi } from "../../api/adminApi";
import { notifySuccess, notifyError } from "../../components/notify";

export default function UsersPage() {
  const [roles, setRoles] = useState([]);
  const [users, setUsers] = useState([]);
  const [q, setQ] = useState("");
  const [role, setRole] = useState("");
  const [loading, setLoading] = useState(false);

  const load = async () => {
    setLoading(true);
    try {
      const [rs, us] = await Promise.all([
        adminApi.listRoles(),
        adminApi.listUsers({
          q: q.trim() || undefined,
          role: role || undefined,
        }),
      ]);
      setRoles(Array.isArray(rs) ? rs : rs?.data || []);
      setUsers(Array.isArray(us) ? us : us?.data || []);
    } catch (e) {
      notifyError(e?.response?.data?.message || e?.message || "Tải dữ liệu thất bại");
      setRoles([]);
      setUsers([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, [q, role]);

  const toggle = async (u) => {
    try {
      await adminApi.setStatus(u.id, !u.active);
      notifySuccess(u.active ? "Đã vô hiệu hóa tài khoản" : "Đã kích hoạt tài khoản");
      await load();
    } catch (e) {
      notifyError(
        e?.response?.data?.message || e?.message || "Cập nhật trạng thái thất bại"
      );
    }
  };

  // ===== UI helpers (no logic / API changes) =====
  const styles = useMemo(
    () => ({
      page: {
        maxWidth: 1080,
        margin: "28px auto",
        padding: "0 18px",
        fontFamily:
          "system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif",
        color: "#111827",
      },
      crumbRow: {
        display: "flex",
        alignItems: "center",
        gap: 10,
        color: "#6B7280",
        fontSize: 13,
        marginBottom: 6,
      },
      crumbLink: {
        color: "#6B7280",
        textDecoration: "none",
      },
      crumbCurrent: {
        color: "#2563EB",
        fontWeight: 600,
      },
      header: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 14,
      },
      title: {
        margin: 0,
        fontSize: 26,
        fontWeight: 800,
        letterSpacing: "-0.02em",
      },
      primaryBtn: {
        display: "inline-flex",
        alignItems: "center",
        gap: 10,
        background: "#165DEC",
        color: "#FFFFFF",
        border: "1px solid rgba(22, 93, 236, 0.25)",
        borderRadius: 10,
        padding: "10px 14px",
        fontSize: 14,
        fontWeight: 700,
        textDecoration: "none",
        boxShadow: "0 8px 20px rgba(22, 93, 236, 0.18)",
        userSelect: "none",
        whiteSpace: "nowrap",
      },
      surface: {
        background: "#F6F7FB",
        borderRadius: 14,
        padding: 14,
        border: "1px solid #EEF0F6",
      },
      filterCard: {
        background: "#FFFFFF",
        border: "1px solid #E9EDF5",
        borderRadius: 12,
        padding: 14,
        boxShadow: "0 1px 0 rgba(16, 24, 40, 0.02)",
        marginBottom: 14,
      },
      filterGrid: {
        display: "grid",
        gridTemplateColumns: "1.6fr 1fr auto",
        gap: 14,
        alignItems: "end",
      },
      label: {
        display: "block",
        fontSize: 12,
        color: "#6B7280",
        fontWeight: 700,
        marginBottom: 8,
      },
      inputWrap: {
        position: "relative",
      },
      input: {
        width: "100%",
        height: 40,
        padding: "0 12px 0 38px",
        borderRadius: 10,
        border: "1px solid #E6EAF2",
        background: "#F9FAFC",
        outline: "none",
        fontSize: 14,
        color: "#111827",
      },
      selectWrap: {
        position: "relative",
      },
      select: {
        width: "100%",
        height: 40,
        padding: "0 36px 0 38px",
        borderRadius: 10,
        border: "1px solid #E6EAF2",
        background: "#F9FAFC",
        outline: "none",
        fontSize: 14,
        color: "#111827",
        appearance: "none",
      },
      filterBtn: {
        height: 40,
        padding: "0 14px",
        borderRadius: 10,
        border: "1px solid #E6EAF2",
        background: "#FFFFFF",
        color: "#111827",
        fontWeight: 800,
        fontSize: 14,
        display: "inline-flex",
        alignItems: "center",
        gap: 10,
        cursor: loading ? "not-allowed" : "pointer",
        opacity: loading ? 0.7 : 1,
        whiteSpace: "nowrap",
      },
      tableCard: {
        background: "#FFFFFF",
        border: "1px solid #E9EDF5",
        borderRadius: 12,
        overflow: "hidden",
      },
      table: {
        width: "100%",
        borderCollapse: "separate",
        borderSpacing: 0,
      },
      theadRow: {
        background: "#FBFCFF",
      },
      th: {
        textAlign: "left",
        fontSize: 12,
        letterSpacing: "0.04em",
        color: "#6B7280",
        padding: "12px 14px",
        borderBottom: "1px solid #EEF2F7",
        fontWeight: 800,
      },
      td: {
        padding: "12px 14px",
        borderBottom: "1px solid #F0F3F8",
        fontSize: 14,
        color: "#111827",
        verticalAlign: "middle",
      },
      idCell: {
        fontFamily:
          "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
        color: "#64748B",
        fontSize: 13,
        fontWeight: 700,
      },
      profile: {
        display: "flex",
        alignItems: "center",
        gap: 12,
        minWidth: 240,
      },
      avatar: {
        width: 34,
        height: 34,
        borderRadius: 999,
        display: "grid",
        placeItems: "center",
        fontWeight: 900,
        fontSize: 12,
        color: "#1D4ED8",
        background: "rgba(37, 99, 235, 0.10)",
        border: "1px solid rgba(37, 99, 235, 0.14)",
        flex: "0 0 auto",
      },
      nameLink: {
        color: "#111827",
        fontWeight: 800,
        textDecoration: "none",
      },
      subText: {
        marginTop: 2,
        fontSize: 12,
        color: "#6B7280",
        fontWeight: 600,
      },
      badge: {
        display: "inline-flex",
        alignItems: "center",
        padding: "5px 10px",
        borderRadius: 999,
        fontSize: 12,
        fontWeight: 800,
        border: "1px solid transparent",
        whiteSpace: "nowrap",
      },
      roleBadge: {
        background: "rgba(99, 102, 241, 0.10)",
        color: "#4F46E5",
        borderColor: "rgba(79, 70, 229, 0.18)",
      },
      statusPill: {
        display: "inline-flex",
        alignItems: "center",
        gap: 8,
        padding: "5px 10px",
        borderRadius: 999,
        fontSize: 12,
        fontWeight: 900,
        border: "1px solid transparent",
      },
      dot: {
        width: 7,
        height: 7,
        borderRadius: 999,
        display: "inline-block",
      },
      statusActive: {
        background: "rgba(16, 185, 129, 0.10)",
        color: "#059669",
        borderColor: "rgba(5, 150, 105, 0.18)",
      },
      statusDisabled: {
        background: "rgba(239, 68, 68, 0.10)",
        color: "#DC2626",
        borderColor: "rgba(220, 38, 38, 0.18)",
      },
      actions: {
        display: "flex",
        alignItems: "center",
        justifyContent: "flex-end",
        gap: 8,
        flexWrap: "wrap",
      },
      actionBtn: {
        padding: "7px 10px",
        borderRadius: 10,
        border: "1px solid #E6EAF2",
        background: "#FFFFFF",
        fontWeight: 800,
        fontSize: 12,
        cursor: "pointer",
        color: "#111827",
      },
      linkChip: {
        padding: "7px 10px",
        borderRadius: 10,
        border: "1px solid #E6EAF2",
        background: "#FFFFFF",
        fontWeight: 800,
        fontSize: 12,
        color: "#111827",
        textDecoration: "none",
      },
      empty: {
        padding: 22,
        color: "#6B7280",
        textAlign: "center",
        fontWeight: 700,
      },
      icon: {
        position: "absolute",
        left: 12,
        top: "50%",
        transform: "translateY(-50%)",
        color: "#94A3B8",
      },
      caret: {
        position: "absolute",
        right: 12,
        top: "50%",
        transform: "translateY(-50%)",
        pointerEvents: "none",
        color: "#94A3B8",
      },
    }),
    [loading]
  );

  const initialsFromUser = (u) => {
    const raw = (u?.fullName || u?.username || "").trim();
    if (!raw) return "U";
    const parts = raw.split(/\s+/).filter(Boolean);
    const a = parts[0]?.[0] || "U";
    const b = parts.length > 1 ? parts[parts.length - 1]?.[0] : parts[0]?.[1];
    return (a + (b || "")).toUpperCase();
  };

  const roleLabel = (u) => {
    const list = u?.roles || [];
    if (!Array.isArray(list) || list.length === 0) return "—";
    // Reference UI shows 1 pill; keep behavior by displaying first role,
    // but still preserves underlying data/logic.
    return list[0];
  };

  return (
    <div style={styles.page}>
      {/* Breadcrumb (visual only) */}
      <div style={styles.crumbRow} aria-label="Breadcrumb">
        <Link to="/" style={styles.crumbLink}>
          Trang chủ
        </Link>
        <span style={{ color: "#CBD5E1" }}>›</span>
        <span style={styles.crumbCurrent}>Quản lý người dùng</span>
      </div>

      <div style={styles.header}>
        <h1 style={styles.title}>Quản lý người dùng</h1>

        <Link to="/admin/users/new" style={styles.primaryBtn}>
          <span
            aria-hidden="true"
            style={{
              width: 18,
              height: 18,
              borderRadius: 8,
              display: "grid",
              placeItems: "center",
              background: "rgba(255,255,255,0.16)",
              border: "1px solid rgba(255,255,255,0.22)",
            }}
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
          Tạo người dùng mới
        </Link>
      </div>

      <div style={styles.surface}>
        {/* Filters */}
        <section style={styles.filterCard} aria-label="User filters">
          <div style={styles.filterGrid}>
            <div>
              <label style={styles.label}>Tìm kiếm người dùng</label>
              <div style={styles.inputWrap}>
                <span style={styles.icon} aria-hidden="true">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M10.5 18a7.5 7.5 0 1 1 0-15 7.5 7.5 0 0 1 0 15Z"
                      stroke="currentColor"
                      strokeWidth="2"
                    />
                    <path
                      d="M16.5 16.5 21 21"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
                <input
                  placeholder="Tìm theo tên, tài khoản hoặc SĐT..."
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  style={styles.input}
                />
              </div>
            </div>

            <div>
              <label style={styles.label}>Lọc theo vai trò</label>
              <div style={styles.selectWrap}>
                <span style={styles.icon} aria-hidden="true">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M4 6h16M7 12h10M10 18h4"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>

                <select
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  style={styles.select}
                >
                  <option value="">Tất cả vai trò</option>
                  {roles.map((r) => (
                    <option key={r.id} value={r.code}>
                      {r.code}
                    </option>
                  ))}
                </select>

                <span style={styles.caret} aria-hidden="true">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                    <path
                      d="m7 10 5 5 5-5"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
              </div>
            </div>

            <button
              onClick={load}
              disabled={loading}
              style={styles.filterBtn}
              type="button"
              aria-busy={loading ? "true" : "false"}
            >
              <span aria-hidden="true" style={{ color: "#64748B" }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M4 6h16M7 12h10M10 18h4"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
              {loading ? "Đang áp dụng..." : "Áp dụng"}
            </button>
          </div>
        </section>

        {/* Table */}
        <section style={styles.tableCard} aria-label="Users table">
          <table style={styles.table}>
            <thead>
              <tr style={styles.theadRow}>
                <th style={styles.th}>ID</th>
                <th style={styles.th}>HỒ SƠ</th>
                <th style={styles.th}>LIÊN HỆ</th>
                <th style={styles.th}>VAI TRÒ</th>
                <th style={styles.th}>TRẠNG THÁI</th>
                <th style={{ ...styles.th, textAlign: "right" }}>THAO TÁC</th>
              </tr>
            </thead>

            <tbody>
              {users.map((u) => (
                <tr key={u.id}>
                  <td style={{ ...styles.td, ...styles.idCell }}>#{u.id}</td>

                  <td style={styles.td}>
                    <div style={styles.profile}>
                      <div style={styles.avatar} aria-hidden="true">
                        {initialsFromUser(u)}
                      </div>

                      <div style={{ minWidth: 0 }}>
                        <Link
                          to={`/admin/users/${u.id}`}
                          style={styles.nameLink}
                          title={u.username}
                        >
                          {u.fullName || u.username}
                        </Link>
                        <div style={styles.subText}>
                          @{u.username || "chưa xác định"}
                        </div>
                      </div>
                    </div>
                  </td>

                  <td style={styles.td}>
                    <span style={{ color: "#475569", fontWeight: 700 }}>
                      {u.phone || "—"}
                    </span>
                  </td>

                  <td style={styles.td}>
                    <span style={{ ...styles.badge, ...styles.roleBadge }}>
                      {roleLabel(u)}
                    </span>
                  </td>

                  <td style={styles.td}>
                    {u.active ? (
                      <span
                        style={{
                          ...styles.statusPill,
                          ...styles.statusActive,
                        }}
                      >
                        <span
                          style={{ ...styles.dot, background: "#22C55E" }}
                        />
                        Hoạt động
                      </span>
                    ) : (
                      <span
                        style={{
                          ...styles.statusPill,
                          ...styles.statusDisabled,
                        }}
                      >
                        <span
                          style={{ ...styles.dot, background: "#EF4444" }}
                        />
                        Vô hiệu
                      </span>
                    )}
                  </td>

                  <td style={{ ...styles.td, textAlign: "right" }}>
                    <div style={styles.actions}>
                      <button
                        onClick={() => toggle(u)}
                        style={styles.actionBtn}
                        type="button"
                      >
                        {u.active ? "Vô hiệu hóa" : "Kích hoạt"}
                      </button>

                      <Link
                        to={`/admin/users/${u.id}/roles`}
                        style={styles.linkChip}
                      >
                        Vai trò
                      </Link>

                      <Link
                        to={`/admin/users/${u.id}/password`}
                        style={styles.linkChip}
                      >
                        Mật khẩu
                      </Link>
                    </div>
                  </td>
                </tr>
              ))}

              {users.length === 0 && !loading && (
                <tr>
                  <td colSpan={6} style={styles.empty}>
                    Không có dữ liệu
                  </td>
                </tr>
              )}

              {users.length === 0 && loading && (
                <tr>
                  <td colSpan={6} style={styles.empty}>
                    Đang tải...
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </section>
      </div>
    </div>
  );
}
