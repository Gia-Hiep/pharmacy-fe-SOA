import React from "react";
import { purchaseApi } from "../../api/purchaseApi";
import "../../assets/styles/purchase.css";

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

  // simple status mapping to match the stepper vibe in the mock
  const status = String(purchase?.status || "").toUpperCase();
  const stepDraft = status === "DRAFT";
  const stepReceive = status === "RECEIVE"; // in mock, a middle step exists
  const stepReceived = status === "RECEIVED";

  const getDotClass = (which) => {
    const base = "rb-step-dot";
    if (which === "DRAFT") {
      if (stepDraft) return `${base} active`;
      if (stepReceive || stepReceived) return `${base} done`;
      return base;
    }
    if (which === "RECEIVE") {
      if (stepReceive) return `${base} active`;
      if (stepReceived) return `${base} done`;
      return base;
    }
    if (which === "RECEIVED") {
      if (stepReceived) return `${base} active`;
      return base;
    }
    return base;
  };

  const purchaseCode = purchase?.code || purchase?.id || "";

  return (
    <section className="rb-wrap" aria-label="Nhập hàng">
      <header className="rb-head">
        <div className="rb-title-row">
          <div className="rb-icon" aria-hidden="true">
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

          <div className="rb-title-wrap">
            <h3 className="rb-title">Nhập hàng</h3>
          </div>
        </div>

        <div className="rb-code-pill">{purchaseCode || "—"}</div>
      </header>

      <div className="rb-stepper" aria-label="Các bước trạng thái">
        <span className="rb-step">
          <span className={getDotClass("DRAFT")} />
          Nháp
        </span>
        <span className="rb-sep">/</span>
        <span className="rb-step">
          <span className={getDotClass("RECEIVE")} />
          Nhập hàng
        </span>
        <span className="rb-sep">/</span>
        <span className="rb-step">
          <span className={getDotClass("RECEIVED")} />
          Hoàn thành
        </span>
      </div>

      <div className="rb-body">
        <p className="rb-desc">
          Hoàn tất phiếu nhập này để cập nhật tồn kho trong hệ thống chính. Vui
          lòng kiểm tra kỹ số lượng trước khi tiếp tục.
        </p>

        <div className="rb-info" role="note" aria-label="Cảnh báo hành động">
          <div className="rb-info-bar" aria-hidden="true" />
          <div className="rb-info-icon" aria-hidden="true">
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
            <p className="rb-info-title">Thao tác không thể hoàn tác</p>
            <p className="rb-info-text">
              Nhập kho sẽ khóa đơn này không cho chỉnh sửa thêm và cập nhật sổ
              cái ngay lập tức.
            </p>
          </div>
        </div>

        <div className="rb-btn-wrap">
          <button
            type="button"
            onClick={receive}
            disabled={!canReceive}
            className="rb-btn-primary"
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
            <div className="rb-helper">
              <span className="rb-helper-dot" aria-hidden="true" />
              Chỉ khả dụng khi trạng thái là Nháp
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
