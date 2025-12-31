import { useEffect, useMemo, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { customerApi } from "../../api/customerApi";

export default function CustomerEditPage() {
  const { id } = useParams();
  const nav = useNavigate();
  const [form, setForm] = useState({});
  const [msg, setMsg] = useState("");

  useEffect(() => {
    customerApi.get(id).then(setForm);
  }, [id]);

  const submit = async (e) => {
    e.preventDefault();
    await customerApi.update(id, form);
    setMsg("Cập nhật thành công");
    setTimeout(() => nav(`/customers/${id}`), 800);
  };

  const styles = useMemo(
    () => ({
      page: {
        maxWidth: 1120,
        margin: "0 auto",
        padding: "22px 18px 44px",
        fontFamily:
          "system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif",
        color: "#0F172A",
      },

      breadcrumb: {
        display: "flex",
        alignItems: "center",
        gap: 10,
        color: "#64748B",
        fontSize: 14,
        fontWeight: 700,
        marginBottom: 14,
      },
      sep: { color: "#CBD5E1" },

      headerRow: {
        display: "flex",
        alignItems: "flex-start",
        justifyContent: "space-between",
        gap: 16,
        marginBottom: 18,
      },
      titleBlock: { display: "grid", gap: 6 },
      h1: {
        margin: 0,
        fontSize: 40,
        fontWeight: 950,
        letterSpacing: "-0.03em",
        color: "#0B1220",
      },
      sub: {
        margin: 0,
        fontSize: 15,
        color: "#2563EB",
        fontWeight: 750,
      },

      headerActions: { display: "flex", gap: 10, alignItems: "center" },
      ghostBtn: {
        height: 40,
        padding: "0 14px",
        borderRadius: 10,
        border: "1px solid #E2E8F0",
        background: "#FFFFFF",
        color: "#0F172A",
        fontWeight: 950,
        cursor: "pointer",
        display: "inline-flex",
        alignItems: "center",
        gap: 10,
        whiteSpace: "nowrap",
      },
      dangerBtn: {
        height: 40,
        padding: "0 14px",
        borderRadius: 10,
        border: "1px solid rgba(239, 68, 68, 0.25)",
        background: "rgba(239, 68, 68, 0.08)",
        color: "#DC2626",
        fontWeight: 950,
        cursor: "not-allowed",
        display: "inline-flex",
        alignItems: "center",
        gap: 10,
        whiteSpace: "nowrap",
      },

      msg: { margin: "0 0 12px", color: "#16A34A", fontWeight: 850 },

      layout: {
        display: "grid",
        gridTemplateColumns: "360px 1fr",
        gap: 18,
        alignItems: "start",
      },

      card: {
        background: "#FFFFFF",
        border: "1px solid #E6EDF7",
        borderRadius: 14,
        boxShadow: "0 14px 30px rgba(15, 23, 42, 0.06)",
        overflow: "hidden",
      },

      leftCardInner: { padding: 18 },
      avatarWrap: {
        width: 120,
        height: 120,
        borderRadius: 999,
        background: "linear-gradient(180deg, #E2E8F0, #F8FAFC)",
        border: "1px solid #E2E8F0",
        display: "grid",
        placeItems: "center",
        margin: "8px auto 10px",
        position: "relative",
      },
      avatarBadge: {
        position: "absolute",
        right: 8,
        bottom: 10,
        width: 34,
        height: 34,
        borderRadius: 12,
        background: "#165DEC",
        border: "4px solid #FFFFFF",
        display: "grid",
        placeItems: "center",
        color: "#FFFFFF",
      },
      leftName: {
        textAlign: "center",
        fontSize: 22,
        fontWeight: 950,
        margin: "6px 0 2px",
        color: "#0B1220",
      },
      leftMeta: {
        textAlign: "center",
        color: "#2563EB",
        fontWeight: 850,
        marginBottom: 12,
      },
      leftDivider: { height: 1, background: "#EEF2F7", margin: "14px 0" },
      statsRow: {
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: 10,
        textAlign: "center",
      },
      statLabel: {
        fontSize: 11,
        letterSpacing: "0.10em",
        textTransform: "uppercase",
        color: "#64748B",
        fontWeight: 950,
      },
      statValue: { fontSize: 20, fontWeight: 950, color: "#0B1220", marginTop: 4 },

      statusCardInner: { padding: 16 },
      statusTop: {
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 12,
        marginBottom: 10,
      },
      statusTitle: {
        display: "inline-flex",
        alignItems: "center",
        gap: 10,
        fontWeight: 950,
        color: "#0B1220",
      },
      statusPill: {
        width: 44,
        height: 24,
        borderRadius: 999,
        background: "#165DEC",
        position: "relative",
      },
      statusDot: {
        position: "absolute",
        right: 3,
        top: 3,
        width: 18,
        height: 18,
        borderRadius: 999,
        background: "#FFFFFF",
      },
      statusNote: {
        background: "rgba(22, 93, 236, 0.08)",
        border: "1px solid rgba(22, 93, 236, 0.14)",
        padding: 12,
        borderRadius: 12,
        color: "#1E3A8A",
        fontWeight: 750,
        fontSize: 13,
      },

      mainCardHeader: {
        padding: 18,
        borderBottom: "1px solid #EEF2F7",
        display: "flex",
        alignItems: "center",
        gap: 12,
        fontWeight: 950,
        color: "#0B1220",
        fontSize: 18,
      },
      iconWrap: {
        width: 30,
        height: 30,
        borderRadius: 10,
        background: "rgba(22,93,236,0.10)",
        border: "1px solid rgba(22,93,236,0.16)",
        color: "#165DEC",
        display: "grid",
        placeItems: "center",
        flex: "0 0 auto",
      },
      section: { padding: "16px 18px" },
      sectionDivider: { height: 1, background: "#EEF2F7" },

      grid2: {
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: 16,
      },
      grid1: {
        display: "grid",
        gap: 16,
      },

      field: { display: "grid", gap: 8 },
      label: { fontSize: 13, fontWeight: 900, color: "#0F172A" },
      inputWrap: { position: "relative" },
      input: {
        width: "100%",
        height: 44,
        borderRadius: 10,
        border: "1px solid #CBD5E1",
        background: "#F8FAFC",
        padding: "0 14px",
        outline: "none",
        fontSize: 14,
        fontWeight: 750,
        color: "#0F172A",
      },
      inputWithIcon: { paddingLeft: 42 },
      leftIcon: {
        position: "absolute",
        left: 12,
        top: "50%",
        transform: "translateY(-50%)",
        color: "#94A3B8",
        display: "grid",
        placeItems: "center",
        pointerEvents: "none",
      },

      notePanel: {
        background: "rgba(245, 158, 11, 0.10)",
        borderTop: "1px solid rgba(245, 158, 11, 0.18)",
        borderBottom: "1px solid rgba(245, 158, 11, 0.18)",
        padding: "18px 18px 16px",
      },
      noteHeaderRow: {
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 12,
        marginBottom: 12,
      },
      noteTitle: {
        display: "inline-flex",
        alignItems: "center",
        gap: 12,
        fontWeight: 950,
        color: "#0B1220",
        fontSize: 18,
      },
      criticalPill: {
        padding: "4px 10px",
        borderRadius: 999,
        background: "rgba(245, 158, 11, 0.16)",
        border: "1px solid rgba(245, 158, 11, 0.22)",
        color: "#B45309",
        fontWeight: 950,
        fontSize: 12,
      },
      textarea: {
        width: "100%",
        minHeight: 86,
        borderRadius: 10,
        border: "1px solid rgba(245, 158, 11, 0.35)",
        background: "#FFFFFF",
        padding: "12px 14px",
        outline: "none",
        fontSize: 14,
        fontWeight: 700,
        color: "#0F172A",
        resize: "vertical",
      },

      footer: {
        padding: 16,
        borderTop: "1px solid #EEF2F7",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        gap: 12,
        background: "#FFFFFF",
      },
      required: { color: "#64748B", fontWeight: 750, fontSize: 13 },
      footerBtns: { display: "flex", gap: 10, alignItems: "center" },
      cancelBtn: {
        height: 40,
        padding: "0 16px",
        borderRadius: 10,
        border: "1px solid #E2E8F0",
        background: "#FFFFFF",
        color: "#0F172A",
        fontWeight: 950,
        cursor: "pointer",
      },
      saveBtn: {
        height: 40,
        padding: "0 16px",
        borderRadius: 10,
        border: "1px solid rgba(22, 93, 236, 0.22)",
        background: "#165DEC",
        color: "#FFFFFF",
        fontWeight: 950,
        cursor: "pointer",
        display: "inline-flex",
        alignItems: "center",
        gap: 10,
        boxShadow: "0 12px 26px rgba(22, 93, 236, 0.18)",
      },

      responsive: `
        @media (max-width: 980px) {
          .__cust_layout { grid-template-columns: 1fr !important; }
        }
        @media (max-width: 720px) {
          .__cust_grid2 { grid-template-columns: 1fr !important; }
        }
      `,
    }),
    []
  );

  const displayName = form?.fullName || form?.name || "—";

  return (
    <div style={styles.page}>
      <style>{styles.responsive}</style>

      {/* Breadcrumb */}
      <div style={styles.breadcrumb} aria-label="Breadcrumb">
        <span>Trang chủ</span>
        <span style={styles.sep}>›</span>
        <span>Khách hàng</span>
        <span style={styles.sep}>›</span>
        <span style={{ color: "#0F172A" }}>Chỉnh sửa khách hàng</span>
      </div>

      {/* Header */}
      <div style={styles.headerRow}>
        <div style={styles.titleBlock}>
          <h1 style={styles.h1}>Chỉnh sửa khách hàng</h1>
          <p style={styles.sub}>
            Cập nhật thông tin chi tiết, liên hệ và ghi chú y tế.
          </p>
        </div>

        <div style={styles.headerActions}>
          <button type="button" style={styles.ghostBtn}>
            <span aria-hidden="true">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                <path
                  d="M3 12a9 9 0 1 0 9-9"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <path
                  d="M3 4v6h6"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M12 7v5l3 2"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </span>
            Xem lịch sử
          </button>

          <button type="button" style={styles.dangerBtn} title="UI only">
            <span aria-hidden="true">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                <path
                  d="M3 6h18"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <path
                  d="M8 6V4h8v2"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <path
                  d="M7 6l1 16h8l1-16"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinejoin="round"
                />
                <path
                  d="M10 11v6M14 11v6"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </span>
            Xóa
          </button>
        </div>
      </div>

      {msg && <div style={styles.msg}>{msg}</div>}

      <div style={styles.layout} className="__cust_layout">
        {/* Left column */}
        <aside style={{ display: "grid", gap: 14 }}>
          <div style={styles.card}>
            <div style={styles.leftCardInner}>
              <div style={styles.avatarWrap} aria-hidden="true">
                <svg width="64" height="64" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"
                    stroke="#94A3B8"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                  <path
                    d="M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z"
                    stroke="#94A3B8"
                    strokeWidth="2"
                  />
                </svg>

                <span style={styles.avatarBadge}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M12 20h9"
                      stroke="white"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                    <path
                      d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4 12.5-12.5Z"
                      stroke="white"
                      strokeWidth="2"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
              </div>

              <div style={styles.leftName}>{displayName}</div>
              <div style={styles.leftMeta}>Mã KH: #{id}</div>

              <div style={styles.leftDivider} />

              <div style={styles.statsRow}>
                <div>
                  <div style={styles.statLabel}>Đơn hàng</div>
                  <div style={styles.statValue}>24</div>
                </div>
                <div>
                  <div style={styles.statLabel}>Đơn thuốc hoạt động</div>
                  <div style={styles.statValue}>3</div>
                </div>
              </div>
            </div>
          </div>

          <div style={styles.card}>
            <div style={styles.statusCardInner}>
              <div style={styles.statusTop}>
                <div style={styles.statusTitle}>
                  <span aria-hidden="true">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                      <path
                        d="M12 2l3 3h4v4l3 3-3 3v4h-4l-3 3-3-3H5v-4l-3-3 3-3V5h4l3-3Z"
                        stroke="#165DEC"
                        strokeWidth="2"
                        strokeLinejoin="round"
                      />
                      <path
                        d="m9 12 2 2 4-4"
                        stroke="#165DEC"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                  TRẠNG THÁI
                </div>

                {/* UI-only toggle */}
                <div style={styles.statusPill} aria-hidden="true">
                  <div style={styles.statusDot} />
                </div>
              </div>

              <div style={{ fontWeight: 900, marginBottom: 10 }}>Tài khoản hoạt động</div>

              <div style={styles.statusNote}>
                Người dùng cập nhật lần cuối vào <b>12/11/2023</b> bởi <i>Quản trị viên</i>.
              </div>
            </div>
          </div>
        </aside>

        {/* Main column */}
        <section style={styles.card} aria-label="Edit Customer">
          <div style={styles.mainCardHeader}>
            <span style={styles.iconWrap} aria-hidden="true">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                <path
                  d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <path
                  d="M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z"
                  stroke="currentColor"
                  strokeWidth="2"
                />
              </svg>
            </span>
            Thông tin cá nhân
          </div>

          <form onSubmit={submit}>
            <div style={styles.section}>
              <div style={styles.grid2} className="__cust_grid2">
                <div style={styles.field}>
                  <label style={styles.label}>Họ và tên</label>
                  <input
                    value={form.fullName || ""}
                    onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                    style={styles.input}
                  />
                </div>

                {/* UI-only Date of Birth field */}
                <div style={styles.field}>
                  <label style={styles.label}>Ngày sinh</label>
                  <div style={styles.inputWrap}>
                    <input
                      value={"05/12/1958"}
                      readOnly
                      style={{ ...styles.input, background: "#F8FAFC", opacity: 0.85 }}
                    />
                    <span style={{ position: "absolute", right: 12, top: "50%", transform: "translateY(-50%)", color: "#94A3B8" }}>
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                        <path
                          d="M8 2v3M16 2v3"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                        />
                        <path
                          d="M3 9h18"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                        />
                        <path
                          d="M5 5h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Z"
                          stroke="currentColor"
                          strokeWidth="2"
                        />
                      </svg>
                    </span>
                  </div>
                </div>

                {/* UI-only Gender */}
                <div style={styles.field}>
                  <label style={styles.label}>Giới tính</label>
                  <div style={styles.inputWrap}>
                    <input
                      value={"Nam"}
                      readOnly
                      style={{ ...styles.input, background: "#F8FAFC", opacity: 0.85 }}
                    />
                    <span style={{ position: "absolute", right: 12, top: "50%", transform: "translateY(-50%)", color: "#94A3B8" }}>
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                        <path
                          d="m7 10 5 5 5-5"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                        />
                      </svg>
                    </span>
                  </div>
                </div>

                {/* UI-only SSN last4 */}
                <div style={styles.field}>
                  <label style={styles.label}>CMND/CCCD (4 số cuối)</label>
                  <div style={styles.inputWrap}>
                    <span style={styles.leftIcon} aria-hidden="true">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                        <path
                          d="M17 11H7V8a5 5 0 0 1 10 0v3Z"
                          stroke="currentColor"
                          strokeWidth="2"
                        />
                        <path
                          d="M6 11h12v10H6V11Z"
                          stroke="currentColor"
                          strokeWidth="2"
                        />
                      </svg>
                    </span>
                    <input
                      value={"8492"}
                      readOnly
                      style={{ ...styles.input, ...styles.inputWithIcon, background: "#F8FAFC", opacity: 0.85 }}
                    />
                  </div>
                </div>
              </div>
            </div>

            <div style={styles.sectionDivider} />

            {/* Contact Details */}
            <div style={styles.section}>
              <div style={{ ...styles.mainCardHeader, padding: 0, borderBottom: "none", fontSize: 18 }}>
                <span style={styles.iconWrap} aria-hidden="true">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07A19.5 19.5 0 0 1 3.15 10.8 19.8 19.8 0 0 1 .08 2.18 2 2 0 0 1 2.06 0h3a2 2 0 0 1 2 1.72c.12.86.3 1.7.54 2.5a2 2 0 0 1-.45 2.11L6.1 7.39a16 16 0 0 0 10.51 10.51l1.06-1.05a2 2 0 0 1 2.11-.45c.8.24 1.64.42 2.5.54A2 2 0 0 1 22 16.92Z"
                      stroke="currentColor"
                      strokeWidth="1.8"
                    />
                  </svg>
                </span>
                Thông tin liên hệ
              </div>

              <div style={{ height: 14 }} />

              <div style={styles.grid2} className="__cust_grid2">
                <div style={styles.field}>
                  <label style={styles.label}>Địa chỉ Email</label>
                  <div style={styles.inputWrap}>
                    <span style={styles.leftIcon} aria-hidden="true">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                        <path
                          d="m4 8 8 6 8-6"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinejoin="round"
                        />
                        <path
                          d="M5 6h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2Z"
                          stroke="currentColor"
                          strokeWidth="2"
                        />
                      </svg>
                    </span>
                    <input
                      value={form.email || ""}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      style={{ ...styles.input, ...styles.inputWithIcon }}
                    />
                  </div>
                </div>

                <div style={styles.field}>
                  <label style={styles.label}>Số điện thoại</label>
                  <div style={styles.inputWrap}>
                    <span style={styles.leftIcon} aria-hidden="true">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                        <path
                          d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07A19.5 19.5 0 0 1 3.15 10.8 19.8 19.8 0 0 1 .08 2.18 2 2 0 0 1 2.06 0h3a2 2 0 0 1 2 1.72c.12.86.3 1.7.54 2.5a2 2 0 0 1-.45 2.11L6.1 7.39a16 16 0 0 0 10.51 10.51l1.06-1.05a2 2 0 0 1 2.11-.45c.8.24 1.64.42 2.5.54A2 2 0 0 1 22 16.92Z"
                          stroke="currentColor"
                          strokeWidth="1.8"
                        />
                      </svg>
                    </span>
                    <input
                      value={form.phone || ""}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      style={{ ...styles.input, ...styles.inputWithIcon }}
                    />
                  </div>
                </div>
              </div>

              <div style={{ marginTop: 14 }}>
                <div style={styles.field}>
                  <label style={styles.label}>Địa chỉ thường trú</label>
                  <input
                    value={form.address || ""}
                    onChange={(e) => setForm({ ...form, address: e.target.value })}
                    style={styles.input}
                  />
                </div>
              </div>
            </div>

            {/* Pharmacy Notes */}
            <div style={styles.notePanel}>
              <div style={styles.noteHeaderRow}>
                <div style={styles.noteTitle}>
                  <span style={{ ...styles.iconWrap, background: "rgba(245,158,11,0.16)", borderColor: "rgba(245,158,11,0.22)", color: "#B45309" }} aria-hidden="true">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                      <path
                        d="M19 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2Z"
                        stroke="currentColor"
                        strokeWidth="2"
                      />
                      <path
                        d="M12 7v10M7 12h10"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                      />
                    </svg>
                  </span>
                  Ghi chú nhà thuốc
                </div>

                <span style={styles.criticalPill}>Quan trọng</span>
              </div>

              <div style={styles.field}>
                <label style={styles.label}>Dị ứng & Tình trạng</label>
                <textarea
                  value={form.notes || ""}
                  onChange={(e) => setForm({ ...form, notes: e.target.value })}
                  style={styles.textarea}
                  placeholder="Nhập dị ứng & tình trạng..."
                />
              </div>

              {/* UI-only Insurance row (visual only) */}
              <div style={{ marginTop: 16 }}>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 120px 1fr", gap: 14, alignItems: "center" }}>
                  <div style={{ height: 1, background: "rgba(148,163,184,0.6)" }} />
                  <div style={{ textAlign: "center", color: "#2563EB", fontWeight: 950, fontSize: 12, letterSpacing: "0.10em" }}>
                    BẢO HIỂM
                  </div>
                  <div style={{ height: 1, background: "rgba(148,163,184,0.6)" }} />
                </div>

                <div style={{ marginTop: 14, ...styles.grid2 }} className="__cust_grid2">
                  <div style={styles.field}>
                    <label style={styles.label}>Nhà cung cấp</label>
                    <input value={"Blue Cross Blue Shield"} readOnly style={{ ...styles.input, background: "#F8FAFC", opacity: 0.85 }} />
                  </div>
                  <div style={styles.field}>
                    <label style={styles.label}>Số hợp đồng</label>
                    <input value={"XJ-992-0012"} readOnly style={{ ...styles.input, background: "#F8FAFC", opacity: 0.85 }} />
                  </div>
                </div>
              </div>
            </div>

            {/* Footer actions */}
            <div style={styles.footer}>
              <div style={styles.required}>* Trường bắt buộc</div>

              <div style={styles.footerBtns}>
                <button
                  type="button"
                  style={styles.cancelBtn}
                  onClick={() => nav(`/customers/${id}`)}
                >
                  Hủy
                </button>

                <button type="submit" style={styles.saveBtn}>
                  Lưu thay đổi
                </button>
              </div>
            </div>
          </form>
        </section>
      </div>
    </div>
  );
}
