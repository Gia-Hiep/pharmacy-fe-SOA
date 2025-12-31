import React, { useMemo } from "react";

export default function MedicineSearchBar({
  q,
  setQ,
  onSearch,
  placeholder = "Tìm theo tên thuốc, mã thuốc, hoặc hoạt chất...",
}) {
  const styles = useMemo(
    () => ({
      wrap: {
        background: "#FFFFFF",
        border: "1px solid #E6EDF7",
        borderRadius: 14,
        padding: 16,
        boxShadow: "0 14px 30px rgba(15, 23, 42, 0.06)",
      },

      row: {
        display: "flex",
        gap: 14,
        alignItems: "center",
      },

      inputShell: {
        flex: 1,
        display: "flex",
        alignItems: "center",
        gap: 12,
        padding: "0 14px",
        height: 52,
        borderRadius: 12,
        border: "2px solid #165DEC",
        background: "#FFFFFF",
      },

      icon: {
        width: 18,
        height: 18,
        color: "#165DEC",
        flex: "0 0 auto",
        display: "grid",
        placeItems: "center",
      },

      input: {
        border: "none",
        outline: "none",
        background: "transparent",
        width: "100%",
        fontSize: 16,
        fontWeight: 750,
        color: "#0F172A",
        fontFamily:
          "system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif",
      },

      hintPill: {
        flex: "0 0 auto",
        height: 28,
        padding: "0 10px",
        borderRadius: 8,
        border: "1px solid #E6EDF7",
        background: "#F8FAFC",
        color: "#475569",
        fontSize: 12,
        fontWeight: 850,
        display: "inline-flex",
        alignItems: "center",
        gap: 6,
        userSelect: "none",
      },

      btn: {
        flex: "0 0 auto",
        height: 52,
        padding: "0 18px",
        borderRadius: 12,
        border: "1px solid rgba(22, 93, 236, 0.20)",
        background: "#165DEC",
        color: "#FFFFFF",
        fontSize: 16,
        fontWeight: 950,
        cursor: "pointer",
        boxShadow: "0 14px 30px rgba(22, 93, 236, 0.18)",
        whiteSpace: "nowrap",
      },

      // keep layout usable on small screens
      responsive: `
        @media (max-width: 720px) {
          .__msb_row { flex-direction: column; align-items: stretch !important; }
          .__msb_btn { width: 100%; }
        }
      `,
    }),
    []
  );

  return (
    <section style={styles.wrap} aria-label="Tìm kiếm tồn kho thuốc">
      <style>{styles.responsive}</style>

      <div style={styles.row} className="__msb_row">
        <div style={styles.inputShell}>
          <span style={styles.icon} aria-hidden="true">
            {/* search icon */}
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path
                d="M10.5 18a7.5 7.5 0 1 1 0-15 7.5 7.5 0 0 1 0 15Z"
                stroke="currentColor"
                strokeWidth="2"
              />
              <path
                d="M21 21l-4.35-4.35"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </span>

          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder={placeholder}
            style={styles.input}
            onKeyDown={(e) => {
              if (e.key === "Enter") onSearch?.();
            }}
            aria-label="Tìm thuốc"
          />

          <span
            style={styles.hintPill}
            aria-hidden="true"
            title="Nhấn Enter"
          >
            Nhấn ↵
          </span>
        </div>

        <button
          type="button"
          onClick={onSearch}
          style={styles.btn}
          className="__msb_btn"
        >
          Tìm tồn kho
        </button>
      </div>
    </section>
  );
}
