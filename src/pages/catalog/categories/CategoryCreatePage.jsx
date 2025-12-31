import React, { useMemo, useState } from "react";
import { catalogApi } from "../../../api/catalogApi";
import { Link, useNavigate } from "react-router-dom";

export default function CategoryCreatePage() {
  const nav = useNavigate();
  const [form, setForm] = useState({ code: "", name: "", description: "" });
  const [err, setErr] = useState("");
  const [msg, setMsg] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    setErr("");
    setMsg("");

    try {
      if (!form.name?.trim()) throw new Error("Tên danh mục là bắt buộc");
      await catalogApi.createCategory({
        code: form.code?.trim() || null,
        name: form.name.trim(),
        description: form.description?.trim() || null,
      });
      setMsg("Tạo danh mục thành công");
      nav("/catalog/categories");
    } catch (e) {
      setErr(e?.response?.data?.message || e?.message || "Tạo thất bại");
    }
  };

  const styles = useMemo(
    () => ({
      page: {
        maxWidth: 1020,
        margin: "0 auto",
        padding: "26px 18px 44px",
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
        fontWeight: 750,
        marginBottom: 10,
      },
      crumbHome: {
        display: "inline-flex",
        alignItems: "center",
        gap: 8,
        color: "#2563EB",
        textDecoration: "none",
        fontWeight: 850,
      },
      crumbSep: { color: "#CBD5E1" },

      title: {
        margin: 0,
        fontSize: 38,
        fontWeight: 950,
        letterSpacing: "-0.03em",
        color: "#0B1220",
      },
      subtitle: {
        margin: "8px 0 18px",
        fontSize: 16,
        fontWeight: 750,
        color: "#35558A",
        maxWidth: 820,
        lineHeight: 1.35,
      },

      card: {
        background: "#FFFFFF",
        border: "1px solid #E6EDF7",
        borderRadius: 14,
        boxShadow: "0 14px 30px rgba(15, 23, 42, 0.06)",
        overflow: "hidden",
      },
      cardHead: {
        padding: "20px 22px",
        display: "flex",
        alignItems: "center",
        gap: 14,
        borderBottom: "1px solid #EEF2F7",
      },
      headIcon: {
        width: 42,
        height: 42,
        borderRadius: 999,
        background: "rgba(22, 93, 236, 0.10)",
        border: "1px solid rgba(22, 93, 236, 0.18)",
        display: "grid",
        placeItems: "center",
        color: "#165DEC",
        flex: "0 0 auto",
      },
      headTitleWrap: { display: "grid", gap: 2 },
      headTitle: {
        margin: 0,
        fontSize: 18,
        fontWeight: 950,
        color: "#0B1220",
      },
      headSub: {
        margin: 0,
        fontSize: 14,
        fontWeight: 750,
        color: "#2563EB",
      },

      body: { padding: "18px 22px 0" },

      grid2: {
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: 22,
        alignItems: "start",
      },

      field: { display: "grid", gap: 8 },
      labelRow: {
        display: "flex",
        alignItems: "baseline",
        justifyContent: "space-between",
        gap: 12,
      },
      label: { fontSize: 14, fontWeight: 900, color: "#0F172A" },
      req: { color: "#EF4444", marginLeft: 4 },
      optional: { fontSize: 12, fontWeight: 850, color: "#2563EB" },

      input: {
        height: 46,
        padding: "0 14px",
        borderRadius: 10,
        border: "1px solid #D7E2F2",
        background: "#F8FAFC",
        outline: "none",
        fontSize: 15,
        fontWeight: 750,
        color: "#0F172A",
      },
      textarea: {
        width: "100%",
        minHeight: 120,
        padding: 14,
        borderRadius: 10,
        border: "1px solid #D7E2F2",
        background: "#F8FAFC",
        outline: "none",
        fontSize: 15,
        fontWeight: 750,
        color: "#0F172A",
        resize: "vertical",
      },
      help: {
        marginTop: 8,
        fontSize: 12,
        fontWeight: 750,
        color: "#2563EB",
      },

      alerts: { padding: "14px 22px 0" },
      err: {
        padding: "10px 12px",
        borderRadius: 10,
        background: "rgba(239, 68, 68, 0.10)",
        border: "1px solid rgba(239, 68, 68, 0.22)",
        color: "#B91C1C",
        fontWeight: 850,
        fontSize: 14,
        marginBottom: 10,
      },
      ok: {
        padding: "10px 12px",
        borderRadius: 10,
        background: "rgba(22, 163, 74, 0.10)",
        border: "1px solid rgba(22, 163, 74, 0.22)",
        color: "#15803D",
        fontWeight: 850,
        fontSize: 14,
        marginBottom: 10,
      },

      footer: {
        marginTop: 18,
        padding: "16px 22px",
        display: "flex",
        justifyContent: "flex-end",
        gap: 12,
        borderTop: "1px solid #EEF2F7",
        background: "#F8FAFC",
      },
      btnGhost: {
        height: 44,
        padding: "0 18px",
        borderRadius: 12,
        border: "1px solid #D7E2F2",
        background: "#FFFFFF",
        color: "#0F172A",
        fontWeight: 900,
        cursor: "pointer",
      },
      btnPrimary: {
        height: 44,
        padding: "0 18px",
        borderRadius: 12,
        border: "1px solid rgba(22, 93, 236, 0.20)",
        background: "#165DEC",
        color: "#FFFFFF",
        fontWeight: 950,
        cursor: "pointer",
        boxShadow: "0 14px 30px rgba(22, 93, 236, 0.18)",
        display: "inline-flex",
        alignItems: "center",
        gap: 10,
      },

      responsive: `
        @media (max-width: 860px) {
          .__grid2 { grid-template-columns: 1fr !important; }
          .__footer { justify-content: stretch !important; }
          .__footer button { width: 100%; }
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
        <Link to="/dashboard" style={styles.crumbHome}>
          <span aria-hidden="true">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path
                d="M3 10.5 12 3l9 7.5V21a1 1 0 0 1-1 1h-6v-7H10v7H4a1 1 0 0 1-1-1V10.5Z"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinejoin="round"
              />
            </svg>
          </span>
          Dashboard
        </Link>
        <span style={styles.crumbSep}>›</span>
        <Link to="/catalog/categories" style={{ color: "#64748B", textDecoration: "none", fontWeight: 850 }}>
          Danh mục
        </Link>
        <span style={styles.crumbSep}>›</span>
        <span style={{ color: "#0F172A" }}>Tạo mới</span>
      </div>

      <h1 style={styles.title}>Tạo danh mục</h1>
      <p style={styles.subtitle}>Thêm danh mục thuốc mới vào hệ thống kho &amp; bán hàng.</p>

      <div style={styles.card}>
        <div style={styles.cardHead}>
          <div style={styles.headIcon} aria-hidden="true">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path
                d="M12 5v14M5 12h14"
                stroke="currentColor"
                strokeWidth="2.6"
                strokeLinecap="round"
              />
            </svg>
          </div>

          <div style={styles.headTitleWrap}>
            <h2 style={styles.headTitle}>Thông tin danh mục</h2>
            <p style={styles.headSub}>Vui lòng nhập các thông tin bên dưới.</p>
          </div>
        </div>

        <div style={styles.alerts}>
          {err && <div style={styles.err}>{err}</div>}
          {msg && <div style={styles.ok}>{msg}</div>}
        </div>

        <form onSubmit={submit}>
          <div style={styles.body}>
            <div style={styles.grid2} className="__grid2">
              {/* Category Name */}
              <div style={styles.field}>
                <div style={styles.labelRow}>
                  <label style={styles.label} htmlFor="catName">
                    Tên danh mục <span style={styles.req}>*</span>
                  </label>
                </div>
                <input
                  id="catName"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Ví dụ: Kháng sinh"
                  style={styles.input}
                />
              </div>

              {/* Category Code */}
              <div style={styles.field}>
                <div style={styles.labelRow}>
                  <label style={styles.label} htmlFor="catCode">
                    Mã danh mục
                  </label>
                  <span style={styles.optional}>Không bắt buộc</span>
                </div>
                <input
                  id="catCode"
                  value={form.code}
                  onChange={(e) => setForm({ ...form, code: e.target.value })}
                  placeholder="Ví dụ: CAT-ANT-001"
                  style={styles.input}
                />
              </div>
            </div>

            {/* Description */}
            <div style={{ marginTop: 18 }}>
              <div style={styles.field}>
                <div style={styles.labelRow}>
                  <label style={styles.label} htmlFor="catDesc">
                    Mô tả
                  </label>
                </div>
                <textarea
                  id="catDesc"
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  placeholder="Nhập mô tả ngắn về danh mục này..."
                  style={styles.textarea}
                />
                <div style={styles.help}>
                  Gợi ý: mô tả nhóm thuốc, công dụng chung, hoặc phạm vi sử dụng của danh mục.
                </div>
              </div>
            </div>
          </div>

          <div style={styles.footer} className="__footer">
            <button type="button" onClick={() => nav("/catalog/categories")} style={styles.btnGhost}>
              Hủy
            </button>

            <button type="submit" style={styles.btnPrimary}>
              <span aria-hidden="true">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M20 6 9 17l-5-5"
                    stroke="white"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              Tạo danh mục
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
