import React, { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { adminApi } from "../../api/adminApi";
import { notifySuccess, notifyError } from "../../components/notify";
import "../../assets/styles/admin.css";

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

    if (c.includes("cash"))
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
        <span>Quản lý nhân sự</span>
        <span style={{ color: "#CBD5E1" }}>›</span>
        <span>{u.fullName || u.username}</span>
        <span style={{ color: "#CBD5E1" }}>›</span>
        <span style={{ color: "#0F172A" }}>Gán vai trò</span>
      </div>

      {/* Header */}
      <div className="ad-header">
        <div>
          <h1 className="ad-h1">Thiết lập vai trò &amp; phân quyền</h1>
          <div className="ad-sub">
            Quản lý mức truy cập và quyền bảo mật cho người dùng này.
          </div>
        </div>

        <div className="ad-actions">
          <Link to={`/admin/users/${id}`} className="ad-btn">
            Hủy
          </Link>
          <button type="button" className="ad-btn-primary" onClick={save}>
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
            Lưu vai trò
          </button>
        </div>
      </div>

      {/* Main grid */}
      <div className="ad-main-grid">
        {/* Left column */}
        <div>
          {/* User card */}
          <section className="ad-hero-card" aria-label="Tóm tắt người dùng"
            style={{ marginBottom: 16 }}
          >
            <div className="ad-hero-left">
              <div className="ad-hero-avatar" aria-hidden="true">
                <div className="ad-hero-avatar-inner">{initials(u)}</div>
              </div>

              <div style={{ minWidth: 0 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
                  <h2 className="ad-hero-name" style={{ fontSize: 20 }}>{u.fullName || u.username}</h2>
                  <span className={`ad-status-pill ${u.active ? "ad-status-active" : "ad-status-disabled"}`}>
                    <span className={`ad-dot ${u.active ? "ad-dot-active" : "ad-dot-disabled"}`} />
                    {u.active ? "Đang hoạt động" : "Đã vô hiệu hóa"}
                  </span>
                </div>

                <div className="ad-hero-meta">
                  <span style={{ fontWeight: 850 }}>{(u.roles || [])[0] || "—"}</span>
                  <span style={{ color: "#CBD5E1" }}>•</span>
                  <span>ID: {u.id}</span>
                </div>

                <div style={{ marginTop: 10, display: "flex", gap: 10, flexWrap: "wrap" }}>
                  {u.email && (
                    <span className="ad-link-chip" style={{ cursor: "default", background: "#F8FAFC", border: "1px solid #E2E8F0" }}>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" style={{ marginRight: 6, verticalAlign: -3 }}>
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
                   <span className="ad-link-chip" style={{ cursor: "default", background: "#F8FAFC", border: "1px solid #E2E8F0" }}>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" style={{ marginRight: 6, verticalAlign: -3 }}>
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
              <div style={{ marginTop: 6, color: "#0F172A", fontWeight: 950 }}>
                Hôm nay, 09:42
              </div>
              <div style={{ marginTop: 6, fontSize: 13 }}>IP: —</div>
            </div>
          </section>

          <div style={{ margin: "10px 0 10px", fontSize: 13, fontWeight: 950, letterSpacing: "0.06em", color: "#0F172A" }}>
            DANH SÁCH VAI TRÒ
          </div>

          {/* Role cards */}
          <div className="ad-role-stack">
            {roles.map((r) => {
              const checked = selected.includes(r.code);
              const meta = guessRoleDesc(r.code);

              return (
                <div
                  key={r.id}
                  className={`ad-role-card ${checked ? "ad-role-card-selected" : ""}`}
                  style={{
                     background: meta.danger ? "rgba(239, 68, 68, 0.05)" : undefined,
                     borderColor: meta.danger ? (checked ? "#0F172A" : "rgba(239, 68, 68, 0.35)") : undefined
                  }}
                  aria-label={`Vai trò ${r.code}`}
                >
                  <div className="ad-role-stack-card">
                     <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggle(r.code)}
                      style={{ width: 18, height: 18, borderRadius: 4, marginTop: 2 }}
                    />

                    <div>
                      <h3
                        className="ad-role-name"
                        style={{ color: meta.danger ? "#DC2626" : undefined }}
                      >
                        {meta.title}
                      </h3>
                      <p className="ad-role-desc" style={{ color: meta.danger ? "#DC2626" : undefined }}>
                        {meta.desc}
                      </p>

                      {meta.chips && meta.chips.length > 0 && (
                        <div className="ad-role-chips" aria-label="Tính năng vai trò">
                          {meta.chips.map((t) => (
                            <span key={t} className="ad-chip">
                              {t}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    <div
                      style={{
                        width: 28,
                        height: 28,
                        borderRadius: 10,
                        border: "1px solid #E2E8F0",
                        background: "#FFFFFF",
                        display: "grid",
                        placeItems: "center",
                        color: meta.danger ? "#DC2626" : "#94A3B8",
                         borderColor: meta.danger ? "rgba(239, 68, 68, 0.25)" : undefined
                      }}
                      aria-hidden="true"
                    >
                      {meta.icon}
                    </div>
                  </div>

                  <label className="ad-click-cover" aria-label={`Bật/tắt vai trò ${r.code}`}>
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
          <section className="ad-summary-card" aria-label="Tóm tắt">
            <div className="ad-summary-head">
              <div
                style={{
                  width: 28,
                  height: 28,
                  borderRadius: 10,
                  background: "rgba(37, 99, 235, 0.10)",
                  border: "1px solid rgba(37, 99, 235, 0.16)",
                  display: "grid",
                  placeItems: "center",
                  color: "#165DEC",
                }}
                aria-hidden="true"
              >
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

            <div style={{ padding: 16, display: "grid", gap: 12 }}>
              <div className="ad-key-val">
                <div className="ad-k">Người dùng:</div>
                <div className="ad-v">{u.fullName || u.username}</div>
              </div>
              <div className="ad-key-val">
                <div className="ad-k">Bộ phận:</div>
                <div className="ad-v">—</div>
              </div>

              <div className="ad-section-div" style={{ margin: "2px 0" }} />

              <div style={{ fontSize: 12, fontWeight: 950, letterSpacing: "0.12em", color: "#94A3B8" }}>
                QUYỀN TRUY CẬP DỰ KIẾN
              </div>

              <div style={{ display: "grid", gap: 10, marginTop: 6 }}>
                {effectivePermissions.map((p, idx) => (
                  <div
                    key={idx}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 10,
                      color: p.ok ? "#0F172A" : "#94A3B8",
                      textDecoration: p.ok ? "none" : "line-through",
                      fontWeight: 800,
                      fontSize: 14,
                    }}
                  >
                   <span aria-hidden="true" style={{ width: 16, height: 16, display: "grid", placeItems: "center" }}>
                      {p.ok ? (
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                          <path d="M20 6 9 17l-5-5" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      ) : (
                         <span style={{ width: 4, height: 4, borderRadius: 999, background: "currentColor" }} />
                      )}
                    </span>
                    {p.text}
                  </div>
                ))}
            </div>
            </div>
          </section>

          <section className="ad-info-card" style={{ marginTop: 18, background: "rgba(37, 99, 235, 0.06)", border: "1px solid rgba(37, 99, 235, 0.16)", borderRadius: 14, padding: 16, color: "#1D4ED8" }}>
             <div style={{ display: "flex", alignItems: "center", gap: 10, fontWeight: 950 }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                Bảo mật & Kiểm toán
             </div>
             <div style={{ marginTop: 10, color: "#1E3A8A", fontWeight: 750, lineHeight: 1.55 }}>
                Tất cả các thay đổi phân quyền sẽ được ghi lại trong nhật ký hệ thống. Vui lòng kiểm tra kỹ trước khi cấp quyền Quản trị viên.
             </div>
          </section>
        </aside>
      </div>
    </div>
  );
}
