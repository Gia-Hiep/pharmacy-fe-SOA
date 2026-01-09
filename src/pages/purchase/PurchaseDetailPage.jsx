import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { purchaseApi } from "../../api/purchaseApi";
import PurchaseItemsTable from "../../components/purchase/PurchaseItemsTable";
import ReceiveBox from "../../components/purchase/ReceiveBox";
import "../../assets/styles/purchase.css";

export default function PurchaseDetailPage() {
  const { id } = useParams();
  const nav = useNavigate();
  const [p, setP] = useState(null);
  const [items, setItems] = useState([]);
  const [err, setErr] = useState("");
  const [msg, setMsg] = useState("");

  const load = async () => {
    setErr("");
    try {
      const purchase = await purchaseApi.get(id);
      const its = await purchaseApi.items(id);
      setP(purchase);
      setItems(its);
    } catch (e) {
      setErr(
        e?.response?.data?.message || e?.message || "Tải phiếu nhập thất bại"
      );
    }
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const run = async (fn, successMsg) => {
    setErr("");
    setMsg("");
    try {
      await fn();
      setMsg(successMsg || "Thành công");
      await load();
    } catch (e) {
      setErr(e?.response?.data?.message || e?.message || "Thao tác thất bại");
    }
  };

  const formatTotal = (v) => {
    if (v == null) return "0";
    if (typeof v === "string") return v;
    const n = Number(v);
    if (Number.isNaN(n)) return String(v);
    return n.toLocaleString("vi-VN");
  };

  // keep UI-only banner closable without touching existing logic
  const [showMsg, setShowMsg] = useState(true);
  const [showErr, setShowErr] = useState(true);
  useEffect(() => {
    if (msg) setShowMsg(true);
    if (err) setShowErr(true);
  }, [msg, err]);

  if (!p) {
    return (
      <div className="pur-page wide">
        <div className="pur-breadcrumb" aria-label="Breadcrumb">
          <a
            href="#"
            className="pur-crumb-link"
            onClick={(e) => e.preventDefault()}
          >
            Trang chủ
          </a>
          <span className="pur-crumb-sep">›</span>
          <a
            href="#"
            className="pur-crumb-link"
            onClick={(e) => {
              e.preventDefault();
              nav("/purchase/purchases");
            }}
          >
            Phiếu nhập
          </a>
          <span className="pur-crumb-sep">›</span>
          <span className="pur-crumb-current">#{id}</span>
        </div>

        <div className="pd-header-row">
          <div className="pd-title-wrap">
            <h1 className="pd-h1">Phiếu nhập #{id}</h1>
            <div className="pd-subtitle">
              {err ? "Có lỗi khi tải dữ liệu" : "Đang tải dữ liệu..."}
            </div>
          </div>
        </div>

        {err ? (
          <div className="pd-banner err">
            <div className="pd-banner-left">
              <StatusIcon />
              <span>{err}</span>
            </div>
          </div>
        ) : (
          <div className="pit-muted">Đang tải...</div>
        )}
      </div>
    );
  }

  return (
    <div className="pur-page wide">
      {/* Breadcrumb */}
      <nav className="pur-breadcrumb" aria-label="Breadcrumb">
        <a
          href="#"
          className="pur-crumb-link"
          onClick={(e) => e.preventDefault()}
        >
          Trang chủ
        </a>
        <span className="pur-crumb-sep">›</span>
        <a
          href="#"
          className="pur-crumb-link"
          onClick={(e) => {
            e.preventDefault();
            nav("/purchase/purchases");
          }}
        >
          Phiếu nhập
        </a>
        <span className="pur-crumb-sep">›</span>
        <span className="pur-crumb-current">
          {p.code || `#${p.id}`}
        </span>
      </nav>

      {/* Success/Error banners */}
      {showMsg && msg && (
        <div className="pd-banner ok" role="status" aria-live="polite">
          <div className="pd-banner-left">
            <CheckIcon />
            <span>
              <b>Thành công:</b> {msg}
            </span>
          </div>
          <button
            className="pd-close-btn"
            type="button"
            onClick={() => setShowMsg(false)}
            aria-label="Close"
          >
            <XIcon />
          </button>
        </div>
      )}

      {showErr && err && (
        <div className="pd-banner err" role="alert">
          <div className="pd-banner-left">
            <StatusIcon />
            <span>{err}</span>
          </div>
          <button
            className="pd-close-btn"
            type="button"
            onClick={() => setShowErr(false)}
            aria-label="Close"
          >
            <XIcon />
          </button>
        </div>
      )}

      {/* Header */}
      <div className="pd-header-row">
        <div className="pd-title-wrap">
          <h1 className="pd-h1">
            Phiếu nhập #{p.code || p.id}
            <span className={`pd-badge ${p.status ? p.status.toLowerCase() : ''}`}>{p.status}</span>
          </h1>
          <div className="pd-subtitle">
            {/* UI-only text if backend does not provide createdBy/createdAt */}
            Tạo ngày{" "}
            <span className="pit-text-dark">{p.createdAt || "—"}</span>{" "}
            {p.createdBy ? (
              <>
                bởi <span className="pit-text-dark">{p.createdBy}</span>
              </>
            ) : null}
          </div>
        </div>

        <div className="pd-right-actions">
          <button
            type="button"
            className="pd-btn-primary"
            onClick={() => window.print()}
          >
            <PrintIcon /> In phiếu
          </button>
        </div>
      </div>

      {/* Purchase Summary card */}
      <section className="pd-card" aria-label="Purchase summary">
        <header className="pd-card-header">
          <div className="pd-card-title">
            <DocIcon />
            <h2 className="pd-card-title-text">Thông tin phiếu nhập</h2>
          </div>

          <div className="pd-card-header-actions">
            <button
              type="button"
              className="pd-btn"
              onClick={() => nav(`/purchase/purchases/${p.id}/edit`)}
            >
              <PencilIcon /> Chỉnh sửa
            </button>

            <button
              type="button"
              className="pd-btn-danger"
              disabled={p.status !== "DRAFT"}
              onClick={() =>
                run(
                  () => purchaseApi.cancel(p.id, "cancel from FE"),
                  "Đã hủy phiếu"
                )
              }
              title={
                p.status !== "DRAFT"
                  ? "Chỉ khả dụng khi trạng thái là NHÁP"
                  : undefined
              }
            >
              <TrashIcon /> Hủy phiếu
            </button>
          </div>
        </header>

        <div className="pd-summary-grid">
          <div className="pd-kv">
            <div className="pd-k">Mã phiếu</div>
            <div className="pd-v">{p.code || `#${p.id}`}</div>
          </div>

          <div className="pd-kv">
            <div className="pd-k">Nhà cung cấp</div>
            <div className="pd-v">
              {/* backend currently only has supplierId; keep data intact */}
              <a
                href="#"
                className="pd-v-link"
                onClick={(e) => e.preventDefault()}
                title="Supplier (UI only)"
              >
                #{p.supplierId ?? "(null)"}
              </a>
            </div>
          </div>

          <div className="pd-kv">
            <div className="pd-k">Ngày giao dự kiến</div>
            <div className="pd-v">{p.expectedDelivery || "—"}</div>
          </div>

          <div className="pd-kv">
            <div className="pd-k">Tổng tiền</div>
            <div className="pd-big-amount">{formatTotal(p.total)} VND</div>
          </div>
        </div>

        <div className="pd-responsive-note">{/* UI-only hint like mock */}</div>
      </section>

      {/* Items + Receive (reuse existing working components; only wrap in layout) */}
      <PurchaseItemsTable purchase={p} items={items} onRun={run} />
      <ReceiveBox purchase={p} items={items} onRun={run} />
    </div>
  );
}

/* ======= tiny inline icons (UI-only) ======= */
function CheckIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="18"
      height="18"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M9.2 12.7 7.4 10.9a1 1 0 0 0-1.4 1.4l2.5 2.5a1 1 0 0 0 1.4 0l7-7a1 1 0 1 0-1.4-1.4l-6.3 6.3Z"
        fill="currentColor"
      />
      <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

function StatusIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="18"
      height="18"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M12 9v5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M12 17h.01"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

function XIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="18"
      height="18"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M6 6l12 12M18 6 6 18"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function DocIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="18"
      height="18"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M7 3h7l3 3v15a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path d="M14 3v4h4" stroke="currentColor" strokeWidth="2" />
      <path
        d="M8 12h8M8 16h8"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function PencilIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="18"
      height="18"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M4 20h4l10.5-10.5a2 2 0 0 0 0-3L16.5 4a2 2 0 0 0-3 0L3 14.5V20Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path d="M12.5 5.5 18.5 11.5" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}

function TrashIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="18"
      height="18"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M6 7h12M10 7V5h4v2m-7 0 1 14h8l1-14"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M10 11v6M14 11v6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function PrintIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="18"
      height="18"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M7 8V4h10v4"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M7 18H5a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path
        d="M7 14h10v6H7v-6Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
  );
}
