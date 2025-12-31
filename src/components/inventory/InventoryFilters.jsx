import React, { useMemo } from "react";

export default function InventoryFilters({
  medicineId,
  setMedicineId,
  expBefore,
  setExpBefore,
  onlyAvailable,
  setOnlyAvailable,
  onApply,
  showExpBefore = true,
  showOnlyAvailable = true,
}) {
  const styles = useMemo(
    () => ({
      card: {
        width: "100%",
        background: "#FFFFFF",
        border: "1px solid #E6EDF7",
        borderRadius: 14,
        overflow: "hidden",
        boxShadow: "0 12px 26px rgba(15, 23, 42, 0.06)",
      },
      header: {
        padding: "12px 18px",
        borderBottom: "1px solid #EEF2F7",
        display: "flex",
        alignItems: "center",
        gap: 10,
      },
      headerIcon: {
        width: 22,
        height: 22,
        display: "grid",
        placeItems: "center",
        color: "#1D4ED8",
      },
      headerText: {
        margin: 0,
        fontSize: 12,
        fontWeight: 950,
        letterSpacing: "0.08em",
        color: "#64748B",
      },

      body: {
        padding: "16px 18px",
        display: "grid",
        gridTemplateColumns: "240px 240px 1fr auto auto",
        gap: 16,
        alignItems: "center",
      },

      field: { display: "flex", flexDirection: "column", gap: 8 },
      label: { fontSize: 14, fontWeight: 900, color: "#0F172A" },

      inputWrap: {
        display: "flex",
        alignItems: "center",
        gap: 10,
        height: 44,
        borderRadius: 12,
        border: "1px solid #D7E2F2",
        background: "#FFFFFF",
        padding: "0 12px",
      },
      prefix: { color: "#94A3B8", fontWeight: 950, fontSize: 16 },
      input: {
        width: "100%",
        border: "none",
        outline: "none",
        fontSize: 14,
        fontWeight: 850,
        color: "#0F172A",
        background: "transparent",
      },

      dateRow: {
        display: "flex",
        alignItems: "center",
        gap: 10,
        justifyContent: "space-between",
      },
      dateToggle: {
        display: "inline-flex",
        alignItems: "center",
        gap: 8,
        color: "#94A3B8",
        fontWeight: 900,
        fontSize: 13,
        userSelect: "none",
      },
      switch: {
        width: 34,
        height: 20,
        borderRadius: 999,
        background: "#E2E8F0",
        position: "relative",
        boxShadow: "inset 0 0 0 1px rgba(15, 23, 42, 0.06)",
      },
      knob: (on) => ({
        width: 16,
        height: 16,
        borderRadius: 999,
        background: "#FFFFFF",
        position: "absolute",
        top: 2,
        left: on ? 16 : 2,
        boxShadow: "0 4px 12px rgba(15, 23, 42, 0.15)",
        transition: "left 120ms ease",
      }),
      dateInput: {
        height: 44,
        borderRadius: 12,
        border: "1px solid #D7E2F2",
        background: "#FFFFFF",
        padding: "0 12px",
        outline: "none",
        fontSize: 14,
        fontWeight: 850,
        color: "#0F172A",
      },

      checkboxWrap: {
        display: "flex",
        alignItems: "center",
        gap: 10,
        justifyContent: "flex-start",
      },
      checkbox: {
        width: 18,
        height: 18,
        borderRadius: 6,
        accentColor: "#165DEC",
      },
      checkboxLabel: { fontSize: 14, fontWeight: 900, color: "#0F172A" },

      resetBtn: {
        border: "none",
        background: "transparent",
        color: "#64748B",
        fontWeight: 900,
        cursor: "pointer",
        padding: "10px 8px",
        borderRadius: 10,
      },
      applyBtn: {
        height: 44,
        padding: "0 18px",
        borderRadius: 12,
        border: "1px solid rgba(22, 93, 236, 0.20)",
        background: "#165DEC",
        color: "#FFFFFF",
        fontWeight: 950,
        cursor: "pointer",
        boxShadow: "0 14px 30px rgba(22, 93, 236, 0.18)",
        whiteSpace: "nowrap",
      },

      responsive: `
        @media (max-width: 980px){
          .__invFilterBody{
            grid-template-columns: 1fr;
            align-items: stretch;
          }
          .__invActions{
            display:flex;
            gap:12px;
            justify-content:flex-end;
          }
        }
      `,
    }),
    []
  );

  const doReset = () => {
    // UI-only convenience; does not touch APIs
    setMedicineId("");
    setExpBefore("");
    setOnlyAvailable(false);
  };

  return (
    <section style={styles.card} aria-label="Lọc tồn kho">
      <style>{styles.responsive}</style>

      <div style={styles.header}>
        <span style={styles.headerIcon} aria-hidden="true">
          {/* sliders icon */}
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <path
              d="M4 7h10M18 7h2M8 7v10M4 17h6M12 17h8"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
          </svg>
        </span>
        <p style={styles.headerText}>LỌC TỒN KHO</p>
      </div>

      <div style={styles.body} className="__invFilterBody">
        <div style={styles.field}>
          <div style={styles.label}>Mã thuốc</div>
          <div style={styles.inputWrap}>
            <span style={styles.prefix} aria-hidden="true">
              #
            </span>
            <input
              placeholder="VD: 40291"
              value={medicineId}
              onChange={(e) => setMedicineId(e.target.value)}
              style={styles.input}
            />
          </div>
        </div>

        {showExpBefore ? (
          <div style={styles.field}>
            <div style={styles.dateRow}>
              <div style={styles.label}>Hết hạn trước</div>

              {/* UI-only toggle (visual like reference). Keeps existing behavior (no extra state). */}
              <div style={styles.dateToggle} aria-hidden="true">
                Bật
                <span style={styles.switch}>
                  <span style={styles.knob(!!expBefore)} />
                </span>
              </div>
            </div>

            <input
              type="date"
              value={expBefore}
              onChange={(e) => setExpBefore(e.target.value)}
              style={styles.dateInput}
              placeholder="mm/dd/yyyy"
            />
          </div>
        ) : (
          <div />
        )}

        {showOnlyAvailable ? (
          <div style={styles.field}>
            <div style={{ height: 22 }} />
            <div style={styles.checkboxWrap}>
              <input
                type="checkbox"
                checked={onlyAvailable}
                onChange={(e) => setOnlyAvailable(e.target.checked)}
                style={styles.checkbox}
                id="onlyAvailable"
              />
              <label htmlFor="onlyAvailable" style={styles.checkboxLabel}>
                Chỉ hiển thị tồn kho còn hàng
              </label>
            </div>
          </div>
        ) : (
          <div />
        )}

        <div className="__invActions" style={{ display: "contents" }}>
          <button type="button" style={styles.resetBtn} onClick={doReset}>
            Đặt lại
          </button>

          <button type="button" onClick={onApply} style={styles.applyBtn}>
            Áp dụng bộ lọc
          </button>
        </div>
      </div>
    </section>
  );
}
