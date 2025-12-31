import React, { useMemo } from "react";

export default function CustomerBox({ form, setForm }) {
  const styles = useMemo(
    () => ({
      card: {
        border: "1px solid #E6EDF7",
        background: "#FFFFFF",
        borderRadius: 14,
        boxShadow: "0 10px 28px rgba(15, 23, 42, 0.06)",
        overflow: "hidden",
      },
      header: {
        padding: "14px 16px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        borderBottom: "1px solid #EEF2F6",
        gap: 12,
      },
      headerLeft: { display: "flex", alignItems: "center", gap: 10 },
      iconWrap: {
        width: 34,
        height: 34,
        borderRadius: 12,
        background: "#EEF5FF",
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        color: "#1D4ED8",
        flex: "0 0 auto",
      },
      titleWrap: { display: "grid", gap: 2 },
      title: {
        margin: 0,
        fontSize: 15.5,
        fontWeight: 950,
        letterSpacing: "-0.01em",
        color: "#0F172A",
        lineHeight: 1.1,
      },
      optional: {
        fontSize: 11.5,
        fontWeight: 900,
        letterSpacing: "0.12em",
        color: "#94A3B8",
      },
      pill: {
        fontSize: 12,
        fontWeight: 900,
        color: "#64748B",
        background: "#F1F5F9",
        border: "1px solid #E2E8F0",
        borderRadius: 999,
        padding: "6px 10px",
        whiteSpace: "nowrap",
      },

      body: { padding: "14px 16px 16px" },

      field: { display: "grid", gap: 8, marginBottom: 14 },
      labelRow: {
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 10,
      },
      label: { fontSize: 13.5, fontWeight: 950, color: "#0F172A" },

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
      rightIconBtn: {
        position: "absolute",
        right: 8,
        top: "50%",
        transform: "translateY(-50%)",
        width: 34,
        height: 34,
        borderRadius: 10,
        border: "1px solid #E2E8F0",
        background: "#F8FAFC",
        color: "#64748B",
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        cursor: "default",
      },
      input: {
        height: 44,
        width: "100%",
        borderRadius: 12,
        border: "1px solid #CBD5E1",
        outline: "none",
        padding: "0 44px 0 40px",
        fontSize: 14.5,
        color: "#0F172A",
        background: "#F8FAFC",
      },

      helper: {
        display: "flex",
        alignItems: "center",
        gap: 8,
        marginTop: 8,
        fontSize: 12.5,
        fontWeight: 800,
        color: "#64748B",
      },
      helperDot: {
        width: 16,
        height: 16,
        borderRadius: 999,
        background: "#2563EB",
        color: "#FFFFFF",
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: 11,
        fontWeight: 950,
        flex: "0 0 auto",
      },

      nameInput: {
        height: 44,
        width: "100%",
        borderRadius: 12,
        border: "1px solid #CBD5E1",
        outline: "none",
        padding: "0 12px 0 40px",
        fontSize: 14.5,
        color: "#0F172A",
        background: "#FFFFFF",
      },

      newPill: {
        fontSize: 11,
        fontWeight: 950,
        color: "#1D4ED8",
        background: "#EEF5FF",
        border: "1px solid #CFE0FF",
        borderRadius: 999,
        padding: "5px 9px",
        display: "inline-flex",
        alignItems: "center",
        gap: 6,
        whiteSpace: "nowrap",
      },

      footer: {
        padding: "12px 16px",
        borderTop: "1px solid #EEF2F6",
        background: "#F8FAFC",
        display: "flex",
        justifyContent: "flex-end",
      },
      resetBtn: {
        height: 38,
        padding: "0 14px",
        borderRadius: 10,
        border: "1px solid #E2E8F0",
        background: "#FFFFFF",
        color: "#0F172A",
        fontWeight: 900,
        display: "inline-flex",
        alignItems: "center",
        gap: 8,
        cursor: "pointer",
      },
    }),
    []
  );

  const doReset = () => {
    setForm({
      ...form,
      customerPhone: "",
      customerName: "",
    });
  };

  return (
    <section style={styles.card} aria-label="Khách hàng (tùy chọn)">
      <header style={styles.header}>
        <div style={styles.headerLeft}>
          <span style={styles.iconWrap} aria-hidden="true">
            <CustomerIcon />
          </span>

          <div style={styles.titleWrap}>
            <div style={styles.title}>Khách hàng</div>
            <div style={styles.optional}>(TÙY CHỌN)</div>
          </div>
        </div>

        <div style={styles.pill}>Hệ thống POS</div>
      </header>

      <div style={styles.body}>
        {/* Phone */}
        <div style={styles.field}>
          <div style={styles.labelRow}>
            <label style={styles.label}>Số điện thoại</label>
          </div>

          <div style={styles.controlWrap}>
            <span style={styles.leftIcon} aria-hidden="true">
              <PhoneIcon />
            </span>

            <input
              placeholder="0912..."
              value={form.customerPhone || ""}
              onChange={(e) =>
                setForm({ ...form, customerPhone: e.target.value })
              }
              style={styles.input}
              inputMode="tel"
            />

            {/* purely UI icon button (no behavior change) */}
            <span
              style={styles.rightIconBtn}
              aria-hidden="true"
              title="Tìm kiếm"
            >
              <SearchIcon />
            </span>
          </div>

          <div style={styles.helper}>
            <span style={styles.helperDot} aria-hidden="true">
              i
            </span>
            <span>Nếu chưa có khách hàng, chỉ cần nhập số điện thoại</span>
          </div>
        </div>

        {/* Name */}
        <div style={styles.field}>
          <div style={styles.labelRow}>
            <label style={styles.label}>Tên khách hàng</label>
            <span style={styles.newPill}>
              <DotIcon />
              KHÁCH MỚI
            </span>
          </div>

          <div style={styles.controlWrap}>
            <span style={styles.leftIcon} aria-hidden="true">
              <IdIcon />
            </span>

            <input
              placeholder="Nhập họ tên (nếu khách mới)"
              value={form.customerName || ""}
              onChange={(e) => setForm({ ...form, customerName: e.target.value })}
              style={styles.nameInput}
            />
          </div>
        </div>
      </div>

      <footer style={styles.footer}>
        <button type="button" style={styles.resetBtn} onClick={doReset}>
          <ResetIcon />
          Đặt lại
        </button>
      </footer>
    </section>
  );
}

