import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { adminApi } from "../../api/adminApi";
import { notifySuccess, notifyError } from "../../components/notify";
import "../../assets/styles/admin.css";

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
    return list[0];
  };

  return (
    <div className="ad-page" style={{ maxWidth: 1080 }}>
      {/* Breadcrumb */}
      <div className="ad-breadcrumb" aria-label="Breadcrumb">
        <Link to="/" className="ad-crumb-link">
          Trang chủ
        </Link>
        <span style={{ color: "#CBD5E1" }}>›</span>
        <span className="ad-crumb-current">Quản lý người dùng</span>
      </div>

      <div className="ad-header">
        <h1 className="ad-title">Quản lý người dùng</h1>

        <Link to="/admin/users/new" className="ad-btn-primary">
          <span className="ad-btn-icon-box" aria-hidden="true">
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

      <div className="ad-surface">
        {/* Filters */}
        <section className="ad-filter-card" aria-label="User filters">
          <div className="ad-filter-grid">
            <div>
              <label className="ad-label">Tìm kiếm người dùng</label>
              <div className="ad-input-wrap">
                <span className="ad-icon" aria-hidden="true">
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
                  className="ad-input"
                />
              </div>
            </div>

            <div>
              <label className="ad-label">Lọc theo vai trò</label>
              <div className="ad-select-wrap">
                <span className="ad-icon" aria-hidden="true">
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
                  className="ad-select"
                >
                  <option value="">Tất cả vai trò</option>
                  {roles.map((r) => (
                    <option key={r.id} value={r.code}>
                      {r.code}
                    </option>
                  ))}
                </select>

                <span className="ad-caret" aria-hidden="true">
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
              className="ad-filter-btn"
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
        <section className="ad-table-card" aria-label="Users table">
          <table className="ad-table">
            <thead>
              <tr className="ad-thead-row">
                <th className="ad-th">ID</th>
                <th className="ad-th">HỒ SƠ</th>
                <th className="ad-th">LIÊN HỆ</th>
                <th className="ad-th">VAI TRÒ</th>
                <th className="ad-th">TRẠNG THÁI</th>
                <th className="ad-th" style={{ textAlign: "right" }}>THAO TÁC</th>
              </tr>
            </thead>

            <tbody>
              {users.map((u) => (
                <tr key={u.id}>
                  <td className="ad-td ad-id-cell">#{u.id}</td>

                  <td className="ad-td">
                    <div className="ad-user-profile">
                      <div className="ad-avatar" aria-hidden="true">
                        {initialsFromUser(u)}
                      </div>

                      <div style={{ minWidth: 0 }}>
                        <Link
                          to={`/admin/users/${u.id}`}
                          className="ad-name-link"
                          title={u.username}
                        >
                          {u.fullName || u.username}
                        </Link>
                        <div className="ad-sub-text">
                          @{u.username || "chưa xác định"}
                        </div>
                      </div>
                    </div>
                  </td>

                  <td className="ad-td">
                    <span style={{ color: "#475569", fontWeight: 700 }}>
                      {u.phone || "—"}
                    </span>
                  </td>

                  <td className="ad-td">
                    <span className="ad-badge ad-badge-role">
                      {roleLabel(u)}
                    </span>
                  </td>

                  <td className="ad-td">
                    {u.active ? (
                      <span className="ad-status-pill ad-status-active">
                        <span className="ad-dot ad-dot-active" />
                        Hoạt động
                      </span>
                    ) : (
                      <span className="ad-status-pill ad-status-disabled">
                        <span className="ad-dot ad-dot-disabled" />
                        Vô hiệu
                      </span>
                    )}
                  </td>

                  <td className="ad-td" style={{ textAlign: "right" }}>
                    <div className="ad-actions">
                      <button
                        onClick={() => toggle(u)}
                        className="ad-action-btn"
                        type="button"
                      >
                        {u.active ? "Vô hiệu hóa" : "Kích hoạt"}
                      </button>

                      <Link
                        to={`/admin/users/${u.id}/roles`}
                        className="ad-link-chip"
                      >
                        Vai trò
                      </Link>

                      <Link
                        to={`/admin/users/${u.id}/password`}
                        className="ad-link-chip"
                      >
                        Mật khẩu
                      </Link>
                    </div>
                  </td>
                </tr>
              ))}

              {users.length === 0 && !loading && (
                <tr>
                  <td colSpan={6} className="ad-empty">
                    Không có dữ liệu
                  </td>
                </tr>
              )}

              {users.length === 0 && loading && (
                <tr>
                  <td colSpan={6} className="ad-loading">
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
