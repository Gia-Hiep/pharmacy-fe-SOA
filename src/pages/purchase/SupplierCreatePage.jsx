import React, { useMemo, useState } from "react";
import { supplierApi } from "../../api/supplierApi";
import { useNavigate } from "react-router-dom";

export default function SupplierCreatePage() {
  const nav = useNavigate();
  const [form, setForm] = useState({
    code: "",
    name: "",
    contactPerson: "",
    phone: "",
    email: "",
    address: "",
    notes: "",
  });
  const [err, setErr] = useState("");
  const [msg, setMsg] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    setErr("");
    setMsg("");
    try {
      await supplierApi.create(form);
      setMsg("Tạo nhà cung cấp thành công");
      nav("/purchase/suppliers");
    } catch (e) {
      setErr(
        e?.response?.data?.message || e?.message || "Tạo nhà cung cấp thất bại"
      );
    }
  };

  const styles = useMemo(
    () => ({
      page: {
        maxWidth: 1120,
        margin: "0 auto",
        padding: "22px 14px 40px",
        fontFamily:
          "system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif",
        color: "#0F172A",
      },

      crumb: {
        color: "#94A3B8",
        fontWeight: 800,
        fontSize: 14,
        display: "flex",
        alignItems: "center",
        gap: 10,
        marginBottom: 10,
      },
      crumbLink: { color: "#64748B", fontWeight: 900 },
      crumbActive: { color: "#0F172A", fontWeight: 950 },

      title: {
        margin: "0 0 6px",
        fontSize: 34,
        fontWeight: 950,
        letterSpacing: "-0.02em",
      },
      subTitle: {
        margin: "0 0 18px",
        color: "#64748B",
        fontWeight: 800,
      },

      alerts: { marginBottom: 12, display: "grid", gap: 10 },
      alertErr: {
        color: "#991B1B",
        background: "#FEF2F2",
        border: "1px solid #FECACA",
        padding: "10px 12px",
        borderRadius: 12,
        fontWeight: 900,
      },
      alertOk: {
        color: "#166534",
        background: "#ECFDF5",
        border: "1px solid #BBF7D0",
        padding: "10px 12px",
        borderRadius: 12,
        fontWeight: 900,
      },

      card: {
        border: "1px solid #E6EDF7",
        background: "#FFFFFF",
        borderRadius: 14,
        boxShadow: "0 10px 30px rgba(15, 23, 42, 0.06)",
        overflow: "hidden",
      },

      section: { padding: 18 },
      divider: { height: 1, background: "#EEF2F7" },

      sectionTitleRow: {
        display: "flex",
        alignItems: "center",
        gap: 10,
        paddingBottom: 12,
      },
      sectionIconWrap: {
        width: 28,
        height: 28,
        borderRadius: 999,
        background: "#EAF2FF",
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        color: "#165DEC",
        flex: "0 0 auto",
      },
      sectionTitle: {
        margin: 0,
        fontSize: 18,
        fontWeight: 950,
        letterSpacing: "-0.01em",
      },

      grid2: {
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: 18,
      },
      grid1: { display: "grid", gridTemplateColumns: "1fr", gap: 18 },

      field: { display: "grid", gap: 8 },
      label: { fontSize: 14, fontWeight: 900, color: "#0F172A" },
      req: { color: "#EF4444", marginLeft: 6 },

      controlWrap: { position: "relative" },
      leftIcon: {
        position: "absolute",
        left: 12,
        top: "50%",
        transform: "translateY(-50%)",
        color: "#94A3B8",
        width: 18,
        height: 18,
        pointerEvents: "none",
      },

      input: {
        height: 44,
        borderRadius: 10,
        border: "1px solid #E2E8F0",
        background: "#FFFFFF",
        padding: "0 12px",
        outline: "none",
        fontSize: 14.5,
        color: "#0F172A",
      },
      inputWithIcon: {
        paddingLeft: 40,
      },
      helper: { color: "#94A3B8", fontWeight: 800, fontSize: 13 },

      textarea: {
        minHeight: 120,
        borderRadius: 10,
        border: "1px solid #E2E8F0",
        background: "#FFFFFF",
        padding: "10px 12px",
        outline: "none",
        fontSize: 14.5,
        color: "#0F172A",
        resize: "vertical",
      },

      actions: {
        display: "flex",
        justifyContent: "flex-end",
        gap: 10,
        padding: 16,
        background: "#F8FAFC",
        borderTop: "1px solid #EEF2F7",
      },
      btn: {
        height: 44,
        padding: "0 16px",
        borderRadius: 12,
        border: "1px solid #E2E8F0",
        background: "#FFFFFF",
        color: "#0F172A",
        fontWeight: 950,
        cursor: "pointer",
      },
      primary: {
        height: 44,
        padding: "0 18px",
        borderRadius: 12,
        border: "1px solid rgba(15, 23, 42, 0.10)",
        background: "#165DEC",
        color: "#FFFFFF",
        fontWeight: 950,
        cursor: "pointer",
        display: "inline-flex",
        alignItems: "center",
        gap: 10,
        boxShadow: "0 12px 24px rgba(22, 93, 236, 0.18)",
      },

      // responsive without media queries (simple)
      responsiveStack: {
        display: "block",
      },
    }),
    []
  );

  const onChange = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  return (
    <div style={styles.page}>
      {/* Breadcrumb */}
      <div style={styles.crumb}>
        <span style={styles.crumbLink}>Trang chủ</span>
        <span>/</span>
        <span style={styles.crumbLink}>Nhập hàng</span>
        <span>/</span>
        <span style={styles.crumbLink}>Nhà cung cấp</span>
        <span>/</span>
        <span style={styles.crumbActive}>Thêm mới</span>
      </div>

      <h1 style={styles.title}>Thêm nhà cung cấp</h1>
      <p style={styles.subTitle}>
        Tạo hồ sơ nhà cung cấp mới vào hệ thống quản lý.
      </p>

      {(err || msg) && (
        <div style={styles.alerts}>
          {err && <div style={styles.alertErr}>{err}</div>}
          {msg && <div style={styles.alertOk}>{msg}</div>}
        </div>
      )}

      <form onSubmit={submit}>
        <div style={styles.card}>
          {/* Thông tin chung */}
          <div style={styles.section}>
            <div style={styles.sectionTitleRow}>
              <span style={styles.sectionIconWrap} aria-hidden="true">
                <InfoIcon />
              </span>
              <h3 style={styles.sectionTitle}>Thông tin chung</h3>
            </div>

            <div
              style={{
                ...styles.grid2,
                ...(window?.innerWidth && window.innerWidth < 860
                  ? styles.responsiveStack
                  : null),
              }}
            >
              <div style={styles.field}>
                <label style={styles.label}>
                  Mã nhà cung cấp<span style={styles.req}>*</span>
                </label>
                <input
                  value={form.code}
                  onChange={onChange("code")}
                  placeholder="VD: NCC001"
                  style={styles.input}
                />
                <div style={styles.helper}>
                  Mã định danh duy nhất trong hệ thống.
                </div>
              </div>

              <div style={styles.field}>
                <label style={styles.label}>
                  Tên nhà cung cấp<span style={styles.req}>*</span>
                </label>
                <input
                  value={form.name}
                  onChange={onChange("name")}
                  placeholder="VD: Công ty Dược phẩm ABC"
                  style={styles.input}
                />
              </div>
            </div>
          </div>

          <div style={styles.divider} />

          {/* Thông tin liên hệ */}
          <div style={styles.section}>
            <div style={styles.sectionTitleRow}>
              <span style={styles.sectionIconWrap} aria-hidden="true">
                <ContactIcon />
              </span>
              <h3 style={styles.sectionTitle}>Thông tin liên hệ</h3>
            </div>

            <div
              style={{
                ...styles.grid2,
                ...(window?.innerWidth && window.innerWidth < 860
                  ? styles.responsiveStack
                  : null),
              }}
            >
              <div style={styles.field}>
                <label style={styles.label}>Người liên hệ</label>
                <div style={styles.controlWrap}>
                  <span style={styles.leftIcon} aria-hidden="true">
                    <UserIcon />
                  </span>
                  <input
                    value={form.contactPerson}
                    onChange={onChange("contactPerson")}
                    placeholder="Tên người đại diện"
                    style={{ ...styles.input, ...styles.inputWithIcon }}
                  />
                </div>
              </div>

              <div style={styles.field}>
                <label style={styles.label}>Số điện thoại</label>
                <div style={styles.controlWrap}>
                  <span style={styles.leftIcon} aria-hidden="true">
                    <PhoneIcon />
                  </span>
                  <input
                    value={form.phone}
                    onChange={onChange("phone")}
                    placeholder="VD: 0912345678"
                    style={{ ...styles.input, ...styles.inputWithIcon }}
                  />
                </div>
              </div>
            </div>

            <div style={{ height: 14 }} />

            <div style={styles.grid1}>
              <div style={styles.field}>
                <label style={styles.label}>Email</label>
                <div style={styles.controlWrap}>
                  <span style={styles.leftIcon} aria-hidden="true">
                    <MailIcon />
                  </span>
                  <input
                    value={form.email}
                    onChange={onChange("email")}
                    placeholder="contact@example.com"
                    style={{ ...styles.input, ...styles.inputWithIcon }}
                  />
                </div>
              </div>

              <div style={styles.field}>
                <label style={styles.label}>Địa chỉ</label>
                <div style={styles.controlWrap}>
                  <span style={styles.leftIcon} aria-hidden="true">
                    <PinIcon />
                  </span>
                  <input
                    value={form.address}
                    onChange={onChange("address")}
                    placeholder="Số nhà, Tên đường, Quận/Huyện, Tỉnh/Thành phố"
                    style={{ ...styles.input, ...styles.inputWithIcon }}
                  />
                </div>
              </div>
            </div>
          </div>

          <div style={styles.divider} />

          {/* Ghi chú */}
          <div style={styles.section}>
            <div style={styles.sectionTitleRow}>
              <span style={styles.sectionIconWrap} aria-hidden="true">
                <NoteIcon />
              </span>
              <h3 style={styles.sectionTitle}>Ghi chú</h3>
            </div>

            <div style={styles.field}>
              <label style={styles.label}>Ghi chú thêm</label>
              <textarea
                value={form.notes}
                onChange={onChange("notes")}
                placeholder="Nhập ghi chú về nhà cung cấp này..."
                style={styles.textarea}
              />
            </div>
          </div>

          {/* Actions */}
          <div style={styles.actions}>
            <button type="button" style={styles.btn} onClick={() => nav(-1)}>
              Quay lại
            </button>
            <button type="submit" style={styles.primary}>
              <PlusIcon />
              Tạo nhà cung cấp
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}