/* ===== Icons (UI-only) ===== */
function CustomerIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M16 21v-1.2c0-1.4-1.8-2.6-4-2.6s-4 1.2-4 2.6V21"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M12 12.3a3.7 3.7 0 1 0 0-7.4 3.7 3.7 0 0 0 0 7.4Z"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path
        d="M19.5 8.8a2.3 2.3 0 1 0 0-4.6 2.3 2.3 0 0 0 0 4.6Z"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path
        d="M22 21v-1c0-1.2-1.1-2.1-2.6-2.4"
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
        d="M8 2h8a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Z"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path
        d="M11 19h2"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function SearchIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M10.5 18a7.5 7.5 0 1 0 0-15 7.5 7.5 0 0 0 0 15Z"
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
  );
}

function IdIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M4 7a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7Z"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path
        d="M9 12a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path
        d="M7.5 16.5c.6-1.5 2-2.5 3.5-2.5s2.9 1 3.5 2.5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M14.5 9h4"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M14.5 13h4"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function DotIcon() {
  return (
    <span
      aria-hidden="true"
      style={{
        width: 6,
        height: 6,
        borderRadius: 999,
        background: "#2563EB",
        display: "inline-block",
      }}
    />
  );
}

function ResetIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M20 12a8 8 0 1 1-2.3-5.7"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M20 4v6h-6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
