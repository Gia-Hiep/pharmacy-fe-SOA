import React, { useMemo, useState } from "react";

export default function LotActionForm({ title, onSubmit }) {
  const [lotId, setLotId] = useState("");
  const [qty, setQty] = useState("");
  const [note, setNote] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    await onSubmit({
      lotId: lotId ? Number(lotId) : null,
      qty: qty === "" ? null : Number(qty),
      note: note || null,
    });
  };

  const styles = useMemo(
    () => ({
      card: {
        background: "#FFFFFF",
        border: "1px solid #E6EDF7",
        borderRadius: 14,
        boxShadow: "0 14px 28px rgba(15, 23, 42, 0.06)",
        overflow: "hidden",
      },
      header: {
        padding: "16px 18px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 12,
      },
      title: {
        margin: 0,
        fontSize: 18,
        fontWeight: 950,
        color: "#0F172A",
      },
      pill: {
        border: "1px solid #E2E8F0",
        background: "#F8FAFF",
        color: "#1D4ED8",
        fontWeight: 900,
        padding: "6px 12px",
        borderRadius: 999,
        fontSize: 13,
      },
      divider: { height: 1, background: "#EEF2F7" },

      body: { padding: "14px 18px 18px" },

      field: {
        display: "flex",
        flexDirection: "column",
        gap: 8,
        marginTop: 14,
      },
      labelRow: { display: "flex", alignItems: "baseline", gap: 8 },
      label: { fontSize: 14, fontWeight: 900, color: "#0F172A" },
      hint: { fontSize: 14, fontWeight: 850, color: "#94A3B8" },

      inputWrap: {
        height: 44,
        borderRadius: 12,
        border: "1px solid #D7E2F2",
        background: "#FFFFFF",
        display: "flex",
        alignItems: "center",
        padding: "0 12px",
        gap: 10,
      },
      icon: { width: 18, height: 18, color: "#94A3B8", flex: "0 0 auto" },
      input: {
        width: "100%",
        border: "none",
        outline: "none",
        background: "transparent",
        fontSize: 14,
        fontWeight: 850,
        color: "#0F172A",
      },
      select: {
        width: "100%",
        border: "none",
        outline: "none",
        background: "transparent",
        fontSize: 14,
        fontWeight: 850,
        color: qty === "" ? "#94A3B8" : "#0F172A",
      },

      qtyWrap: {
        height: 44,
        borderRadius: 12,
        border: "1px solid #D7E2F2",
        background: "#FFFFFF",
        display: "grid",
        gridTemplateColumns: "1fr auto",
        alignItems: "center",
        overflow: "hidden",
      },
      qtyLeft: {
        display: "flex",
        alignItems: "center",
        gap: 10,
        padding: "0 12px",
      },
      qtyPrefix: { color: "#94A3B8", fontWeight: 950, fontSize: 16 },
      qtyInput: {
        width: "100%",
        border: "none",
        outline: "none",
        background: "transparent",
        fontSize: 14,
        fontWeight: 900,
        color: "#0F172A",
      },
      qtyBtns: {
        display: "flex",
        height: "100%",
        borderLeft: "1px solid #EEF2F7",
      },
      qtyBtn: {
        width: 44,
        height: "100%",
        border: "none",
        background: "#F8FAFC",
        cursor: "pointer",
        fontSize: 18,
        fontWeight: 950,
        color: "#334155",
      },

      helper: {
        marginTop: 8,
        fontSize: 13,
        fontWeight: 850,
        color: "#64748B",
      },

      textarea: {
        width: "100%",
        minHeight: 110,
        resize: "vertical",
        borderRadius: 12,
        border: "1px solid #D7E2F2",
        outline: "none",
        padding: 12,
        fontSize: 14,
        fontWeight: 850,
        color: "#0F172A",
      },

      footer: {
        padding: "16px 18px",
        borderTop: "1px solid #EEF2F7",
        display: "flex",
        justifyContent: "flex-end",
        gap: 12,
        background: "#FFFFFF",
      },
      btn: {
        height: 40,
        padding: "0 16px",
        borderRadius: 12,
        fontWeight: 950,
        cursor: "pointer",
        border: "1px solid #D7E2F2",
        background: "#FFFFFF",
        color: "#0F172A",
      },
      primary: {
        height: 40,
        padding: "0 18px",
        borderRadius: 12,
        fontWeight: 950,
        cursor: "pointer",
        border: "1px solid rgba(22, 93, 236, 0.25)",
        background: "#165DEC",
        color: "#FFFFFF",
        boxShadow: "0 14px 28px rgba(22, 93, 236, 0.18)",
        display: "inline-flex",
        alignItems: "center",
        gap: 10,
      },
      checkIcon: { width: 18, height: 18, color: "currentColor" },
    }),
    [qty]
  );

  const stepQty = (delta) => {
    const current = qty === "" ? 0 : Number(qty);
    const next = (Number.isNaN(current) ? 0 : current) + delta;
    setQty(String(next));
  };

  return (
    <section style={styles.card} aria-label={title || "Biểu mẫu thao tác lô hàng"}>
      <div style={styles.header}>
        <h3 style={styles.title}>{title}</h3>
        <span style={styles.pill}>Bản ghi mới</span>
      </div>
      <div style={styles.divider} />

      <form onSubmit={submit} style={styles.body}>
        <div style={styles.field}>
          <div style={styles.labelRow}>
            <div style={styles.label}>Mã lô hàng</div>
          </div>

          <div style={styles.inputWrap}>
            <span style={styles.icon} aria-hidden="true">
              {/* qr-like icon */}
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none">
                <path
                  d="M4 4h6v6H4V4Zm10 0h6v6h-6V4ZM4 14h6v6H4v-6Zm10 10v-4h4v4h-4Zm4-6h2v-2h-2v2Zm-6 2h2v-2h-2v2Zm0-6h4v4h-4v-4Z"
                  fill="currentColor"
                  opacity="0.9"
                />
              </svg>
            </span>
            <input
              placeholder="Nhập mã lô"
              value={lotId}
              onChange={(e) => setLotId(e.target.value)}
              style={styles.input}
              inputMode="numeric"
            />
          </div>
        </div>

        {/* NOTE: Component didn't originally have action type state/props.
           We render UI-only select for matching the screenshot, but it is NOT submitted. */}
        <div style={styles.field}>
          <div style={styles.labelRow}>
            <div style={styles.label}>Loại thao tác</div>
          </div>

          <div style={styles.inputWrap}>
            <span style={styles.icon} aria-hidden="true">
              {/* triangle/drop icon */}
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none">
                <path
                  d="M12 3l7 12H5l7-12Z"
                  fill="currentColor"
                  opacity="0.35"
                />
                <path
                  d="M7 19a5 5 0 0 0 10 0c0-2.4-2.2-4.9-5-8-2.8 3.1-5 5.6-5 8Z"
                  fill="currentColor"
                  opacity="0.75"
                />
              </svg>
            </span>
            <select style={styles.select} defaultValue="">
              <option value="" disabled>
                Chọn thao tác...
              </option>
              <option value="ADJUST">Điều chỉnh</option>
              <option value="WASTE">Hủy hàng</option>
              <option value="RECEIVE">Nhập hàng</option>
            </select>
            <span
              style={{ ...styles.icon, marginLeft: "auto" }}
              aria-hidden="true"
            >
              {/* chevron */}
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none">
                <path
                  d="M7 10l5 5 5-5"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          </div>
        </div>

        <div style={styles.field}>
          <div style={styles.labelRow}>
            <div style={styles.label}>Số lượng</div>
            <div style={styles.hint}>(Đơn vị)</div>
          </div>

          <div style={styles.qtyWrap}>
            <div style={styles.qtyLeft}>
              <span style={styles.qtyPrefix} aria-hidden="true">
                #
              </span>
              <input
                placeholder="0"
                type="number"
                value={qty}
                onChange={(e) => setQty(e.target.value)}
                style={styles.qtyInput}
              />
            </div>

            <div style={styles.qtyBtns} aria-hidden="false">
              <button
                type="button"
                onClick={() => stepQty(-1)}
                style={styles.qtyBtn}
                aria-label="Giảm số lượng"
              >
                −
              </button>
              <button
                type="button"
                onClick={() => stepQty(1)}
                style={styles.qtyBtn}
                aria-label="Tăng số lượng"
              >
                +
              </button>
            </div>
          </div>

          <div style={styles.helper}>
            Số dương để thêm, số âm để giảm.
          </div>
        </div>

        <div style={styles.field}>
          <div style={styles.labelRow}>
            <div style={styles.label}>Ghi chú</div>
            <div style={styles.hint}>(Tùy chọn)</div>
          </div>

          <textarea
            placeholder="Lý do điều chỉnh, thông tin lô hàng, v.v..."
            value={note}
            onChange={(e) => setNote(e.target.value)}
            style={styles.textarea}
          />
        </div>

        <div style={styles.footer}>
          {/* UI-only cancel button (doesn't exist in original behavior). It just clears fields. */}
          <button
            type="button"
            onClick={() => {
              setLotId("");
              setQty("");
              setNote("");
            }}
            style={styles.btn}
          >
            Hủy
          </button>

          <button type="submit" style={styles.primary}>
            <span style={styles.checkIcon} aria-hidden="true">
              {/* check icon */}
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none">
                <path
                  d="M20 6L9 17l-5-5"
                  stroke="currentColor"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
            Xác nhận
          </button>
        </div>
      </form>
    </section>
  );
}
