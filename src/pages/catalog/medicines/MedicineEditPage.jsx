import React, { useEffect, useMemo, useState } from "react";
import { catalogApi } from "../../../api/catalogApi";
import { useNavigate, useParams } from "react-router-dom";

export default function MedicineEditPage() {
  const nav = useNavigate();
  const { id } = useParams();
  const [cats, setCats] = useState([]);
  const [form, setForm] = useState(null);
  const [err, setErr] = useState("");
  const [msg, setMsg] = useState("");

  useEffect(() => {
    catalogApi
      .listCategories()
      .then((d) => setCats(Array.isArray(d) ? d : []))
      .catch(() => setCats([]));
  }, []);

  useEffect(() => {
    (async () => {
      setErr("");
      try {
        const m = await catalogApi.getMedicine(id);
        setForm({
          code: m.code || "",
          name: m.name || "",
          genericName: m.genericName || "",
          unit: m.unit || "",
          rx: !!m.rx,
          manufacturer: m.manufacturer || "",
          categoryId: m.categoryId ?? "",
          defaultSupplierId: m.defaultSupplierId ?? "",
          barcode: m.barcode || "",
          imageUrl: m.imageUrl || "",
          description: m.description || "",
          usageInstructions: m.usageInstructions || "",
          sideEffects: m.sideEffects || "",
          status: m.status || "ACTIVE",
        });
      } catch (e) {
        setErr(e?.response?.data?.message || e?.message || "Tải dữ liệu thất bại");
      }
    })();
  }, [id]);

  const submit = async (e) => {
    e.preventDefault();
    setErr("");
    setMsg("");
    try {
      const payload = {
        code: form.code.trim(),
        name: form.name.trim(),
        genericName: form.genericName?.trim() || null,
        unit: form.unit.trim(),
        rx: !!form.rx,
        manufacturer: form.manufacturer?.trim() || null,
        categoryId: form.categoryId === "" ? null : Number(form.categoryId),
        defaultSupplierId:
          form.defaultSupplierId === "" ? null : Number(form.defaultSupplierId),
        barcode: form.barcode?.trim() || null,
        imageUrl: form.imageUrl?.trim() || null,
        description: form.description?.trim() || null,
        usageInstructions: form.usageInstructions?.trim() || null,
        sideEffects: form.sideEffects?.trim() || null,
        status: form.status || "ACTIVE",
      };

      await catalogApi.updateMedicine(id, payload);
       setMsg("Cập nhật thành công");
      nav(`/catalog/medicines/${id}`);
    } catch (e) {
      setErr(e?.response?.data?.message || e?.message || "Cập nhật thất bại");
    }
  };

  const styles = useMemo(
    () => ({
      page: {
        maxWidth: 1180,
        margin: "0 auto",
        padding: "24px 18px 60px",
        fontFamily:
          "system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif",
        color: "#0F172A",
      },

      breadcrumb: {
        display: "flex",
        alignItems: "center",
        gap: 10,
        fontSize: 14,
        fontWeight: 800,
        color: "#64748B",
        marginBottom: 16,
      },
      crumbSep: { color: "#CBD5E1" },
      crumbLink: { color: "#64748B", textDecoration: "none" },
      crumbActive: { color: "#1D4ED8", textDecoration: "none", fontWeight: 950 },

      header: {
        display: "flex",
        alignItems: "flex-start",
        justifyContent: "space-between",
        gap: 14,
        marginBottom: 16,
      },
      title: {
        margin: 0,
        fontSize: 38,
        fontWeight: 950,
        letterSpacing: "-0.03em",
        color: "#0B1220",
      },
      subtitle: {
        margin: "6px 0 0",
        fontSize: 15,
        fontWeight: 750,
        color: "#64748B",
      },

      statusPill: {
        display: "inline-flex",
        alignItems: "center",
        gap: 10,
        padding: "8px 12px",
        borderRadius: 999,
        background: "rgba(34, 197, 94, 0.12)",
        border: "1px solid rgba(34, 197, 94, 0.22)",
        color: "#166534",
        fontWeight: 950,
        whiteSpace: "nowrap",
        marginTop: 8,
      },
      statusDot: {
        width: 9,
        height: 9,
        borderRadius: 999,
        background: "#22C55E",
        boxShadow: "0 0 0 4px rgba(34, 197, 94, 0.14)",
      },

      card: {
        background: "#FFFFFF",
        border: "1px solid #E6EDF7",
        borderRadius: 14,
        boxShadow: "0 14px 30px rgba(15, 23, 42, 0.06)",
        overflow: "hidden",
      },
      cardBody: { padding: 18 },

      sectionTitleRow: {
        display: "flex",
        alignItems: "center",
        gap: 10,
        padding: "18px 18px 14px",
      },
      sectionIcon: {
        width: 28,
        height: 28,
        borderRadius: 10,
        display: "grid",
        placeItems: "center",
        background: "rgba(22, 93, 236, 0.10)",
        border: "1px solid rgba(22, 93, 236, 0.18)",
        color: "#165DEC",
        flex: "0 0 auto",
      },
      sectionTitle: { margin: 0, fontSize: 18, fontWeight: 950, color: "#0B1220" },

      divider: { height: 1, background: "#EEF2F7" },

      grid3: {
        display: "grid",
        gridTemplateColumns: "1fr 1fr 1fr",
        gap: 18,
      },
      grid2: {
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: 18,
      },

      field: { display: "flex", flexDirection: "column", gap: 8 },
      label: { fontSize: 13, fontWeight: 900, color: "#0F172A" },
      requiredStar: { color: "#EF4444", marginLeft: 4, fontWeight: 950 },
      helpText: { fontSize: 12.5, fontWeight: 800, color: "#64748B" },

      input: {
        height: 44,
        borderRadius: 10,
        border: "1px solid #D7E2F2",
        background: "#FFFFFF",
        padding: "0 12px",
        outline: "none",
        fontSize: 14,
        fontWeight: 800,
        color: "#0F172A",
      },
      inputDisabled: {
        background: "#F8FAFC",
        color: "#64748B",
      },
      textarea: {
        borderRadius: 10,
        border: "1px solid #D7E2F2",
        background: "#FFFFFF",
        padding: "12px 12px",
        outline: "none",
        fontSize: 14,
        fontWeight: 800,
        color: "#0F172A",
        minHeight: 110,
        resize: "vertical",
      },
      select: {
        height: 44,
        borderRadius: 10,
        border: "1px solid #D7E2F2",
        background: "#FFFFFF",
        padding: "0 12px",
        outline: "none",
        fontSize: 14,
        fontWeight: 800,
        color: "#0F172A",
      },

      rxBox: {
        height: 44,
        borderRadius: 10,
        border: "1px solid #E6EDF7",
        background: "#F8FAFC",
        padding: "0 12px",
        display: "flex",
        alignItems: "center",
        gap: 12,
      },
      checkbox: {
        width: 18,
        height: 18,
        borderRadius: 6,
        accentColor: "#165DEC",
      },
      rxTextWrap: { display: "flex", flexDirection: "column", gap: 2 },
      rxTitle: { fontSize: 14, fontWeight: 950, color: "#0F172A", margin: 0 },
      rxSub: { fontSize: 12.5, fontWeight: 800, color: "#64748B", margin: 0 },

      footer: {
        padding: "14px 18px",
        background: "#F8FAFC",
        borderTop: "1px solid #EEF2F7",
        display: "flex",
        justifyContent: "flex-end",
        gap: 10,
      },
      btn: {
        height: 40,
        padding: "0 16px",
        borderRadius: 10,
        border: "1px solid #D7E2F2",
        background: "#FFFFFF",
        fontWeight: 950,
        cursor: "pointer",
        color: "#0F172A",
      },
      btnPrimary: {
        height: 40,
        padding: "0 18px",
        borderRadius: 10,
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

      alertErr: {
        padding: "10px 12px",
        borderRadius: 10,
        background: "rgba(239, 68, 68, 0.10)",
        border: "1px solid rgba(239, 68, 68, 0.22)",
        color: "#B91C1C",
        fontWeight: 850,
        fontSize: 14,
        marginBottom: 12,
      },
      alertOk: {
        padding: "10px 12px",
        borderRadius: 10,
        background: "rgba(34, 197, 94, 0.10)",
        border: "1px solid rgba(34, 197, 94, 0.20)",
        color: "#166534",
        fontWeight: 850,
        fontSize: 14,
        marginBottom: 12,
      },

      responsive: `
        @media (max-width: 1024px){
          .__grid3 { grid-template-columns: 1fr; }
          .__grid2 { grid-template-columns: 1fr; }
        }
      `,
    }),
    []
  );

  if (!form && !err) {
    return (
      <div style={styles.page}>
        <div style={{ color: "#64748B", fontWeight: 800 }}>Đang tải...</div>
      </div>
    );
  }

  return (
    <div style={styles.page}>
      <style>{styles.responsive}</style>

      <nav style={styles.breadcrumb} aria-label="Breadcrumb">
        <span aria-hidden="true">🏠</span>
        <span style={styles.crumbSep}>›</span>
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault();
            nav("/catalog/medicines");
          }}
          style={styles.crumbLink}
        >
          Kho
        </a>
        <span style={styles.crumbSep}>›</span>
        <a href="#" onClick={(e) => e.preventDefault()} style={styles.crumbActive}>
          Sửa thuốc
        </a>
      </nav>

      <header style={styles.header}>
        <div>
          <h1 style={styles.title}>Chỉnh sửa thông tin thuốc</h1>
          <p style={styles.subtitle}>Cập nhật thông tin chi tiết về sản phẩm.</p>
        </div>

        <div style={styles.statusPill} aria-label="Status">
          <span style={styles.statusDot} aria-hidden="true" />
          Đang hoạt động trong kho
        </div>
      </header>

      {err && <div style={styles.alertErr}>{err}</div>}
      {msg && <div style={styles.alertOk}>{msg}</div>}

      {form && (
        <form onSubmit={submit} style={styles.card}>
          {/* BASIC INFORMATION */}
          <div style={styles.sectionTitleRow}>
            <div style={styles.sectionIcon} aria-hidden="true">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path
                  d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Z"
                  stroke="currentColor"
                  strokeWidth="2.2"
                />
                <path
                  d="M12 10v7"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
                <path
                  d="M12 7.2h.01"
                  stroke="currentColor"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                />
              </svg>
            </div>
            <h2 style={styles.sectionTitle}>Thông tin cơ bản</h2>
          </div>
          <div style={styles.divider} />

          <div style={styles.cardBody}>
            <div style={styles.grid3} className="__grid3">
              {/* code (disabled) */}
              <div style={styles.field}>
                <label style={styles.label}>Mã thuốc</label>
                <input
                  value={form.code}
                  onChange={(e) => setForm({ ...form, code: e.target.value })}
                  style={{ ...styles.input, ...styles.inputDisabled }}
                  disabled
                />
                <div style={styles.helpText}>Mã định danh không thể thay đổi.</div>
              </div>

              {/* name (required) */}
              <div style={styles.field}>
                <label style={styles.label}>
                  Tên thương mại<span style={styles.requiredStar}>*</span>
                </label>
                <input
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  style={styles.input}
                  placeholder="Ví dụ: Amoxicillin 500mg"
                />
              </div>

              {/* generic */}
              <div style={styles.field}>
                <label style={styles.label}>Tên gốc (Hoạt chất)</label>
                <input
                  value={form.genericName}
                  onChange={(e) =>
                    setForm({ ...form, genericName: e.target.value })
                  }
                  style={styles.input}
                  placeholder="Ví dụ: Amoxicillin"
                />
              </div>
            </div>

            <div style={{ height: 14 }} />

            <div style={styles.grid2} className="__grid2">
              {/* barcode */}
              <div style={styles.field}>
                <label style={styles.label}>Mã vạch (UPC/EAN)</label>
                <input
                  value={form.barcode}
                  onChange={(e) => setForm({ ...form, barcode: e.target.value })}
                  style={styles.input}
                  placeholder="Quét hoặc nhập mã vạch"
                />
              </div>

              {/* manufacturer (kept as input; UI styled like select) */}
              <div style={styles.field}>
                <label style={styles.label}>Nhà sản xuất</label>
                <input
                  value={form.manufacturer}
                  onChange={(e) =>
                    setForm({ ...form, manufacturer: e.target.value })
                  }
                  style={styles.input}
                  placeholder="Ví dụ: Pfizer Inc."
                />
              </div>
            </div>
          </div>

          <div style={styles.divider} />

          {/* CLASSIFICATION & DETAILS */}
          <div style={{ ...styles.sectionTitleRow, paddingTop: 16 }}>
            <div style={styles.sectionIcon} aria-hidden="true">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path
                  d="M4 10h16M7 4h10l3 6-3 10H7L4 10l3-6Z"
                  stroke="currentColor"
                  strokeWidth="2.1"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <h2 style={styles.sectionTitle}>Phân loại &amp; Chi tiết</h2>
          </div>
          <div style={styles.divider} />

          <div style={styles.cardBody}>
            <div style={styles.grid3} className="__grid3">
              {/* category (required in UI, logic unchanged) */}
              <div style={styles.field}>
                <label style={styles.label}>
                  Danh mục<span style={styles.requiredStar}>*</span>
                </label>
                <select
                  value={form.categoryId}
                  onChange={(e) =>
                    setForm({ ...form, categoryId: e.target.value })
                  }
                  style={styles.select}
                >
                  <option value="">Chọn danh mục</option>
                  {cats.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name} ({c.code})
                    </option>
                  ))}
                </select>
              </div>

              {/* unit (required in UI, logic unchanged) */}
              <div style={styles.field}>
                <label style={styles.label}>
                  Đơn vị tính<span style={styles.requiredStar}>*</span>
                </label>
                <input
                  value={form.unit}
                  onChange={(e) => setForm({ ...form, unit: e.target.value })}
                  style={styles.input}
                  placeholder="Ví dụ: Viên (Vỉ)"
                />
              </div>

              {/* rx rules box */}
              <div style={styles.field}>
                <label style={styles.label}>Quy định kê đơn</label>
                <div style={styles.rxBox}>
                  <input
                    type="checkbox"
                    checked={form.rx}
                    onChange={(e) => setForm({ ...form, rx: e.target.checked })}
                    style={styles.checkbox}
                    aria-label="Rx Required"
                  />
                  <div style={styles.rxTextWrap}>
                    <p style={styles.rxTitle}>Yêu cầu đơn thuốc</p>
                    <p style={styles.rxSub}>
                      Chỉ bán khi có đơn thuốc hợp lệ
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div style={{ height: 18 }} />

            <div style={styles.field}>
              <label style={styles.label}>Mô tả / Ghi chú</label>
              <textarea
                value={form.description}
                onChange={(e) =>
                  setForm({ ...form, description: e.target.value })
                }
                style={styles.textarea}
                placeholder="Nhập ghi chú hoặc mô tả..."
              />
            </div>
          </div>

          {/* FOOTER ACTIONS */}
          <div style={styles.footer}>
            <button type="button" style={styles.btn} onClick={() => nav(-1)}>
              Hủy
            </button>
            <button type="submit" style={styles.btnPrimary}>
              <span aria-hidden="true" style={{ display: "inline-flex" }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M5 7h11l3 3v9a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V7Z"
                    stroke="white"
                    strokeWidth="2.2"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M7 7V4h10v6"
                    stroke="white"
                    strokeWidth="2.2"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M8 20v-6h8v6"
                    stroke="white"
                    strokeWidth="2.2"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              Lưu thay đổi
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
