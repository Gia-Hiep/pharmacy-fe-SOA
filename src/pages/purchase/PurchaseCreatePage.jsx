import React, { useEffect, useMemo, useState } from "react";
import { purchaseApi } from "../../api/purchaseApi";
import { supplierApi } from "../../api/supplierApi";
import { useNavigate } from "react-router-dom";

export default function PurchaseCreatePage() {
  const nav = useNavigate();
  const [suppliers, setSuppliers] = useState([]);
  const [form, setForm] = useState(() => ({
    code: `pn_${Date.now()}`,
    supplierId: "",
    notes: "",
  }));

  const [err, setErr] = useState("");

  useEffect(() => {
    supplierApi
      .list()
      .then(setSuppliers)
      .catch(() => {});
  }, []);

  const submit = async (e) => {
    e.preventDefault();
    setErr("");
    try {
      const created = await purchaseApi.create({
        code: form.code,
        supplierId: form.supplierId ? Number(form.supplierId) : null,
        notes: form.notes || null,
      });
      nav(`/purchase/purchases/${created.id}`);
    } catch (e) {
      setErr(e?.response?.data?.message || e?.message || "Tạo phiếu nhập thất bại");
    }
  };

  const styles = useMemo(
    () => ({
      page: {
        maxWidth: 980,
        margin: "30px auto",
        fontFamily:
          "system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif",
      },

      breadcrumb: {
        display: "flex",
        alignItems: "center",
        gap: 10,
        margin: "6px 0 14px",
        color: "#64748B",
        fontWeight: 700,
        fontSize: 14,
      },
      crumbLink: {
        color: "#2563EB",
        textDecoration: "none",
        fontWeight: 800,
      },
      crumbSep: { opacity: 0.6 },

      card: {
        border: "1px solid #E6EDF7",
        borderRadius: 14,
        background: "#FFFFFF",
        boxShadow: "0 10px 30px rgba(15, 23, 42, 0.06)",
        overflow: "hidden",
      },

      head: {
        padding: "22px 26px 18px",
        borderBottom: "1px solid #EEF2F7",
      },
      title: {
        margin: 0,
        fontSize: 30,
        fontWeight: 900,
        color: "#0F172A",
        letterSpacing: "-0.02em",
      },
      subtitle: {
        margin: "6px 0 0",
        color: "#4B6AA7",
        fontWeight: 700,
      },

      body: { padding: 26 },
      grid2: {
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: 18,
      },
      field: { display: "grid", gap: 8 },
      label: {
        color: "#0F172A",
        fontWeight: 900,
        fontSize: 14,
      },
      req: { color: "#EF4444", marginLeft: 4 },

      inputWrap: { position: "relative" },
      input: {
        width: "100%",
        height: 44,
        borderRadius: 10,
        border: "1px solid #D7E0EE",
        background: "#FFFFFF",
        padding: "0 14px",
        outline: "none",
        fontWeight: 700,
        color: "#0F172A",
        boxShadow: "0 1px 0 rgba(15, 23, 42, 0.02)",
      },
      inputDisabled: {
        background: "#F8FAFF",
        color: "#334155",
      },
      select: {
        width: "100%",
        height: 44,
        borderRadius: 10,
        border: "1px solid #D7E0EE",
        background: "#FFFFFF",
        padding: "0 40px 0 14px",
        outline: "none",
        fontWeight: 700,
        color: "#0F172A",
        appearance: "none",
      },
      chevron: {
        position: "absolute",
        right: 12,
        top: "50%",
        transform: "translateY(-50%)",
        pointerEvents: "none",
        color: "#64748B",
      },

      hintRow: {
        display: "flex",
        alignItems: "center",
        gap: 8,
        marginTop: 6,
        color: "#5B76A8",
        fontWeight: 700,
        fontSize: 13,
      },
      okBadge: {
        position: "absolute",
        right: 10,
        top: "50%",
        transform: "translateY(-50%)",
        width: 20,
        height: 20,
        borderRadius: 999,
        background: "#DCFCE7",
        border: "1px solid #86EFAC",
        display: "grid",
        placeItems: "center",
        color: "#16A34A",
      },

      notesArea: {
        width: "100%",
        minHeight: 120,
        resize: "vertical",
        borderRadius: 12,
        border: "1px solid #D7E0EE",
        padding: 14,
        outline: "none",
        fontWeight: 700,
        color: "#0F172A",
      },

      err: {
        margin: "12px 0 0",
        background: "#FEF2F2",
        border: "1px solid #FECACA",
        color: "#B91C1C",
        padding: "10px 12px",
        borderRadius: 10,
        fontWeight: 800,
      },

      footer: {
        padding: "18px 26px",
        borderTop: "1px solid #EEF2F7",
        background: "#F8FAFF",
        display: "flex",
        justifyContent: "flex-end",
        gap: 12,
      },

      btn: {
        height: 42,
        padding: "0 16px",
        borderRadius: 10,
        border: "1px solid #D7E0EE",
        background: "#FFFFFF",
        fontWeight: 900,
        cursor: "pointer",
        color: "#0F172A",
        display: "inline-flex",
        alignItems: "center",
        gap: 10,
      },
      primary: {
        borderColor: "rgba(22, 93, 236, 0.35)",
        background: "#165DEC",
        color: "#FFFFFF",
        boxShadow: "0 14px 28px rgba(22, 93, 236, 0.18)",
      },
      plusCircle: {
        width: 18,
        height: 18,
        borderRadius: 999,
        background: "rgba(255,255,255,0.18)",
        display: "grid",
        placeItems: "center",
      },

      footerNote: {
        marginTop: 14,
        textAlign: "center",
        color: "#64748B",
        fontWeight: 700,
        fontSize: 13,
      },
    }),
    []
  );

  return (
    <div style={styles.page}>
      {/* Breadcrumb (visual only) */}
      <nav style={styles.breadcrumb} aria-label="Breadcrumb">
        <a href="#" style={styles.crumbLink} onClick={(e) => e.preventDefault()}>
          Trang chủ
        </a>
        <span style={styles.crumbSep}>›</span>
        <a href="#" style={styles.crumbLink} onClick={(e) => e.preventDefault()}>
          Phiếu nhập
        </a>
        <span style={styles.crumbSep}>›</span>
        <span style={{ color: "#0F172A", fontWeight: 900 }}>Tạo mới</span>
      </nav>

      <section style={styles.card} aria-label="Create purchase order">
        <header style={styles.head}>
          <h1 style={styles.title}>Tạo phiếu nhập</h1>
          <p style={styles.subtitle}>
            Nhập thông tin bên dưới để tạo phiếu nhập kho mới.
          </p>

          {err && <div style={styles.err}>{err}</div>}
        </header>

        <div style={styles.body}>
          <form onSubmit={submit}>
            <div style={styles.grid2}>
              {/* Code */}
              <div style={styles.field}>
                <label style={styles.label}>
                  Mã phiếu
                </label>

                <div style={styles.inputWrap}>
                  <input
                    placeholder="mã phiếu"
                    value={form.code}
                    onChange={(e) => setForm({ ...form, code: e.target.value })}
                    style={{ ...styles.input, paddingRight: 44, ...styles.inputDisabled }}
                  />
                  {/* green check (visual) */}
                  <span style={styles.okBadge} aria-hidden="true" title="OK">
                    <svg viewBox="0 0 24 24" width="14" height="14" fill="none">
                      <path
                        d="M20 6L9 17l-5-5"
                        stroke="currentColor"
                        strokeWidth="2.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                </div>

                <div style={styles.hintRow}>
                  <span aria-hidden="true">Mã định danh duy nhất tự động tạo.</span>
                </div>
              </div>

              {/* Supplier */}
              <div style={styles.field}>
                <label style={styles.label}>
                  Nhà cung cấp <span style={styles.req}>*</span>
                </label>

                <div style={styles.inputWrap}>
                  <select
                    value={form.supplierId}
                    onChange={(e) => setForm({ ...form, supplierId: e.target.value })}
                    style={styles.select}
                    aria-label="Supplier"
                  >
                    <option value="">Chọn nhà cung cấp...</option>
                    {suppliers.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.name} (#{s.id})
                      </option>
                    ))}
                  </select>

                  <span style={styles.chevron} aria-hidden="true">
                    <svg viewBox="0 0 24 24" width="18" height="18" fill="none">
                      <path
                        d="M6 9l6 6 6-6"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                </div>
              </div>

              {/* Notes (full width) */}
              <div style={{ ...styles.field, gridColumn: "1 / -1", marginTop: 6 }}>
                <label style={styles.label}>Ghi chú</label>
                <textarea
                  placeholder="Nhập hướng dẫn cụ thể, chi tiết giao hàng hoặc ghi chú nội bộ tại đây..."
                  value={form.notes}
                  onChange={(e) => setForm({ ...form, notes: e.target.value })}
                  style={styles.notesArea}
                />
              </div>

              {/* Submit buttons */}
              <div style={{ gridColumn: "1 / -1", marginTop: 4 }}>
                <div style={styles.footer}>
                  <button
                    type="button"
                    onClick={() => nav(-1)}
                    style={styles.btn}
                  >
                    Quay lại
                  </button>

                  <button type="submit" style={{ ...styles.btn, ...styles.primary }}>
                    <span style={styles.plusCircle} aria-hidden="true">
                      <svg viewBox="0 0 24 24" width="14" height="14" fill="none">
                        <path
                          d="M12 5v14M5 12h14"
                          stroke="currentColor"
                          strokeWidth="2.4"
                          strokeLinecap="round"
                        />
                      </svg>
                    </span>
                    Tạo
                  </button>
                </div>

                <div style={styles.footerNote}>
                  © 2023 Hệ thống quản lý nhà thuốc. Bảo lưu mọi quyền.
                </div>
              </div>
            </div>
          </form>
        </div>
      </section>
    </div>
  );
}
