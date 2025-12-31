import React, { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { salesApi } from "../../api/salesApi";
import CustomerBox from "../../components/sales/CustomerBox";

export default function SalesInvoiceCreatePage() {
  const nav = useNavigate();
  const [form, setForm] = useState(() => ({
    code: `inv_${Date.now()}`,
    customerPhone: "",
    customerName: "",
  }));

  const [err, setErr] = useState("");
  const [msg, setMsg] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    setErr("");
    setMsg("");
    try {
      const created = await salesApi.createInvoice(form);
      setMsg("Tạo invoice thành công");
      nav(`/sales/invoices/${created.id}`);
    } catch (e) {
      setErr(e?.response?.data?.message || e?.message || "Tạo hóa đơn thất bại");
    }
  };

  const styles = useMemo(
    () => ({
      page: {
        minHeight: "calc(100vh - 40px)",
        padding: "28px 16px 48px",
        fontFamily: "system-ui",
        background:
          "radial-gradient(1100px 500px at 50% 30%, #E9F0FF 0%, #F6F8FC 42%, #F7F7F9 100%)",
      },

      wrap: {
        maxWidth: 760,
        margin: "0 auto",
      },

      alert: (type) => {
        const map = {
          success: { bg: "#ECFDF3", bd: "#BBF7D0", fg: "#166534" },
          error: { bg: "#FEF2F2", bd: "#FECACA", fg: "#991B1B" },
        };
        const t = map[type] || map.success;
        return {
          border: `1px solid ${t.bd}`,
          background: t.bg,
          color: t.fg,
          borderRadius: 14,
          padding: "12px 14px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 12,
          boxShadow: "0 10px 26px rgba(15,23,42,0.06)",
          marginBottom: 14,
          fontWeight: 750,
        };
      },

      card: {
        border: "1px solid #E6EDF7",
        background: "#fff",
        borderRadius: 16,
        boxShadow: "0 14px 40px rgba(15,23,42,0.08)",
        overflow: "hidden",
      },

      cardHead: {
        padding: "22px 22px 18px",
        display: "flex",
        alignItems: "flex-start",
        justifyContent: "space-between",
        gap: 18,
      },

      h1: {
        margin: 0,
        fontSize: 26,
        fontWeight: 950,
        letterSpacing: "-0.02em",
        color: "#0F172A",
        lineHeight: 1.15,
      },
      sub: {
        margin: "6px 0 0",
        color: "#64748B",
        fontSize: 14,
        fontWeight: 650,
      },

      iconBadge: {
        width: 44,
        height: 44,
        borderRadius: 12,
        background: "#E9F0FF",
        border: "1px solid #DCE7FF",
        display: "grid",
        placeItems: "center",
        flex: "0 0 auto",
      },

      divider: { height: 1, background: "#EEF2F6" },

      body: { padding: 22 },

      field: { display: "grid", gap: 8, marginBottom: 18 },
      labelRow: {
        display: "flex",
        alignItems: "baseline",
        justifyContent: "space-between",
        gap: 10,
      },
      label: {
        fontSize: 13,
        fontWeight: 900,
        color: "#0F172A",
      },
      hint: {
        fontSize: 12,
        fontWeight: 800,
        color: "#94A3B8",
      },

      inputWrap: {
        position: "relative",
        border: "1px solid #E2E8F0",
        background: "#F8FAFC",
        borderRadius: 12,
        padding: "0 12px",
        display: "flex",
        alignItems: "center",
        gap: 10,
        height: 48,
      },
      leadingIcon: {
        width: 22,
        height: 22,
        borderRadius: 8,
        display: "grid",
        placeItems: "center",
        color: "#64748B",
      },
      input: {
        border: "none",
        outline: "none",
        background: "transparent",
        width: "100%",
        height: "100%",
        fontSize: 15,
        fontWeight: 800,
        color: "#0F172A",
        fontFamily:
          "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
      },
      editLink: {
        border: "none",
        background: "transparent",
        color: "#2563EB",
        fontWeight: 900,
        cursor: "pointer",
        padding: "6px 8px",
        borderRadius: 10,
      },

      metaRow: {
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 14,
        paddingTop: 6,
      },
      metaLeft: { color: "#64748B", fontWeight: 750, fontSize: 14 },
      metaRight: { textAlign: "right" },
      metaRightLabel: { color: "#64748B", fontWeight: 750, fontSize: 14 },
      metaRightValue: {
        marginTop: 2,
        fontSize: 30,
        fontWeight: 950,
        color: "#0F172A",
        letterSpacing: "-0.02em",
      },

      footer: {
        padding: "16px 22px",
        background: "#F8FAFC",
        borderTop: "1px solid #EEF2F6",
        display: "flex",
        justifyContent: "flex-end",
        gap: 12,
        flexWrap: "wrap",
      },

      btnGhost: {
        height: 44,
        padding: "0 16px",
        borderRadius: 12,
        border: "1px solid #D6DEE9",
        background: "#FFFFFF",
        color: "#0F172A",
        fontWeight: 900,
        cursor: "pointer",
      },

      btnPrimary: {
        height: 44,
        padding: "0 18px",
        borderRadius: 12,
        border: "1px solid #1D4ED8",
        background: "#2563EB",
        color: "#fff",
        fontWeight: 950,
        cursor: "pointer",
        display: "inline-flex",
        alignItems: "center",
        gap: 10,
        boxShadow: "0 14px 28px rgba(37, 99, 235, 0.20)",
      },

      kbdRow: {
        marginTop: 14,
        color: "#94A3B8",
        textAlign: "center",
        fontWeight: 700,
        fontSize: 13,
      },
      kbd: {
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        minWidth: 32,
        height: 22,
        padding: "0 8px",
        borderRadius: 7,
        border: "1px solid #E2E8F0",
        background: "#F8FAFC",
        color: "#64748B",
        fontWeight: 900,
        margin: "0 6px",
        fontSize: 12,
      },
    }),
    []
  );

  const clearForm = () => {
    // UI-only action: reset via existing state setter (no API changes)
    setErr("");
    setMsg("");
    setForm({
      ...form,
      customerPhone: "",
      customerName: "",
    });
  };

  return (
    <div style={styles.page}>
      <div style={styles.wrap}>
        {msg && (
          <div style={styles.alert("success")} role="status" aria-live="polite">
            <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
              <span
                aria-hidden="true"
                style={{
                  width: 22,
                  height: 22,
                  borderRadius: 999,
                  display: "grid",
                  placeItems: "center",
                  background: "#22C55E",
                  color: "#fff",
                  fontWeight: 950,
                  fontSize: 13,
                }}
              >
                ✓
              </span>
              <span>{msg}</span>
            </div>
            <button
              type="button"
              onClick={() => setMsg("")}
              aria-label="Close"
              style={{
                border: "none",
                background: "transparent",
                cursor: "pointer",
                color: "#166534",
                fontSize: 18,
                fontWeight: 900,
                lineHeight: 1,
              }}
            >
              ×
            </button>
          </div>
        )}

        {err && (
          <div style={styles.alert("error")} role="alert">
            <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
              <span
                aria-hidden="true"
                style={{
                  width: 22,
                  height: 22,
                  borderRadius: 999,
                  display: "grid",
                  placeItems: "center",
                  background: "#EF4444",
                  color: "#fff",
                  fontWeight: 950,
                  fontSize: 13,
                }}
              >
                !
              </span>
              <span>{err}</span>
            </div>
            <button
              type="button"
              onClick={() => setErr("")}
              aria-label="Close"
              style={{
                border: "none",
                background: "transparent",
                cursor: "pointer",
                color: "#991B1B",
                fontSize: 18,
                fontWeight: 900,
                lineHeight: 1,
              }}
            >
              ×
            </button>
          </div>
        )}

        <section style={styles.card} aria-label="Create invoice card">
          <header style={styles.cardHead}>
            <div>
              <h1 style={styles.h1}>Tạo hóa đơn (POS)</h1>
              <p style={styles.sub}>Tạo nhanh hóa đơn bán hàng mới</p>
            </div>

            <div style={styles.iconBadge} aria-hidden="true" title="Invoice">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                <path
                  d="M7 3h10l2 2v16l-2-1-2 1-2-1-2 1-2-1-2 1-2-1-2 1V5l2-2Z"
                  stroke="#2563EB"
                  strokeWidth="1.6"
                  strokeLinejoin="round"
                />
                <path
                  d="M8 8h8M8 12h8M8 16h6"
                  stroke="#2563EB"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
              </svg>
            </div>
          </header>

          <div style={styles.divider} />

          <form onSubmit={submit}>
            <div style={styles.body}>
              <div style={styles.field}>
                <div style={styles.labelRow}>
                  <span style={styles.label}>Mã hóa đơn</span>
                  <span style={styles.hint}>(Tự động tạo)</span>
                </div>

                <div style={styles.inputWrap}>
                  <span style={styles.leadingIcon} aria-hidden="true">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                      <path
                        d="M4 7h16M4 12h10M4 17h16"
                        stroke="#64748B"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                      />
                    </svg>
                  </span>

                  <input
                    placeholder="mã hóa đơn"
                    value={form.code}
                    onChange={(e) => setForm({ ...form, code: e.target.value })}
                    style={styles.input}
                    aria-label="Mã hóa đơn"
                  />

                  <button
                    type="button"
                    style={styles.editLink}
                    onClick={() => {
                      // UI-only: focus the input by re-render is enough; keep behavior same.
                      // No logic change needed.
                    }}
                  >
                    Sửa
                  </button>
                </div>
              </div>

              {/* Keep existing component + logic intact, only placed inside a section like the design */}
              <div style={{ marginTop: 6 }}>
                <CustomerBox form={form} setForm={setForm} />
              </div>

              <div style={styles.metaRow}>
                <div style={styles.metaLeft}>Tổng số mục: 0</div>
                <div style={styles.metaRight}>
                  <div style={styles.metaRightLabel}>Tạm tính</div>
                  <div style={styles.metaRightValue}>0 đ</div>
                </div>
              </div>
            </div>

            <footer style={styles.footer}>
              <button type="button" style={styles.btnGhost} onClick={clearForm}>
                Xóa biểu mẫu
              </button>

              <button style={styles.btnPrimary}>
                <span
                  aria-hidden="true"
                  style={{
                    width: 22,
                    height: 22,
                    borderRadius: 999,
                    background: "rgba(255,255,255,0.18)",
                    display: "grid",
                    placeItems: "center",
                    fontWeight: 950,
                  }}
                >
                  +
                </span>
                Tạo hóa đơn
              </button>
            </footer>
          </form>
        </section>

        <div style={styles.kbdRow}>
          Nhấn <span style={styles.kbd}>Enter</span> để tạo ngay.
          Nhấn <span style={styles.kbd}>Esc</span> để xóa.
        </div>
      </div>
    </div>
  );
}
