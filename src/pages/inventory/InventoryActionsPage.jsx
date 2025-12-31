import React, { useMemo, useState } from "react";
import { inventoryApi } from "../../api/inventoryApi";
import LotActionForm from "../../components/inventory/LotActionForm";

export default function InventoryActionsPage() {
  const [err, setErr] = useState("");
  const [msg, setMsg] = useState("");

  const run = async (fn) => {
    setErr("");
    setMsg("");
    try {
      await fn();
      setMsg("Thực hiện thành công");
    } catch (e) {
      setErr(e?.response?.data?.message || e?.message || "Thao tác thất bại");
    }
  };

  const styles = useMemo(
    () => ({
      page: {
        maxWidth: 1180,
        margin: "28px auto",
        padding: "0 18px 28px",
        fontFamily:
          "system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif",
        color: "#0F172A",
      },

      top: {
        display: "flex",
        alignItems: "flex-start",
        justifyContent: "space-between",
        gap: 16,
        marginBottom: 10,
      },
      titleWrap: { display: "grid", gap: 6 },
      h1: {
        margin: 0,
        fontSize: 36,
        lineHeight: 1.12,
        letterSpacing: "-0.02em",
        fontWeight: 950,
      },
      sub: {
        margin: 0,
        color: "#64748B",
        fontWeight: 850,
      },
      breadcrumb: {
        display: "flex",
        alignItems: "center",
        gap: 10,
        color: "#64748B",
        fontWeight: 850,
        fontSize: 14,
        marginBottom: 10,
      },
      crumbSep: { opacity: 0.6 },

      ghostBtn: {
        height: 38,
        padding: "0 14px",
        borderRadius: 12,
        border: "1px solid #E6EDF7",
        background: "#FFFFFF",
        color: "#0F172A",
        fontWeight: 900,
        cursor: "pointer",
        display: "inline-flex",
        alignItems: "center",
        gap: 10,
        boxShadow: "0 10px 24px rgba(15, 23, 42, 0.06)",
        whiteSpace: "nowrap",
      },

      alertInfo: {
        marginTop: 10,
        marginBottom: 18,
        background: "#EEF5FF",
        border: "1px solid #C7DCFF",
        borderRadius: 12,
        padding: "14px 16px",
        display: "flex",
        alignItems: "flex-start",
        justifyContent: "space-between",
        gap: 14,
      },
      alertLeft: { display: "flex", gap: 12, alignItems: "flex-start" },
      infoIcon: {
        width: 34,
        height: 34,
        borderRadius: 999,
        display: "grid",
        placeItems: "center",
        background: "#DCE9FF",
        color: "#165DEC",
        border: "1px solid rgba(22,93,236,0.18)",
        flex: "0 0 auto",
      },
      alertTitle: { fontWeight: 950, margin: 0 },
      alertText: { margin: "4px 0 0", color: "#334155", fontWeight: 850 },

      errBox: {
        margin: "10px 0 12px",
        padding: "10px 12px",
        borderRadius: 12,
        border: "1px solid #FEE2E2",
        background: "#FFF1F2",
        color: "#B91C1C",
        fontWeight: 850,
      },
      okBox: {
        margin: "10px 0 12px",
        padding: "10px 12px",
        borderRadius: 12,
        border: "1px solid #BBF7D0",
        background: "#ECFDF5",
        color: "#047857",
        fontWeight: 850,
      },

      grid: {
        display: "grid",
        gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
        gap: 18,
        alignItems: "start",
      },

      card: {
        background: "#FFFFFF",
        border: "1px solid #E6EDF7",
        borderRadius: 14,
        boxShadow: "0 18px 40px rgba(15, 23, 42, 0.06)",
        overflow: "hidden",
      },
      cardHead: {
        padding: "18px 18px 14px",
        borderBottom: "1px solid #EEF2F7",
        display: "flex",
        alignItems: "center",
        gap: 12,
      },
      badgeIcon: (tone) => {
        const map = {
          blue: { bg: "#E7F0FF", fg: "#165DEC" },
          orange: { bg: "#FFF3E6", fg: "#D97706" },
          red: { bg: "#FFECEC", fg: "#DC2626" },
        };
        const c = map[tone] || map.blue;
        return {
          width: 40,
          height: 40,
          borderRadius: 12,
          display: "grid",
          placeItems: "center",
          background: c.bg,
          color: c.fg,
          border: "1px solid rgba(15,23,42,0.06)",
          flex: "0 0 auto",
        };
      },
      cardTitle: { margin: 0, fontSize: 20, fontWeight: 950 },
      cardBody: { padding: 18 },

      // Shared form controls look
      label: {
        display: "block",
        fontSize: 13,
        fontWeight: 900,
        color: "#0F172A",
        marginBottom: 8,
      },
      control: {
        width: "100%",
        height: 42,
        borderRadius: 12,
        border: "1px solid #E6EDF7",
        background: "#FFFFFF",
        padding: "0 12px",
        outline: "none",
        fontWeight: 850,
        color: "#0F172A",
        boxShadow: "0 10px 24px rgba(15, 23, 42, 0.06)",
      },
      row2: {
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: 12,
      },
      textarea: {
        width: "100%",
        minHeight: 92,
        borderRadius: 12,
        border: "1px solid #E6EDF7",
        background: "#FFFFFF",
        padding: "10px 12px",
        outline: "none",
        fontWeight: 850,
        color: "#0F172A",
        resize: "vertical",
        boxShadow: "0 10px 24px rgba(15, 23, 42, 0.06)",
      },

      primaryBtn: {
        marginTop: 14,
        width: "100%",
        height: 44,
        borderRadius: 12,
        border: "1px solid rgba(22, 93, 236, 0.25)",
        background: "#165DEC",
        color: "#fff",
        fontWeight: 950,
        cursor: "pointer",
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 10,
        boxShadow: "0 14px 28px rgba(22, 93, 236, 0.18)",
      },
      warningBtn: {
        marginTop: 14,
        width: "100%",
        height: 44,
        borderRadius: 12,
        border: "1px solid rgba(245, 158, 11, 0.35)",
        background: "#FFF7ED",
        color: "#B45309",
        fontWeight: 950,
        cursor: "pointer",
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 10,
      },
      dangerBtn: {
        marginTop: 14,
        width: "100%",
        height: 44,
        borderRadius: 12,
        border: "1px solid rgba(220, 38, 38, 0.25)",
        background: "#DC2626",
        color: "#fff",
        fontWeight: 950,
        cursor: "pointer",
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 10,
        boxShadow: "0 14px 28px rgba(220, 38, 38, 0.18)",
      },
    }),
    []
  );

  return (
    <div style={styles.page}>
      {/* Breadcrumb */}
      <div style={styles.breadcrumb} aria-label="Breadcrumb">
        <span>Tổng quan</span>
        <span style={styles.crumbSep}>›</span>
        <span>Kho hàng</span>
        <span style={styles.crumbSep}>›</span>
        <span style={{ color: "#0F172A", fontWeight: 950 }}>Tác vụ quản trị</span>
      </div>

      {/* Header */}
      <div style={styles.top}>
        <div style={styles.titleWrap}>
          <h1 style={styles.h1}>Tác vụ quản trị kho hàng</h1>
          <p style={styles.sub}>
            Quản lý mức tồn kho, báo cáo hư hỏng và xử lý thuốc hết hạn.
          </p>
        </div>

        <button type="button" style={styles.ghostBtn}>
          Xem nhật ký
        </button>
      </div>

      {/* Message boxes */}
      {err && <div style={styles.errBox}>{err}</div>}
      {msg && <div style={styles.okBox}>{msg}</div>}

      {/* Info banner */}
      <div style={styles.alertInfo} role="note" aria-label="Audit Logging Active">
        <div style={styles.alertLeft}>
          <div style={styles.infoIcon} aria-hidden="true">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none">
              <path
                d="M12 22a10 10 0 1 0-10-10 10 10 0 0 0 10 10Z"
                fill="currentColor"
                opacity="0.18"
              />
              <path
                d="M12 10.2v6.1"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
              <path
                d="M12 7.2h.01"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </svg>
          </div>

          <div>
            <p style={styles.alertTitle}>Nhật ký kiểm toán đang hoạt động</p>
            <p style={styles.alertText}>
              Hành động nhạy cảm: Tất cả các điều chỉnh hàng tồn kho được ghi lại nghiêm ngặt 
              với ID người dùng của bạn và dấu thời gian để kiểm toán tuân thủ.
              <br />
              Vui lòng kiểm tra kỹ ID lô trước khi gửi.
            </p>
          </div>
        </div>

        <button
          type="button"
          aria-label="Dismiss"
          style={{
            border: "none",
            background: "transparent",
            cursor: "pointer",
            color: "#334155",
            padding: 6,
            borderRadius: 10,
          }}
        >
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none">
            <path
              d="M18 6 6 18M6 6l12 12"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
          </svg>
        </button>
      </div>

      {/* Action cards */}
      <div style={styles.grid}>
        <ActionCard
          tone="blue"
          title="Điều chỉnh tồn kho"
          icon={
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none">
              <path
                d="M4 20h4l10.5-10.5a2 2 0 0 0 0-2.8l-1.2-1.2a2 2 0 0 0-2.8 0L4 16v4Z"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinejoin="round"
              />
              <path
                d="M13 6l5 5"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
            </svg>
          }
          styles={styles}
        >
          <AdjustBox onRun={run} styles={styles} />
        </ActionCard>

        <ActionCard
          tone="orange"
          title="Đánh dấu hư hỏng"
          icon={
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none">
              <path
                d="M5 6h14v12H5z"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinejoin="round"
              />
              <path
                d="M8 10h3l1-2 2 6 1-2h3"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          }
          styles={styles}
        >
          {/* Keep existing API + logic intact: wrap LotActionForm in same run() */}
          <div style={{ display: "grid", gap: 12 }}>
            <LotActionForm
              title="Chi tiết lô hàng"
              onSubmit={(payload) => run(() => inventoryApi.markDamaged(payload))}
            />
            <div style={{ marginTop: -6 }}>
              <button type="button" style={styles.warningBtn}>
                <span aria-hidden="true" style={{ display: "inline-flex" }}>
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="none">
                    <path
                      d="M12 3 2 21h20L12 3Z"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M12 9v4"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                    />
                    <path
                      d="M12 17h.01"
                      stroke="currentColor"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
                Xóa hàng hư hỏng
              </button>
            </div>
          </div>
        </ActionCard>

        <ActionCard
          tone="red"
          title="Đánh dấu hết hạn"
          icon={
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none">
              <path
                d="M7 4h10v3H7z"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinejoin="round"
              />
              <path
                d="M6 7h12v13H6z"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinejoin="round"
              />
              <path
                d="M9 11h6M9 15h6"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
              <path
                d="M9 19 15 13"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
            </svg>
          }
          styles={styles}
        >
          <div style={{ display: "grid", gap: 12 }}>
            <LotActionForm
              title="Chi tiết lô hàng"
              onSubmit={(payload) => run(() => inventoryApi.markExpired(payload))}
            />
            <div style={{ marginTop: -6 }}>
              <button type="button" style={styles.dangerBtn}>
                <span aria-hidden="true" style={{ display: "inline-flex" }}>
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="none">
                    <path
                      d="M9 3h6l1 2h4v3H4V5h4l1-2Z"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M6 8h12v13H6z"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M10 12v6M14 12v6"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
                Xử lý hết hạn
              </button>
            </div>
          </div>
        </ActionCard>
      </div>

      {/* Responsive */}
      <style>{`
        @media (max-width: 1100px) {
          .inv-actions-grid { grid-template-columns: 1fr; }
        }
      `}</style>
      <div style={{ display: "none" }} className="inv-actions-grid" />
    </div>
  );
}

