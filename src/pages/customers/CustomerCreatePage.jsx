import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { customerApi } from "../../api/customerApi";

export default function CustomerCreatePage() {
  const nav = useNavigate();
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    address: "",
    notes: "",
  });
  const [msg, setMsg] = useState("");
  const [err, setErr] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    setErr("");
    try {
      const c = await customerApi.create(form);
      setMsg("Tạo khách hàng thành công");
      setTimeout(() => nav(`/customers/${c.id}`), 800);
    } catch (e) {
      setErr(e?.response?.data?.message || "Tạo thất bại");
    }
  };

  const styles = useMemo(
    () => ({
      page: {
        maxWidth: 1060,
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
        marginBottom: 12,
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
      cancelBtnTop: {
        height: 40,
        padding: "0 14px",
        borderRadius: 10,
        border: "1px solid #E2E8F0",
        background: "#FFFFFF",
        color: "#0F172A",
        fontWeight: 900,
        cursor: "pointer",
        whiteSpace: "nowrap",
      },

      card: {
        background: "#FFFFFF",
        border: "1px solid #E6EDF7",
        borderRadius: 14,
        boxShadow: "0 14px 30px rgba(15, 23, 42, 0.06)",
        overflow: "hidden",
      },

      section: { padding: "18px 20px" },
      sectionHead: {
        display: "flex",
        alignItems: "center",
        gap: 12,
        fontWeight: 950,
        color: "#0B1220",
        fontSize: 18,
      },
      sectionIconWrap: {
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
      divider: { height: 1, background: "#EEF2F7", marginTop: 14 },

      grid2: {
        marginTop: 14,
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: 18,
      },
      grid1: { marginTop: 14, display: "grid", gap: 18 },

      field: { display: "grid", gap: 8 },
      label: { fontSize: 13, fontWeight: 900, color: "#0F172A" },
      req: { color: "#EF4444", marginLeft: 6, fontWeight: 900 },

      inputWrap: { position: "relative" },
      input: {
        width: "100%",
        height: 46,
        borderRadius: 10,
        border: "1px solid #CBD5E1",
        background: "#F8FAFC",
        padding: "0 14px",
        outline: "none",
        fontSize: 14,
        fontWeight: 750,
        color: "#0F172A",
      },
      inputWithIcon: {
        paddingLeft: 42,
      },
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
      rightIconBtn: {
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

      textarea: {
        width: "100%",
        minHeight: 150,
        borderRadius: 10,
        border: "1px solid #CBD5E1",
        background: "#FFFFFF",
        padding: "12px 14px",
        outline: "none",
        fontSize: 14,
        fontWeight: 700,
        color: "#0F172A",
        resize: "vertical",
      },
      helperRow: {
        display: "flex",
        justifyContent: "flex-end",
        marginTop: 6,
        color: "#64748B",
        fontSize: 12,
        fontWeight: 750,
      },

      // "Known Allergies" chips are UI-only in this page (no state field in current code)
      chipsRow: {
        marginTop: 8,
        display: "flex",
        gap: 10,
        flexWrap: "wrap",
        alignItems: "center",
      },
      chipDanger: {
        display: "inline-flex",
        alignItems: "center",
        gap: 8,
        padding: "6px 10px",
        borderRadius: 999,
        background: "rgba(239, 68, 68, 0.10)",
        border: "1px solid rgba(239, 68, 68, 0.22)",
        color: "#DC2626",
        fontWeight: 900,
        fontSize: 12,
      },
      chipAdd: {
        display: "inline-flex",
        alignItems: "center",
        gap: 8,
        padding: "6px 10px",
        borderRadius: 999,
        background: "#F8FAFC",
        border: "1px dashed #CBD5E1",
        color: "#334155",
        fontWeight: 900,
        fontSize: 12,
      },

      statusMsgWrap: { padding: "0 20px" },
      err: {
        marginTop: 10,
        color: "#DC2626",
        fontWeight: 800,
      },
      ok: {
        marginTop: 10,
        color: "#16A34A",
        fontWeight: 800,
      },

      footer: {
        padding: "14px 20px",
        borderTop: "1px solid #EEF2F7",
        background: "#FFFFFF",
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
      footerRight: { display: "flex", gap: 10, alignItems: "center" },
      ghostBtn: {
        height: 44,
        padding: "0 16px",
        borderRadius: 10,
        border: "1px solid #E2E8F0",
        background: "#FFFFFF",
        color: "#0F172A",
        fontWeight: 950,
        cursor: "pointer",
      },
      primaryBtn: {
        height: 44,
        padding: "0 18px",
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
        whiteSpace: "nowrap",
      },

      responsive: `
        @media (max-width: 900px) {
          .__cust_grid2 { grid-template-columns: 1fr !important; }
          .__cust_header { align-items: flex-start !important; }
        }
      `,
    }),
    []
  );

  return (
    <div style={styles.page}>
      <style>{styles.responsive}</style>

      {/* Breadcrumb */}
      <div style={styles.breadcrumb} aria-label="Breadcrumb">
        <span>Trang chủ</span>
        <span style={styles.sep}>›</span>
        <span>Khách hàng</span>
        <span style={styles.sep}>›</span>
        <span style={{ color: "#0F172A" }}>Thêm khách hàng</span>
      </div>

      {/* Header */}
      <div style={styles.headerRow} className="__cust_header">
        <div style={styles.titleBlock}>
          <h1 style={styles.h1}>Thêm khách hàng</h1>
          <p style={styles.sub}>Nhập thông tin bên dưới để đăng ký hồ sơ khách hàng mới.</p>
        </div>

        <button type="button" style={styles.cancelBtnTop} onClick={() => nav(-1)}>
          Hủy
        </button>
      </div>

      <section style={styles.card} aria-label="Add Customer Form">
        <div style={styles.statusMsgWrap}>
          {err && <div style={styles.err}>{err}</div>}
          {msg && <div style={styles.ok}>{msg}</div>}
        </div>

        <form onSubmit={submit}>
          {/* Personal Information */}
          <div style={styles.section}>
            <div style={styles.sectionHead}>
              <span style={styles.sectionIconWrap} aria-hidden="true">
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
            <div style={styles.divider} />

            <div style={styles.grid2} className="__cust_grid2">
              <div style={styles.field}>
                <label style={styles.label}>
                  Họ và tên<span style={styles.req}>*</span>
                </label>
                <input
                  placeholder="VD: Nguyễn Văn A"
                  value={form.fullName}
                  onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                  style={styles.input}
                />
              </div>

              {/* UI-only date-of-birth field (not in current API/form model) */}
              <div style={styles.field}>
                <label style={styles.label}>Ngày sinh</label>
                <div style={styles.inputWrap}>
                  <input
                    placeholder="dd/mm/yyyy"
                    disabled
                    style={{ ...styles.input, background: "#F8FAFC", opacity: 0.75 }}
                  />
                  <button
                    type="button"
                    disabled
                    style={{ ...styles.rightIconBtn, opacity: 0.65, cursor: "not-allowed" }}
                    aria-label="Calendar"
                  >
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
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Details */}
          <div style={styles.section}>
            <div style={styles.sectionHead}>
              <span style={styles.sectionIconWrap} aria-hidden="true">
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
            <div style={styles.divider} />

            <div style={styles.grid2} className="__cust_grid2">
              <div style={styles.field}>
                <label style={styles.label}>
                  Số điện thoại<span style={styles.req}>*</span>
                </label>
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
                    placeholder="(024) 000-0000"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    style={{ ...styles.input, ...styles.inputWithIcon }}
                    inputMode="tel"
                  />
                </div>
              </div>

              <div style={styles.field}>
                <label style={styles.label}>Địa chỉ Email</label>
                <div style={styles.inputWrap}>
                  <span style={styles.leftIcon} aria-hidden="true">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                      <path
                        d="M4 4h16v16H4V4Z"
                        stroke="currentColor"
                        strokeWidth="0"
                        fill="none"
                      />
                      <path
                        d="M4 6h16"
                        stroke="currentColor"
                        strokeWidth="0"
                        fill="none"
                      />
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
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                  <input
                    placeholder="nguyen.van.a@example.com"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    style={{ ...styles.input, ...styles.inputWithIcon }}
                    inputMode="email"
                  />
                </div>
              </div>
            </div>

            <div style={styles.grid1}>
              <div style={styles.field}>
                <label style={styles.label}>Địa chỉ thường trú</label>
                <div style={styles.inputWrap}>
                  <span style={styles.leftIcon} aria-hidden="true">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                      <path
                        d="M12 21s7-4.4 7-11a7 7 0 1 0-14 0c0 6.6 7 11 7 11Z"
                        stroke="currentColor"
                        strokeWidth="2"
                      />
                      <path
                        d="M12 10.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z"
                        stroke="currentColor"
                        strokeWidth="2"
                      />
                    </svg>
                  </span>
                  <input
                    placeholder="Số 123, Phố ABC, Quận XYZ"
                    value={form.address}
                    onChange={(e) => setForm({ ...form, address: e.target.value })}
                    style={{ ...styles.input, ...styles.inputWithIcon }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Medical Notes & Preferences */}
          <div style={styles.section}>
            <div style={styles.sectionHead}>
              <span style={styles.sectionIconWrap} aria-hidden="true">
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
              Ghi chú y tế & Tùy chọn
            </div>
            <div style={styles.divider} />

            <div style={{ marginTop: 14 }}>
              <div style={styles.label}>Dị ứng / Tình trạng y tế</div>
              <div style={styles.chipsRow}>
                <span style={styles.chipDanger}>
                  Penicillin
                  <span aria-hidden="true" style={{ opacity: 0.75 }}>×</span>
                </span>
                <span style={styles.chipAdd}>
                  <span aria-hidden="true">＋</span> Thêm dị ứng
                </span>
              </div>
            </div>

            <div style={{ marginTop: 16 }}>
              <div style={styles.label}>Ghi chú chung</div>
              <textarea
                placeholder="Nhập thêm ghi chú về khách hàng tại đây..."
                value={form.notes}
                onChange={(e) => setForm({ ...form, notes: e.target.value })}
                style={styles.textarea}
                maxLength={500}
              />
              <div style={styles.helperRow}>
                {String(form.notes || "").length}/500 ký tự
              </div>
            </div>
          </div>

          {/* Footer actions */}
          <div style={styles.footer}>
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                nav("/customers");
              }}
              style={styles.backLink}
            >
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
              Quay lại danh sách khách hàng
            </a>

            <div style={styles.footerRight}>
              <button
                type="button"
                style={styles.ghostBtn}
                onClick={() => {
                  // UI-only "Save Draft": no API changes requested
                  setMsg("Đã lưu nháp (UI)");
                  setErr("");
                  setTimeout(() => setMsg(""), 900);
                }}
              >
                Lưu nháp
              </button>

              <button type="submit" style={styles.primaryBtn}>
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
                Lưu khách hàng
              </button>
            </div>
          </div>
        </form>
      </section>
    </div>
  );
}