/* ===== UI-only icons ===== */
function InfoIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M12 17v-6"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M12 7h.01"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
        stroke="currentColor"
        strokeWidth="2.2"
      />
    </svg>
  );
}
function ContactIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M16 11c1.657 0 3-1.567 3-3.5S17.657 4 16 4s-3 1.567-3 3.5S14.343 11 16 11Z"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path
        d="M8 13c2.761 0 5-2.239 5-5S10.761 3 8 3 3 5.239 3 8s2.239 5 5 5Z"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path
        d="M2 21c0-3.314 2.686-6 6-6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M14 21c0-2.761 2.239-5 5-5h3"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}
function UserIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M12 12a4 4 0 1 0-4-4 4 4 0 0 0 4 4Z"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path
        d="M20 21a8 8 0 0 0-16 0"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}
function PhoneIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M22 16.92v3a2 2 0 0 1-2.18 2 19.86 19.86 0 0 1-8.63-3.07A19.5 19.5 0 0 1 3.15 10.8 19.86 19.86 0 0 1 .08 2.18 2 2 0 0 1 2.06 0h3a2 2 0 0 1 2 1.72c.12.86.3 1.7.54 2.5a2 2 0 0 1-.45 2.11L6 7a16 16 0 0 0 11 11l.67-1.15a2 2 0 0 1 2.11-.45c.8.24 1.64.42 2.5.54A2 2 0 0 1 22 16.92Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
    </svg>
  );
}
function MailIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path
        d="m22 7-8.97 6.3a2 2 0 0 1-2.06 0L2 7"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}
function PinIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M12 22s7-4.5 7-11a7 7 0 1 0-14 0c0 6.5 7 11 7 11Z"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path
        d="M12 11.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z"
        stroke="currentColor"
        strokeWidth="2"
      />
    </svg>
  );
}
function NoteIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M4 4h12l4 4v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path
        d="M8 13h8"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M8 17h6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}
function PlusIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M12 5v14M5 12h14"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    </svg>
  );
}