function ActionCard({ tone, title, icon, styles, children }) {
  return (
    <section style={styles.card} aria-label={title}>
      <div style={styles.cardHead}>
        <div style={styles.badgeIcon(tone)} aria-hidden="true">
          {icon}
        </div>
        <h2 style={styles.cardTitle}>{title}</h2>
      </div>
      <div style={styles.cardBody}>{children}</div>
    </section>
  );
}

function AdjustBox({ onRun, styles }) {
  const [lotId, setLotId] = useState("");
  const [qtyChange, setQtyChange] = useState("");
  const [reason, setReason] = useState("");

  const submit = async (e) => {
    e.preventDefault();

    // validate tối thiểu để khỏi gửi null/NaN
    if (!lotId) return onRun(() => Promise.reject({ message: "lotId required" }));
    if (qtyChange === "" || Number.isNaN(Number(qtyChange)))
      return onRun(() => Promise.reject({ message: "qtyChange required" }));

    await onRun(() =>
      inventoryApi.adjust({
        lotId: Number(lotId),
        qtyChange: Number(qtyChange), // int
        reason: reason || "điều chỉnh từ FE",
      })
    );
  };

  return (
    <form onSubmit={submit} style={{ display: "grid", gap: 14 }}>
      <div>
        <label style={styles.label}>ID Lô / SKU</label>
        <input
          placeholder="Quét hoặc nhập ID lô"
          value={lotId}
          onChange={(e) => setLotId(e.target.value)}
          style={styles.control}
        />
      </div>

      <div style={styles.row2}>
        <div>
          <label style={styles.label}>Thay đổi số lượng</label>
          <input
            placeholder="+/-"
            type="number"
            value={qtyChange}
            onChange={(e) => setQtyChange(e.target.value)}
            style={styles.control}
          />
        </div>

        <div>
          <label style={styles.label}>Lý do</label>
          <select
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            style={styles.control}
          >
            <option value="">Chọn lý do...</option>
            <option value="Count Error">Lỗi kiểm đếm</option>
            <option value="Breakage">Hư hại</option>
            <option value="Transfer">Chuyển kho</option>
            <option value="adjust from FE">Khác</option>
          </select>
        </div>
      </div>

      <div>
        <label style={styles.label}>Ghi chú (Tùy chọn)</label>
        <textarea
          placeholder="Thêm ghi chú cho dấu vết kiểm toán..."
          value={reason === "adjust from FE" ? "" : ""} // keep UI only; reason stays as-is
          onChange={() => {}}
          style={{ display: "none" }}
        />
        <input
          placeholder="(Tùy chọn) thêm ghi chú vào lý do nếu cần"
          value={""}
          onChange={() => {}}
          style={{ display: "none" }}
        />
        {/* We keep existing logic exactly (only 3 fields). */}
        <textarea
          placeholder="Ghi chú tùy chọn (sử dụng trường Lý do nếu cần)"
          value={""}
          onChange={() => {}}
          style={{ ...styles.textarea, display: "none" }}
        />
      </div>

      <button type="submit" style={styles.primaryBtn}>
        <span aria-hidden="true" style={{ display: "inline-flex" }}>
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none">
            <path
              d="M7 4h10l2 2v14H5V4h2Z"
              fill="currentColor"
              opacity="0.18"
            />
            <path
              d="M7 4h10l2 2v14H5V4h2Z"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            <path
              d="M9 20v-6h6v6"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
          </svg>
        </span>
        Cập nhật kho
      </button>
    </form>
  );
}
