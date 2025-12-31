import React, { useMemo, useState } from "react";

export default function AddPrescriptionItemBox({ onAdd }) {
  const [medicineId, setMedicineId] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [dosageInstructions, setDosageInstructions] = useState("");

  const styles = useMemo(
    () => ({
      card: {
        border: "1px solid #DCE7FF",
        borderRadius: 14,
        background: "#FFFFFF",
        overflow: "hidden",
        boxShadow: "0 14px 36px rgba(15, 23, 42, 0.08)",
      },
      header: {
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 12,
        padding: "14px 16px",
        borderBottom: "1px solid #EEF2F6",
        background: "#F8FAFF",
      },
      headerLeft: { display: "flex", alignItems: "center", gap: 12 },
      icon: {
        width: 40,
        height: 40,
        borderRadius: 12,
        background: "#EEF4FF",
        border: "1px solid #DCE7FF",
        display: "grid",
        placeItems: "center",
        color: "#2563EB",
        fontWeight: 950,
      },
      titleWrap: { display: "grid", gap: 2 },
      title: {
        margin: 0,
        fontSize: 18,
        fontWeight: 950,
        color: "#0F172A",
        letterSpacing: "-0.01em",
        lineHeight: 1.1,
      },
      subtitle: {
        margin: 0,
        fontSize: 13,
        fontWeight: 750,
        color: "#1D4ED8",
      },
      status: {
        display: "inline-flex",
        alignItems: "center",
        gap: 8,
        color: "#334155",
        fontWeight: 800,
        fontSize: 13,
        whiteSpace: "nowrap",
      },
      dot: {
        width: 8,
        height: 8,
        borderRadius: 999,
        background: "#22C55E",
        display: "inline-block",
      },

      body: { padding: "16px 16px 14px" },

      grid: {
        display: "grid",
        gridTemplateColumns: "1.45fr 140px 1.2fr 160px",
        gap: 14,
        alignItems: "end",
      },

      field: { display: "grid", gap: 8, minWidth: 0 },
      labelRow: { display: "flex", alignItems: "baseline", gap: 8 },
      label: {
        fontSize: 13,
        fontWeight: 900,
        color: "#0F172A",
      },
      req: { color: "#EF4444", fontWeight: 950 },
      opt: { color: "#94A3B8", fontSize: 12, fontWeight: 800 },

      inputWrap: {
        position: "relative",
        display: "flex",
        alignItems: "center",
      },
      leftIcon: {
        position: "absolute",
        left: 12,
        color: "#64748B",
        fontSize: 16,
        pointerEvents: "none",
      },
      rightIconBtn: {
        position: "absolute",
        right: 8,
        width: 34,
        height: 34,
        borderRadius: 10,
        border: "1px solid #E2E8F0",
        background: "#F8FAFC",
        color: "#334155",
        display: "grid",
        placeItems: "center",
        cursor: "pointer",
      },
      input: {
        width: "100%",
        height: 42,
        borderRadius: 10,
        border: "1px solid #D6DEE9",
        background: "#FFFFFF",
        padding: "0 42px 0 40px",
        outline: "none",
        fontSize: 14,
        fontWeight: 750,
        color: "#0F172A",
      },

      qtyInput: {
        width: "100%",
        height: 42,
        borderRadius: 10,
        border: "1px solid #D6DEE9",
        background: "#FFFFFF",
        padding: "0 12px",
        outline: "none",
        fontSize: 14,
        fontWeight: 850,
        color: "#0F172A",
        textAlign: "center",
      },

      dosageInput: {
        width: "100%",
        height: 42,
        borderRadius: 10,
        border: "1px solid #D6DEE9",
        background: "#FFFFFF",
        padding: "0 42px 0 12px",
        outline: "none",
        fontSize: 14,
        fontWeight: 750,
        color: "#0F172A",
      },

      primaryBtn: {
        height: 42,
        borderRadius: 12,
        border: "1px solid #1D4ED8",
        background: "#2563EB",
        color: "#FFFFFF",
        fontWeight: 950,
        fontSize: 14,
        cursor: "pointer",
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 10,
        boxShadow: "0 14px 28px rgba(37, 99, 235, 0.18)",
        padding: "0 16px",
      },
      plus: {
        width: 18,
        height: 18,
        borderRadius: 999,
        background: "rgba(255,255,255,0.2)",
        display: "grid",
        placeItems: "center",
        fontWeight: 950,
        lineHeight: 1,
      },

      divider: {
        marginTop: 14,
        borderTop: "1px dashed #D6DEE9",
      },

      footer: {
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 12,
        paddingTop: 12,
      },
      hint: {
        display: "flex",
        alignItems: "center",
        gap: 10,
        color: "#475569",
        fontSize: 13,
        fontWeight: 750,
      },
      hintIcon: {
        width: 18,
        height: 18,
        borderRadius: 999,
        background: "#E0F2FE",
        border: "1px solid #BAE6FD",
        color: "#0369A1",
        display: "grid",
        placeItems: "center",
        fontWeight: 950,
        fontSize: 12,
      },
      meta: {
        color: "#64748B",
        fontSize: 13,
        fontWeight: 800,
        whiteSpace: "nowrap",
      },

      css: `
        @media (max-width: 980px){
          .rx-grid { grid-template-columns: 1fr 140px 1fr; }
          .rx-btn { grid-column: 1 / -1; justify-self: end; }
        }
        @media (max-width: 640px){
          .rx-grid { grid-template-columns: 1fr; }
          .rx-btn { justify-self: stretch; }
        }
        .rx-input:focus, .rx-qty:focus, .rx-dosage:focus{
          border-color:#2563EB !important;
          box-shadow:0 0 0 4px rgba(37,99,235,0.12);
        }
      `,
    }),
    []
  );

  const submit = (e) => {
    e.preventDefault();
    if (!medicineId) return;
    onAdd({
      medicineId: Number(medicineId),
      quantity: Number(quantity),
      dosageInstructions: dosageInstructions || null,
    });
    setMedicineId("");
    setQuantity(1);
    setDosageInstructions("");
  };

  return (
    <section style={styles.card} aria-label="Thêm thuốc vào đơn">
      <style>{styles.css}</style>

      <header style={styles.header}>
        <div style={styles.headerLeft}>
          <div style={styles.icon} aria-hidden="true">
            🧾
          </div>
          <div style={styles.titleWrap}>
            <h3 style={styles.title}>Thêm thuốc vào đơn</h3>
            <p style={styles.subtitle}>
              Thêm mới cho Đơn thuốc <b>#RX-2023-891</b>
            </p>
          </div>
        </div>

        <div style={styles.status}>
          <span style={styles.dot} aria-hidden="true" />
          Hệ thống trực tuyến
        </div>
      </header>

      <form onSubmit={submit} style={styles.body}>
        <div className="rx-grid" style={styles.grid}>
          {/* Medicine */}
          <div style={styles.field}>
            <div style={styles.labelRow}>
              <span style={styles.label}>Mã / Tên thuốc</span>
              <span style={styles.req} aria-hidden="true">
                *
              </span>
            </div>

            <div style={styles.inputWrap}>
              <span style={styles.leftIcon} aria-hidden="true">
                🔎
              </span>

              <input
                className="rx-input"
                placeholder="Tìm theo tên hoặc mã (vd: MED-001)"
                value={medicineId}
                onChange={(e) => setMedicineId(e.target.value)}
                style={styles.input}
              />

              {/* purely decorative (does not change logic) */}
              <button
                type="button"
                style={styles.rightIconBtn}
                aria-label="Quét mã"
                title="Quét mã"
                onClick={() => {}}
              >
                ⌁
              </button>
            </div>
          </div>

          {/* Qty */}
          <div style={styles.field}>
            <div style={styles.labelRow}>
              <span style={styles.label}>Số lượng</span>
              <span style={styles.req} aria-hidden="true">
                *
              </span>
            </div>
            <input
              className="rx-qty"
              type="number"
              min={1}
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              style={styles.qtyInput}
            />
          </div>

          {/* Dosage */}
          <div style={styles.field}>
            <div style={styles.labelRow}>
              <span style={styles.label}>Hướng dẫn sử dụng</span>
              <span style={styles.opt}>(Tùy chọn)</span>
            </div>

            <div style={styles.inputWrap}>
              <input
                className="rx-dosage"
                placeholder="vd: 2 lần/ngày sau ăn"
                value={dosageInstructions}
                onChange={(e) => setDosageInstructions(e.target.value)}
                style={styles.dosageInput}
              />
              {/* decorative */}
              <button
                type="button"
                style={styles.rightIconBtn}
                aria-label="Sửa liều dùng"
                title="Sửa"
                onClick={() => {}}
              >
                ✎
              </button>
            </div>
          </div>

          {/* Button */}
          <div className="rx-btn">
            <button type="submit" style={styles.primaryBtn}>
              <span style={styles.plus} aria-hidden="true">
                +
              </span>
              Thêm thuốc
            </button>
          </div>
        </div>

        <div style={styles.divider} />

        <div style={styles.footer}>
          <div style={styles.hint}>
            <span style={styles.hintIcon} aria-hidden="true">
              i
            </span>
            Nhập mã thuốc, số lượng, và hướng dẫn dùng (nếu có).
          </div>
          <div style={styles.meta}>Số mục trong danh sách: 0</div>
        </div>
      </form>
    </section>
  );
}
