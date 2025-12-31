import React, { useMemo, useState } from "react";

export default function AddItemBox({ onAdd }) {
  const [medicineId, setMedicineId] = useState("");
  const [qty, setQty] = useState(1);

  const submit = (e) => {
    e.preventDefault();
    if (!medicineId) return;
    onAdd({ medicineId: Number(medicineId), qty: Number(qty) });
    setMedicineId("");
    setQty(1);
  };

  const dec = () => setQty((q) => Math.max(1, Number(q) - 1));
  const inc = () => setQty((q) => Math.max(1, Number(q) + 1));

  const styles = useMemo(
    () => ({
      wrap: {
        border: "1px solid #E6EDF7",
        background: "#FFFFFF",
        borderRadius: 14,
        boxShadow: "0 10px 30px rgba(15, 23, 42, 0.06)",
        overflow: "hidden",
      },
      header: {
        padding: "16px 18px 12px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 12,
      },
      headerLeft: { display: "flex", alignItems: "center", gap: 10 },
      boltWrap: {
        width: 28,
        height: 28,
        borderRadius: 10,
        background: "#EEF5FF",
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        color: "#1D4ED8",
        flex: "0 0 auto",
      },
      title: {
        margin: 0,
        fontSize: 16,
        fontWeight: 950,
        letterSpacing: "-0.01em",
        color: "#0F172A",
      },
      shortcut: {
        fontSize: 12.5,
        fontWeight: 900,
        color: "#64748B",
        background: "#F1F5F9",
        border: "1px solid #E2E8F0",
        borderRadius: 10,
        padding: "6px 10px",
        whiteSpace: "nowrap",
      },
      body: { padding: "0 18px 16px" },

      grid: {
        display: "grid",
        gridTemplateColumns: "1fr 180px 160px",
        gap: 14,
        alignItems: "end",
      },

      field: { display: "grid", gap: 8 },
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
      input: {
        height: 46,
        borderRadius: 12,
        border: "1px solid #CBD5E1",
        outline: "none",
        padding: "0 12px",
        fontSize: 14.5,
        color: "#0F172A",
        background: "#FFFFFF",
      },
      inputFocused: {
        border: "2px solid #2563EB",
        boxShadow: "0 0 0 3px rgba(37, 99, 235, 0.12)",
      },
      inputWithIcon: { paddingLeft: 40 },
      helperRow: {
        display: "flex",
        alignItems: "center",
        gap: 10,
        marginTop: 10,
        color: "#64748B",
        fontWeight: 800,
        fontSize: 13,
      },

      qtyBox: {
        display: "grid",
        gridTemplateColumns: "46px 1fr 46px",
        gap: 8,
        alignItems: "center",
        height: 46,
      },
      qtyBtn: {
        height: 46,
        borderRadius: 12,
        border: "1px solid #E2E8F0",
        background: "#F8FAFC",
        color: "#0F172A",
        fontWeight: 950,
        fontSize: 18,
        cursor: "pointer",
      },
      qtyInput: {
        height: 46,
        borderRadius: 12,
        border: "1px solid #CBD5E1",
        outline: "none",
        textAlign: "center",
        fontSize: 15,
        fontWeight: 900,
        color: "#0F172A",
        background: "#FFFFFF",
      },

      primary: {
        height: 46,
        borderRadius: 12,
        border: "1px solid rgba(15,23,42,0.12)",
        background: "#165DEC",
        color: "#FFFFFF",
        fontWeight: 950,
        cursor: "pointer",
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 10,
        boxShadow: "0 12px 24px rgba(22, 93, 236, 0.18)",
        whiteSpace: "nowrap",
      },

      // simple responsive fallback (keeps layout intact, still usable)
      gridNarrow: { gridTemplateColumns: "1fr", alignItems: "stretch" },
      row: { display: "flex", gap: 14, alignItems: "end", flexWrap: "wrap" },
      rowItem: { flex: "1 1 240px" },
    }),
    []
  );

  // avoid media query; keep usable on small widths
  const isNarrow = typeof window !== "undefined" && window.innerWidth < 860;

  return (
    <section style={styles.wrap} aria-label="Thêm nhanh sản phẩm">
      <div style={styles.header}>
        <div style={styles.headerLeft}>
          <span style={styles.boltWrap} aria-hidden="true">
            <BoltIcon />
          </span>
          <h3 style={styles.title}>Thêm nhanh sản phẩm</h3>
        </div>
        <div style={styles.shortcut}>
          Phím tắt: Nhấn&nbsp;<b>Enter</b>&nbsp;để thêm
        </div>
      </div>

      <div style={styles.body}>
        <form onSubmit={submit}>
          <div style={isNarrow ? styles.row : styles.grid}>
            <div
              style={
                isNarrow ? { ...styles.field, ...styles.rowItem } : styles.field
              }
            >
              <label style={styles.label}>Mã thuốc / Mã vạch</label>
              <div style={styles.controlWrap}>
                <span style={styles.leftIcon} aria-hidden="true">
                  <ScanIcon />
                </span>
                <input
                  value={medicineId}
                  onChange={(e) => setMedicineId(e.target.value)}
                  placeholder="Quét mã vạch hoặc nhập mã thuốc..."
                  style={{
                    ...styles.input,
                    ...styles.inputWithIcon,
                    ...(medicineId ? {} : styles.inputFocused),
                  }}
                />
              </div>
            </div>

            <div
              style={isNarrow ? { ...styles.field, width: 220 } : styles.field}
            >
              <label style={styles.label}>Số lượng</label>
              <div style={styles.qtyBox}>
                <button
                  type="button"
                  style={styles.qtyBtn}
                  onClick={dec}
                  aria-label="Giảm số lượng"
                >
                  −
                </button>

                <input
                  type="number"
                  min={1}
                  value={qty}
                  onChange={(e) => setQty(e.target.value)}
                  style={styles.qtyInput}
                  aria-label="Số lượng"
                />

                <button
                  type="button"
                  style={styles.qtyBtn}
                  onClick={inc}
                  aria-label="Tăng số lượng"
                >
                  +
                </button>
              </div>
            </div>

            <button type="submit" style={styles.primary} aria-label="Thêm sản phẩm">
              <CartIcon />
              Thêm sản phẩm
            </button>
          </div>

          <div style={styles.helperRow}>
            <InfoDotIcon />
            <span>
              Nhập mã thuốc và số lượng. Hệ thống sẽ tự động tìm kiếm thuốc
              trong kho.
            </span>
          </div>
        </form>
      </div>
    </section>
  );
}

/* ===== Icons (UI-only) ===== */
function BoltIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M13 2 3 14h8l-1 8 10-12h-8l1-8Z"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ScanIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M7 3H5a2 2 0 0 0-2 2v2M17 3h2a2 2 0 0 1 2 2v2M7 21H5a2 2 0 0 1-2-2v-2M17 21h2a2 2 0 0 0 2-2v-2"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M8 12h8"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M4 12h1M19 12h1"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function CartIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M6 6h15l-1.5 9h-12L6 6Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M6 6 5.2 3H3"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M9 21a1 1 0 1 0 0-2 1 1 0 0 0 0 2ZM18 21a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z"
        fill="currentColor"
      />
      <path
        d="M12 8v6M9 11h6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function InfoDotIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M12 17v-6"
        stroke="#64748B"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M12 7h.01"
        stroke="#64748B"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
        stroke="#CBD5E1"
        strokeWidth="2.2"
      />
    </svg>
  );
}
