import React, { useMemo } from "react";
import { purchaseApi } from "../../api/purchaseApi";

export default function ReceiveBox({ purchase, items, onRun }) {
  const canReceive = purchase.status === "DRAFT";

  const receive = async () => {
    if (items.length === 0) {
      return onRun(() => Promise.reject({ message: "No items to receive" }));
    }
    await onRun(
      () => purchaseApi.receive(purchase.id),
      "Nhập hàng thành công (đã nhập kho)"
    );
  };

  const styles = useMemo(
    () => ({
      wrap: {
        maxWidth: 560,
        margin: "0 auto",
        borderRadius: 14,
        border: "1px solid #E6EDF7",
        background: "#FFFFFF",
        overflow: "hidden",
        boxShadow: "0 18px 40px rgba(15, 23, 42, 0.08)",
        fontFamily:
          "system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif",
      },

      head: {
        padding: "18px 18px 12px",
        display: "flex",
        alignItems: "flex-start",
        justifyContent: "space-between",
        gap: 12,
      },
      titleRow: { display: "flex", alignItems: "center", gap: 12 },
      icon: {
        width: 44,
        height: 44,
        borderRadius: 12,
        background: "#EEF5FF",
        border: "1px solid #DCE9FF",
        color: "#165DEC",
        display: "grid",
        placeItems: "center",
        flex: "0 0 auto",
      },
      titleWrap: { display: "grid", gap: 4 },
      title: { margin: 0, fontSize: 20, fontWeight: 950, color: "#0F172A" },

      codePill: {
        height: 28,
        padding: "0 10px",
        borderRadius: 999,
        border: "1px solid #E6EDF7",
        background: "#F8FAFF",
        color: "#334155",
        fontWeight: 900,
        whiteSpace: "nowrap",
      },

      stepper: {
        padding: "0 18px 14px",
        display: "flex",
        alignItems: "center",
        gap: 10,
        color: "#64748B",
        fontWeight: 900,
      },
      step: { display: "inline-flex", alignItems: "center", gap: 8 },
      stepDot: {
        width: 14,
        height: 14,
        borderRadius: 999,
        border: "2px solid #CBD5E1",
        background: "#FFFFFF",
        display: "inline-block",
      },
      stepDotActive: {
        borderColor: "#165DEC",
        boxShadow: "0 0 0 4px rgba(22, 93, 236, 0.12)",
      },
      stepDotDone: {
        borderColor: "#94A3B8",
        background: "#94A3B8",
      },
      sep: { opacity: 0.5 },

      body: { padding: "0 18px 18px" },
      desc: {
        margin: "6px 0 14px",
        color: "#475569",
        lineHeight: 1.6,
        fontWeight: 850,
      },

      info: {
        borderRadius: 12,
        border: "1px solid #CFE3FF",
        background: "#F2F7FF",
        padding: 14,
        display: "flex",
        gap: 12,
        alignItems: "flex-start",
        position: "relative",
      },
      infoLeftBar: {
        position: "absolute",
        left: 0,
        top: 0,
        bottom: 0,
        width: 4,
        background: "#165DEC",
      },
      infoIcon: {
        width: 32,
        height: 32,
        borderRadius: 999,
        background: "#165DEC",
        color: "#FFFFFF",
        display: "grid",
        placeItems: "center",
        flex: "0 0 auto",
        marginLeft: 6,
      },
      infoTitle: { margin: 0, fontWeight: 950, color: "#0F172A" },
      infoText: {
        margin: "4px 0 0",
        color: "#475569",
        fontWeight: 850,
        lineHeight: 1.5,
      },

      btnWrap: { marginTop: 16 },
      primaryBtn: {
        width: "100%",
        height: 46,
        borderRadius: 12,
        border: "1px solid rgba(22, 93, 236, 0.25)",
        background: "#165DEC",
        color: "#FFFFFF",
        fontWeight: 950,
        cursor: "pointer",
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 10,
        boxShadow: "0 14px 28px rgba(22, 93, 236, 0.18)",
      },
      disabled: { opacity: 0.6, cursor: "not-allowed" },

      helper: {
        marginTop: 10,
        color: "#94A3B8",
        fontWeight: 850,
        fontSize: 13,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 8,
      },
      helperDot: {
        width: 10,
        height: 10,
        borderRadius: 999,
        background: "#CBD5E1",
      },
    }),
    []
  );

  // simple status mapping to match the stepper vibe in the mock
  const status = String(purchase?.status || "").toUpperCase();
  const stepDraft = status === "DRAFT";
  const stepReceive = status === "RECEIVE"; // in mock, a middle step exists
  const stepReceived = status === "RECEIVED";

  const dotStyle = (which) => {
    const base = { ...styles.stepDot };
    if (which === "DRAFT") {
      if (stepDraft) return { ...base, ...styles.stepDotActive };
      if (stepReceive || stepReceived)
        return { ...base, ...styles.stepDotDone };
      return base;
    }
    if (which === "RECEIVE") {
      if (stepReceive) return { ...base, ...styles.stepDotActive };
      if (stepReceived) return { ...base, ...styles.stepDotDone };
      return base;
    }
    if (which === "RECEIVED") {
      if (stepReceived) return { ...base, ...styles.stepDotActive };
      return base;
    }
    return base;
  };

  const purchaseCode = purchase?.code || purchase?.id || "";

  return (
    <section style={styles.wrap} aria-label="Nhập hàng">
      <header style={styles.head}>
        <div style={styles.titleRow}>
          <div style={styles.icon} aria-hidden="true">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none">
              <path
                d="M6 7h12a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2Z"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinejoin="round"
              />
              <path
                d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinejoin="round"
              />
              <path
                d="M9 12h6"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
            </svg>
          </div>

          <div style={styles.titleWrap}>
            <h3 style={styles.title}>Nhập hàng</h3>
          </div>
        </div>

        <div style={styles.codePill}>{purchaseCode || "—"}</div>
      </header>

      <div style={styles.stepper} aria-label="Các bước trạng thái">
        <span style={styles.step}>
          <span style={dotStyle("DRAFT")} />
          Nháp
        </span>
        <span style={styles.sep}>/</span>
        <span style={styles.step}>
          <span style={dotStyle("RECEIVE")} />
          Nhập hàng
        </span>
        <span style={styles.sep}>/</span>
        <span style={styles.step}>
          <span style={dotStyle("RECEIVED")} />
          Hoàn thành
        </span>
      </div>

      <div style={styles.body}>
        <p style={styles.desc}>
          Hoàn tất phiếu nhập này để cập nhật tồn kho trong hệ thống chính.
          Vui lòng kiểm tra kỹ số lượng trước khi tiếp tục.
        </p>

        <div style={styles.info} role="note" aria-label="Cảnh báo hành động">
          <div style={styles.infoLeftBar} aria-hidden="true" />
          <div style={styles.infoIcon} aria-hidden="true">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none">
              <path
                d="M12 9v6"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
              <path
                d="M12 6h.01"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <path
                d="M12 22a10 10 0 1 0-0.001-20.001A10 10 0 0 0 12 22Z"
                stroke="currentColor"
                strokeWidth="2.2"
                opacity="0.25"
              />
            </svg>
          </div>

          <div>
            <p style={styles.infoTitle}>Thao tác không thể hoàn tác</p>
            <p style={styles.infoText}>
              Nhập kho sẽ khóa đơn này không cho chỉnh sửa thêm và cập nhật sổ cái ngay lập tức.
            </p>
          </div>
        </div>

        <div style={styles.btnWrap}>
          <button
            type="button"
            onClick={receive}
            disabled={!canReceive}
            style={{
              ...styles.primaryBtn,
              ...(canReceive ? null : styles.disabled),
            }}
          >
            <span
              aria-hidden="true"
              style={{ display: "inline-flex", alignItems: "center" }}
            >
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none">
                <path
                  d="M6 7h12a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2Z"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinejoin="round"
                />
                <path
                  d="M12 10v6"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
                <path
                  d="M9 13h6"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
              </svg>
            </span>
            Nhập hàng
          </button>

          {!canReceive && (
            <div style={styles.helper}>
              <span style={styles.helperDot} aria-hidden="true" />
              Chỉ khả dụng khi trạng thái là Nháp
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
