import React, { useEffect, useMemo, useState } from "react";
import { catalogApi } from "../../../api/catalogApi";
import { Link, useNavigate } from "react-router-dom";

export default function MedicineCreatePage() {
  const nav = useNavigate();
  const [cats, setCats] = useState([]);
  const [form, setForm] = useState({
    code: "",
    name: "",
    genericName: "",
    unit: "vien",
    rx: false,
    manufacturer: "",
    categoryId: "",
    defaultSupplierId: "",
    salePrice: 0,
    barcode: "",
    imageUrl: "",
    description: "",
    usageInstructions: "",
    sideEffects: "",
    status: "ACTIVE",
  });
  const [err, setErr] = useState("");

  useEffect(() => {
    catalogApi
      .listCategories()
      .then((d) => setCats(Array.isArray(d) ? d : []))
      .catch(() => setCats([]));
  }, []);

  const submit = async (e) => {
    e.preventDefault();
    setErr("");
    try {
      if (!form.code?.trim()) throw new Error("Mã thuốc là bắt buộc");
      if (!form.name?.trim()) throw new Error("Tên thuốc là bắt buộc");
      if (!form.unit?.trim()) throw new Error("Đơn vị tính là bắt buộc");

      const payload = {
        code: form.code.trim(),
        name: form.name.trim(),
        genericName: form.genericName?.trim() || null,
        unit: form.unit.trim(),
        rx: !!form.rx,
        manufacturer: form.manufacturer?.trim() || null,
        categoryId: form.categoryId ? Number(form.categoryId) : null,
        defaultSupplierId: form.defaultSupplierId
          ? Number(form.defaultSupplierId)
          : null,
        salePrice: Number(form.salePrice || 0),
        barcode: form.barcode?.trim() || null,
        imageUrl: form.imageUrl?.trim() || null,
        description: form.description?.trim() || null,
        usageInstructions: form.usageInstructions?.trim() || null,
        sideEffects: form.sideEffects?.trim() || null,
        status: form.status || "ACTIVE",
      };

      const created = await catalogApi.createMedicine(payload);
      nav(`/catalog/medicines/${created.id}`);
    } catch (e) {
      setErr(e?.response?.data?.message || e?.message || "Tạo thất bại");
    }
  };

  const styles = useMemo(
    () => ({
      page: {
        maxWidth: 1120,
        margin: "0 auto",
        padding: "26px 18px 54px",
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
        fontWeight: 800,
        marginBottom: 14,
      },
      sep: { color: "#CBD5E1" },
      crumbLink: {
        color: "#2563EB",
        textDecoration: "none",
        fontWeight: 900,
        display: "inline-flex",
        alignItems: "center",
        gap: 8,
      },

      headerRow: {
        display: "flex",
        alignItems: "flex-start",
        justifyContent: "space-between",
        gap: 16,
        marginBottom: 18,
      },
      title: {
        margin: 0,
        fontSize: 36,
        fontWeight: 950,
        letterSpacing: "-0.03em",
        color: "#0B1220",
      },
      subtitle: {
        margin: "6px 0 0",
        fontSize: 15,
        fontWeight: 750,
        color: "#35558A",
      },

      card: {
        background: "#FFFFFF",
        border: "1px solid #E6EDF7",
        borderRadius: 14,
        boxShadow: "0 14px 30px rgba(15, 23, 42, 0.06)",
        overflow: "hidden",
      },

      section: {
        padding: "18px 18px 16px",
        borderTop: "1px solid #EEF2F7",
      },
      sectionHeader: {
        display: "flex",
        alignItems: "center",
        gap: 10,
        marginBottom: 14,
      },
      sectionIcon: {
        width: 28,
        height: 28,
        borderRadius: 8,
        display: "grid",
        placeItems: "center",
        background: "rgba(22, 93, 236, 0.10)",
        border: "1px solid rgba(22, 93, 236, 0.18)",
        color: "#165DEC",
        flex: "0 0 auto",
      },
      sectionTitle: {
        margin: 0,
        fontSize: 16,
        fontWeight: 950,
        color: "#0B1220",
      },

      grid2: {
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: 16,
      },
      grid3: {
        display: "grid",
        gridTemplateColumns: "1fr 1fr 220px",
        gap: 16,
        alignItems: "end",
      },
      full: { gridColumn: "1 / -1" },

      field: { display: "flex", flexDirection: "column", gap: 8 },
      label: { fontSize: 13, fontWeight: 900, color: "#0F172A" },
      req: { color: "#EF4444", marginLeft: 4, fontWeight: 950 },
      hint: { fontSize: 12.5, fontWeight: 750, color: "#64748B" },

      input: {
        height: 44,
        padding: "0 14px",
        borderRadius: 10,
        border: "1px solid #D7E2F2",
        outline: "none",
        background: "#F8FAFF",
        fontSize: 14,
        fontWeight: 750,
        color: "#0F172A",
      },
      select: {
        height: 44,
        padding: "0 14px",
        borderRadius: 10,
        border: "1px solid #D7E2F2",
        outline: "none",
        background: "#F8FAFF",
        fontSize: 14,
        fontWeight: 800,
        color: "#0F172A",
      },
      textarea: {
        padding: "12px 14px",
        borderRadius: 10,
        border: "1px solid #D7E2F2",
        outline: "none",
        background: "#F8FAFF",
        fontSize: 14,
        fontWeight: 750,
        color: "#0F172A",
        minHeight: 100,
        resize: "vertical",
      },

      inputWithIcon: { position: "relative" },
      rightIcon: {
        position: "absolute",
        right: 12,
        top: "50%",
        transform: "translateY(-50%)",
        color: "#1D4ED8",
        opacity: 0.9,
        pointerEvents: "none",
      },

      checkboxRow: {
        display: "flex",
        alignItems: "center",
        gap: 10,
        height: 44,
        padding: "0 12px",
        borderRadius: 10,
        border: "1px solid #D7E2F2",
        background: "#F8FAFF",
      },
      checkboxLabel: { fontSize: 14, fontWeight: 900, color: "#0F172A" },

      err: {
        marginBottom: 12,
        padding: "10px 12px",
        borderRadius: 10,
        background: "rgba(239, 68, 68, 0.10)",
        border: "1px solid rgba(239, 68, 68, 0.22)",
        color: "#B91C1C",
        fontWeight: 850,
        fontSize: 14,
      },

      footer: {
        display: "flex",
        justifyContent: "flex-end",
        gap: 12,
        padding: "16px 18px",
        borderTop: "1px solid #EEF2F7",
        background: "#F8FAFC",
      },
      btn: {
        height: 44,
        padding: "0 16px",
        borderRadius: 12,
        border: "1px solid #D7E2F2",
        background: "#FFFFFF",
        fontWeight: 950,
        cursor: "pointer",
        color: "#0F172A",
        minWidth: 120,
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
        minWidth: 170,
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 10,
        boxShadow: "0 14px 30px rgba(22, 93, 236, 0.18)",
      },

      responsive: `
        @media (max-width: 980px){
          .__headerRow{ flex-direction: column; align-items: stretch; }
        }
        @media (max-width: 880px){
          .__grid2{ grid-template-columns: 1fr; }
          .__grid3{ grid-template-columns: 1fr; }
        }
      `,
    }),
    []
  );

  return (
    <div style={styles.page}>
      <style>{styles.responsive}</style>

      <nav style={styles.breadcrumb} aria-label="Breadcrumb">
        <Link to="/dashboard" style={styles.crumbLink}>
          <span aria-hidden="true" style={{ display: "inline-flex" }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path
                d="M3 10.5 12 3l9 7.5V21a1 1 0 0 1-1 1h-6v-7H10v7H4a1 1 0 0 1-1-1V10.5Z"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinejoin="round"
              />
            </svg>
          </span>
          Trang chủ
        </Link>
        <span style={styles.sep}>›</span>
        <Link
          to="/catalog/medicines"
          style={{ color: "#64748B", textDecoration: "none", fontWeight: 850 }}
        >
          Thuốc
        </Link>
        <span style={styles.sep}>›</span>
        <span style={{ color: "#0F172A" }}>Tạo mới</span>
      </nav>

      <div style={styles.headerRow} className="__headerRow">
        <div>
          <h1 style={styles.title}>Tạo thuốc</h1>
          <p style={styles.subtitle}>Thêm thuốc mới vào hệ thống quản lý danh mục.</p>
        </div>
      </div>

      {err && <div style={styles.err}>{err}</div>}

      <form onSubmit={submit}>
        <div style={styles.card}>
          {/* ===== Thông tin cơ bản ===== */}
          <section style={{ ...styles.section, borderTop: "none" }}>
            <div style={styles.sectionHeader}>
              <div style={styles.sectionIcon} aria-hidden="true">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M12 5v14M5 12h14"
                    stroke="currentColor"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
              <h2 style={styles.sectionTitle}>Thông tin cơ bản</h2>
            </div>

            <div style={styles.grid2} className="__grid2">
              <div style={styles.field}>
                <label style={styles.label}>
                  Mã thuốc<span style={styles.req}>*</span>
                </label>
                <input
                  placeholder="Ví dụ: MED-001"
                  value={form.code}
                  onChange={(e) => setForm({ ...form, code: e.target.value })}
                  style={styles.input}
                />
                <div style={styles.hint}>Mã duy nhất để tra cứu nhanh trong hệ thống.</div>
              </div>

              <div style={styles.field}>
                <label style={styles.label}>
                  Tên thuốc<span style={styles.req}>*</span>
                </label>
                <input
                  placeholder="Ví dụ: Amoxicillin"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  style={styles.input}
                />
                <div style={styles.hint}>Tên thương mại/hiển thị khi bán hàng.</div>
              </div>
            </div>

            <div style={{ height: 12 }} />

            <div style={styles.grid3} className="__grid3">
              <div style={styles.field}>
                <label style={styles.label}>Tên gốc (Generic)</label>
                <input
                  placeholder="Ví dụ: Amoxicillin Trihydrate"
                  value={form.genericName}
                  onChange={(e) => setForm({ ...form, genericName: e.target.value })}
                  style={styles.input}
                />
              </div>

              <div style={styles.field}>
                <label style={styles.label}>
                  Đơn vị<span style={styles.req}>*</span>
                </label>
                <select
                  value={form.unit}
                  onChange={(e) => setForm({ ...form, unit: e.target.value })}
                  style={styles.select}
                >
                  {/* giữ nguyên value backend; chỉ đổi label UI */}
                  <option value="vien">Viên</option>
                  <option value="hop">Hộp</option>
                  <option value="chai">Chai</option>
                  <option value="goi">Gói</option>
                  <option value="ong">Ống</option>
                </select>
              </div>

              <div style={styles.field}>
                <label style={styles.label}>&nbsp;</label>
                <div style={styles.checkboxRow}>
                  <input
                    type="checkbox"
                    checked={form.rx}
                    onChange={(e) => setForm({ ...form, rx: e.target.checked })}
                    style={{ width: 18, height: 18 }}
                  />
                  <span style={styles.checkboxLabel}>Cần đơn (Rx)</span>
                </div>
              </div>
            </div>
          </section>

          {/* ===== Giá bán & phân loại ===== */}
          <section style={styles.section}>
            <div style={styles.sectionHeader}>
              <div style={styles.sectionIcon} aria-hidden="true">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M3 7h18v10H3V7Zm4 0V5h10v2"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M7 12h4"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
              <h2 style={styles.sectionTitle}>Giá bán &amp; phân loại</h2>
            </div>

            <div style={styles.grid2} className="__grid2">
              <div style={styles.field}>
                <label style={styles.label}>
                  Giá bán<span style={styles.req}>*</span>
                </label>
                <input
                  placeholder="0"
                  type="number"
                  value={form.salePrice}
                  onChange={(e) => setForm({ ...form, salePrice: e.target.value })}
                  style={styles.input}
                />
                <div style={styles.hint}>Đơn giá bán lẻ (VNĐ).</div>
              </div>

              <div style={styles.field}>
                <label style={styles.label}>
                  Danh mục<span style={styles.req}>*</span>
                </label>
                <select
                  value={form.categoryId}
                  onChange={(e) => setForm({ ...form, categoryId: e.target.value })}
                  style={styles.select}
                >
                  <option value="">Chọn danh mục</option>
                  {cats.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name} {c.code ? `(${c.code})` : ""}
                    </option>
                  ))}
                </select>
                <div style={styles.hint}>Dùng để lọc & thống kê theo nhóm thuốc.</div>
              </div>
            </div>
          </section>

          {/* ===== Thông tin bổ sung ===== */}
          <section style={styles.section}>
            <div style={styles.sectionHeader}>
              <div style={styles.sectionIcon} aria-hidden="true">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M6 2h9l3 3v17H6V2Z"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M9 12h6M9 16h6"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
              <h2 style={styles.sectionTitle}>Thông tin bổ sung</h2>
            </div>

            <div style={styles.grid2} className="__grid2">
              <div style={styles.field}>
                <label style={styles.label}>Nhà sản xuất</label>
                <input
                  placeholder="Ví dụ: Pfizer"
                  value={form.manufacturer}
                  onChange={(e) => setForm({ ...form, manufacturer: e.target.value })}
                  style={styles.input}
                />
              </div>

              <div style={styles.field}>
                <label style={styles.label}>Mã vạch</label>
                <div style={styles.inputWithIcon}>
                  <input
                    placeholder="Quét hoặc nhập mã"
                    value={form.barcode}
                    onChange={(e) => setForm({ ...form, barcode: e.target.value })}
                    style={{ ...styles.input, paddingRight: 44 }}
                  />
                  <span style={styles.rightIcon} aria-hidden="true">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                      <path
                        d="M4 7V5h2M18 5h2v2M20 17v2h-2M6 19H4v-2"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                      />
                      <path
                        d="M8 8v8M12 8v8M16 8v8"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                      />
                    </svg>
                  </span>
                </div>
              </div>

              <div style={{ ...styles.field, ...styles.full }}>
                <label style={styles.label}>Mô tả</label>
                <textarea
                  placeholder="Nhập mô tả chi tiết về thuốc..."
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  style={styles.textarea}
                />
              </div>

              <div style={styles.field}>
                <label style={styles.label}>Hướng dẫn sử dụng</label>
                <textarea
                  placeholder="Ví dụ: Uống 1 viên sau ăn..."
                  value={form.usageInstructions}
                  onChange={(e) =>
                    setForm({ ...form, usageInstructions: e.target.value })
                  }
                  style={{ ...styles.textarea, minHeight: 86 }}
                />
              </div>

              <div style={styles.field}>
                <label style={styles.label}>Tác dụng phụ</label>
                <textarea
                  placeholder="Ví dụ: Buồn ngủ, buồn nôn..."
                  value={form.sideEffects}
                  onChange={(e) => setForm({ ...form, sideEffects: e.target.value })}
                  style={{ ...styles.textarea, minHeight: 86 }}
                />
              </div>
            </div>
          </section>

          {/* Footer */}
          <div style={styles.footer}>
            <button type="button" style={styles.btn} onClick={() => nav(-1)}>
              Hủy
            </button>
            <button type="submit" style={styles.btnPrimary}>
              <span aria-hidden="true" style={{ display: "inline-flex" }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M5 12l4 4L19 6"
                    stroke="white"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              Tạo thuốc
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
