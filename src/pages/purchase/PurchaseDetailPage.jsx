import React, { useEffect, useMemo, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { purchaseApi } from "../../api/purchaseApi";
import PurchaseItemsTable from "../../components/purchase/PurchaseItemsTable";
import ReceiveBox from "../../components/purchase/ReceiveBox";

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

  const styles = useMemo(
    () => ({
      page: {
        maxWidth: 1040,
        margin: "28px auto",
        padding: "0 14px",
        fontFamily:
          "system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif",
        color: "#0F172A",
      },

      breadcrumb: {
        display: "flex",
        alignItems: "center",
        gap: 10,
        margin: "6px 0 14px",
        color: "#64748B",
        fontSize: 14,
        fontWeight: 800,
      },
      crumbLink: {
        color: "#2563EB",
        textDecoration: "none",
        fontWeight: 900,
      },
      crumbSep: { opacity: 0.6 },

      banner: (type) => {
        const isOk = type === "ok";
        return {
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 12,
          padding: "12px 14px",
          borderRadius: 12,
          border: `1px solid ${isOk ? "#BBF7D0" : "#FECACA"}`,
          background: isOk ? "#ECFDF5" : "#FEF2F2",
          color: isOk ? "#166534" : "#B91C1C",
          fontWeight: 900,
          marginBottom: 14,
        };
      },
      bannerLeft: { display: "flex", alignItems: "center", gap: 10 },
      closeBtn: {
        width: 34,
        height: 34,
        borderRadius: 10,
        border: "1px solid rgba(15, 23, 42, 0.08)",
        background: "#FFFFFF",
        cursor: "pointer",
        display: "grid",
        placeItems: "center",
        color: "#64748B",
      },

      headerRow: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "flex-start",
        gap: 12,
        marginBottom: 14,
      },
      titleWrap: { minWidth: 0 },
      h1: {
        margin: 0,
        fontSize: 36,
        fontWeight: 950,
        letterSpacing: "-0.02em",
        display: "flex",
        alignItems: "center",
        gap: 12,
        flexWrap: "wrap",
      },
      subtitle: {
        marginTop: 6,
        color: "#64748B",
        fontWeight: 800,
      },
      badge: (status) => {
        const s = String(status || "").toUpperCase();
        const base = {
          display: "inline-flex",
          alignItems: "center",
          height: 26,
          padding: "0 10px",
          borderRadius: 999,
          fontWeight: 950,
          fontSize: 12,
          letterSpacing: "0.04em",
          border: "1px solid transparent",
          background: "#E2E8F0",
          color: "#334155",
          whiteSpace: "nowrap",
        };
        if (s === "DRAFT")
          return {
            ...base,
            background: "#FFEDD5",
            borderColor: "#FDBA74",
            color: "#9A3412",
          };
        if (s === "RECEIVED")
          return {
            ...base,
            background: "#DCFCE7",
            borderColor: "#86EFAC",
            color: "#166534",
          };
        if (s === "CANCELLED")
          return {
            ...base,
            background: "#FEE2E2",
            borderColor: "#FCA5A5",
            color: "#991B1B",
          };
        return base;
      },

      rightActions: {
        display: "flex",
        alignItems: "center",
        gap: 10,
        flexWrap: "wrap",
        justifyContent: "flex-end",
      },
      btn: {
        height: 44,
        padding: "0 14px",
        borderRadius: 12,
        border: "1px solid #D7E0EE",
        background: "#FFFFFF",
        color: "#0F172A",
        fontWeight: 900,
        cursor: "pointer",
        display: "inline-flex",
        alignItems: "center",
        gap: 10,
      },
      btnDanger: {
        height: 44,
        padding: "0 14px",
        borderRadius: 12,
        border: "1px solid rgba(239, 68, 68, 0.28)",
        background: "#FFFFFF",
        color: "#DC2626",
        fontWeight: 900,
        cursor: "pointer",
        display: "inline-flex",
        alignItems: "center",
        gap: 10,
      },
      btnPrimary: {
        height: 44,
        padding: "0 14px",
        borderRadius: 12,
        border: "1px solid rgba(15, 23, 42, 0.10)",
        background: "#FFFFFF",
        color: "#0F172A",
        fontWeight: 900,
        cursor: "pointer",
        display: "inline-flex",
        alignItems: "center",
        gap: 10,
      },

      card: {
        border: "1px solid #E6EDF7",
        background: "#FFFFFF",
        borderRadius: 14,
        overflow: "hidden",
        boxShadow: "0 10px 30px rgba(15, 23, 42, 0.05)",
        marginBottom: 16,
      },
      cardHeader: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "14px 16px",
        borderBottom: "1px solid #EEF2F7",
      },
      cardTitle: { display: "flex", alignItems: "center", gap: 10 },
      cardTitleText: { fontSize: 18, fontWeight: 950, margin: 0 },
      cardHeaderActions: { display: "flex", gap: 10, flexWrap: "wrap" },

      summaryGrid: {
        display: "grid",
        gridTemplateColumns: "repeat(4, minmax(0, 1fr))",
        gap: 18,
        padding: 18,
      },
      kv: { display: "grid", gap: 6 },
      k: {
        fontSize: 12,
        letterSpacing: "0.08em",
        textTransform: "uppercase",
        color: "#64748B",
        fontWeight: 900,
      },
      v: { fontWeight: 950, color: "#0F172A" },
      vLink: { color: "#2563EB", fontWeight: 950, textDecoration: "none" },
      bigAmount: {
        fontSize: 22,
        color: "#165DEC",
        fontWeight: 950,
      },

      // responsive
      responsiveNote: {
        color: "#64748B",
        fontSize: 12,
        fontWeight: 800,
        padding: "0 18px 14px",
      },
    }),
    []
  );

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
      <div style={styles.page}>
        <div style={styles.breadcrumb} aria-label="Breadcrumb">
          <a
            href="#"
            style={styles.crumbLink}
            onClick={(e) => e.preventDefault()}
          >
            Trang chủ
          </a>
          <span style={styles.crumbSep}>›</span>
          <a
            href="#"
            style={styles.crumbLink}
            onClick={(e) => {
              e.preventDefault();
              nav("/purchase/purchases");
            }}
          >
            Phiếu nhập
          </a>
          <span style={styles.crumbSep}>›</span>
          <span style={{ color: "#0F172A", fontWeight: 950 }}>#{id}</span>
        </div>

        <div style={styles.headerRow}>
          <div style={styles.titleWrap}>
            <h1 style={styles.h1}>Phiếu nhập #{id}</h1>
            <div style={styles.subtitle}>
              {err ? "Có lỗi khi tải dữ liệu" : "Đang tải dữ liệu..."}
            </div>
          </div>
        </div>

        {err ? (
          <div style={styles.banner("err")}>
            <div style={styles.bannerLeft}>
              <StatusIcon />
              <span>{err}</span>
            </div>
          </div>
        ) : (
          <div style={{ color: "#64748B", fontWeight: 800 }}>Đang tải...</div>
        )}
      </div>
    );
  }

  return (
    <div style={styles.page}>
      {/* Breadcrumb */}
      <nav style={styles.breadcrumb} aria-label="Breadcrumb">
        <a
          href="#"
          style={styles.crumbLink}
          onClick={(e) => e.preventDefault()}
        >
          Trang chủ
        </a>
        <span style={styles.crumbSep}>›</span>
        <a
          href="#"
          style={styles.crumbLink}
          onClick={(e) => {
            e.preventDefault();
            nav("/purchase/purchases");
          }}
        >
          Phiếu nhập
        </a>
        <span style={styles.crumbSep}>›</span>
        <span style={{ color: "#0F172A", fontWeight: 950 }}>
          {p.code || `#${p.id}`}
        </span>
      </nav>

      {/* Success/Error banners */}
      {showMsg && msg && (
        <div style={styles.banner("ok")} role="status" aria-live="polite">
          <div style={styles.bannerLeft}>
            <CheckIcon />
            <span>
              <b>Thành công:</b> {msg}
            </span>
          </div>
          <button
            style={styles.closeBtn}
            type="button"
            onClick={() => setShowMsg(false)}
            aria-label="Close"
          >
            <XIcon />
          </button>
        </div>
      )}

      {showErr && err && (
        <div style={styles.banner("err")} role="alert">
          <div style={styles.bannerLeft}>
            <StatusIcon />
            <span>{err}</span>
          </div>
          <button
            style={styles.closeBtn}
            type="button"
            onClick={() => setShowErr(false)}
            aria-label="Close"
          >
            <XIcon />
          </button>
        </div>
      )}

      {/* Header */}
      <div style={styles.headerRow}>
        <div style={styles.titleWrap}>
          <h1 style={styles.h1}>
            Phiếu nhập #{p.code || p.id}
            <span style={styles.badge(p.status)}>{p.status}</span>
          </h1>
          <div style={styles.subtitle}>
            {/* UI-only text if backend does not provide createdBy/createdAt */}
            Tạo ngày{" "}
            <span style={{ color: "#2563EB" }}>{p.createdAt || "—"}</span>{" "}
            {p.createdBy ? (
              <>
                bởi <span style={{ color: "#0F172A" }}>{p.createdBy}</span>
              </>
            ) : null}
          </div>
        </div>

        <div style={styles.rightActions}>
          <button
            type="button"
            style={styles.btnPrimary}
            onClick={() => window.print()}
          >
            <PrintIcon /> In phiếu
          </button>
        </div>
      </div>

      {/* Purchase Summary card */}
      <section style={styles.card} aria-label="Purchase summary">
        <header style={styles.cardHeader}>
          <div style={styles.cardTitle}>
            <DocIcon />
            <h2 style={styles.cardTitleText}>Thông tin phiếu nhập</h2>
          </div>

          <div style={styles.cardHeaderActions}>
            <button
              type="button"
              style={styles.btn}
              onClick={() => nav(`/purchase/purchases/${p.id}/edit`)}
            >
              <PencilIcon /> Chỉnh sửa
            </button>

            <button
              type="button"
              style={styles.btnDanger}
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

        <div style={styles.summaryGrid}>
          <div style={styles.kv}>
            <div style={styles.k}>Mã phiếu</div>
            <div style={styles.v}>{p.code || `#${p.id}`}</div>
          </div>

          <div style={styles.kv}>
            <div style={styles.k}>Nhà cung cấp</div>
            <div style={styles.v}>
              {/* backend currently only has supplierId; keep data intact */}
              <a
                href="#"
                style={styles.vLink}
                onClick={(e) => e.preventDefault()}
                title="Supplier (UI only)"
              >
                #{p.supplierId ?? "(null)"}
              </a>
            </div>
          </div>

          <div style={styles.kv}>
            <div style={styles.k}>Ngày giao dự kiến</div>
            <div style={styles.v}>{p.expectedDelivery || "—"}</div>
          </div>

          <div style={styles.kv}>
            <div style={styles.k}>Tổng tiền</div>
            <div style={styles.bigAmount}>{formatTotal(p.total)} VND</div>
          </div>
        </div>

        <div style={styles.responsiveNote}>{/* UI-only hint like mock */}</div>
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
