import React, { useState } from "react";
import { inventoryApi } from "../../api/inventoryApi";
import LotActionForm from "../../components/inventory/LotActionForm";
import "../../assets/styles/inventory.css";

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

  return (
    <div className="inv-page">
      {/* Breadcrumb */}
      <div className="inv-breadcrumb" aria-label="Breadcrumb">
        <span>Tổng quan</span>
        <span className="inv-crumb-sep">›</span>
        <span>Kho hàng</span>
        <span className="inv-crumb-sep">›</span>
        <span style={{ color: "#0F172A", fontWeight: 950 }}>Tác vụ quản trị</span>
      </div>

      {/* Header */}
      <div className="inv-topbar" style={{ marginBottom: 10 }}>
        <div className="inv-page-title-wrap">
          <h1 className="inv-title" style={{ fontSize: 36 }}>Tác vụ quản trị kho hàng</h1>
          <p className="inv-subtitle">
            Quản lý mức tồn kho, báo cáo hư hỏng và xử lý thuốc hết hạn.
          </p>
        </div>

        <button type="button" className="inv-btn-ghost">
          Xem nhật ký
        </button>
      </div>

      {/* Message boxes */}
      {err && <div className="inv-error-box">{err}</div>}
      {msg && <div className="inv-success-box">{msg}</div>}

      {/* Info banner */}
      <div className="inv-alert-info" role="note" aria-label="Audit Logging Active">
        <div className="inv-card-header-left">
          <div className="inv-alert-icon" aria-hidden="true">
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
            <p className="inv-alert-title">Nhật ký kiểm toán đang hoạt động</p>
            <p className="inv-alert-text">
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
      <div className="inv-grid-3">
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
        >
          <AdjustBox onRun={run} />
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
        >
          {/* Keep existing API + logic intact: wrap LotActionForm in same run() */}
          <div style={{ display: "grid", gap: 12 }}>
            <LotActionForm
              title="Chi tiết lô hàng"
              onSubmit={(payload) => run(() => inventoryApi.markDamaged(payload))}
            />
            <div style={{ marginTop: -6 }}>
              <button type="button" className="inv-btn-warning">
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
        >
          <div style={{ display: "grid", gap: 12 }}>
            <LotActionForm
              title="Chi tiết lô hàng"
              onSubmit={(payload) => run(() => inventoryApi.markExpired(payload))}
            />
            <div style={{ marginTop: -6 }}>
              <button type="button" className="inv-btn-danger">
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

      <div style={{ display: "none" }} className="inv-actions-grid" />
    </div>
  );
}

function ActionCard({ tone, title, icon, children }) {
  return (
    <section className="inv-card" aria-label={title}>
      <div className="inv-card-header">
        <div className="inv-card-header-left">
          <div className={`inv-icon-box-lg inv-icon-${tone}`} aria-hidden="true">
            {icon}
          </div>
          <h2 className="inv-card-title" style={{ fontSize: 20 }}>{title}</h2>
        </div>
      </div>
      <div className="inv-card-body">{children}</div>
    </section>
  );
}

function AdjustBox({ onRun }) {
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
        <label className="inv-label">ID Lô / SKU</label>
        <input
          placeholder="Quét hoặc nhập ID lô"
          value={lotId}
          onChange={(e) => setLotId(e.target.value)}
          className="inv-control"
        />
      </div>

      <div className="inv-grid-2" style={{ gap: 12 }}>
        <div>
          <label className="inv-label">Thay đổi số lượng</label>
          <input
            placeholder="+/-"
            type="number"
            value={qtyChange}
            onChange={(e) => setQtyChange(e.target.value)}
            className="inv-control"
          />
        </div>

        <div>
          <label className="inv-label">Lý do</label>
          <select
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            className="inv-control"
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
        <label className="inv-label">Ghi chú (Tùy chọn)</label>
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
          className="inv-textarea"
          style={{ display: "none" }}
        />
      </div>

      <button type="submit" className="inv-btn-primary" style={{ width: "100%", marginTop: 0 }}>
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
