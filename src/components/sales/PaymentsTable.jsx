import React from "react";
import "../../assets/styles/sale.css";

export default function PaymentsTable({ payments }) {
  const rows = Array.isArray(payments) ? payments : [];
  const hasRows = rows.length > 0;

  const getMethodMeta = (methodRaw) => {
    const m = String(methodRaw || "").toLowerCase();

    if (m.includes("cash")) {
      return {
        label: methodRaw || "Tiền mặt",
        sub: "Quầy thu ngân",
        bg: "#ECFDF3",
        fg: "#16A34A",
        Icon: CashIcon,
      };
    }
    if (m.includes("insur")) {
      return {
        label: methodRaw || "Bảo hiểm",
        sub: "Nhà cung cấp",
        bg: "#F3E8FF",
        fg: "#7C3AED",
        Icon: ShieldIcon,
      };
    }
    if (m.includes("visa") || m.includes("master") || m.includes("card")) {
      return {
        label: methodRaw || "Thẻ",
        sub: "••••",
        bg: "#F1F5F9",
        fg: "#334155",
        Icon: CardIcon,
      };
    }
    return {
      label: methodRaw || "-",
      sub: "",
      bg: "#F1F5F9",
      fg: "#334155",
      Icon: CardIcon,
    };
  };

  const getStatusTone = (statusRaw) => {
    const s = String(statusRaw || "").toUpperCase();
    if (s.includes("COMPLET") || s === "PAID" || s === "SUCCESS")
      return "success";
    if (s.includes("PROCESS") || s.includes("PENDING") || s.includes("WAIT"))
      return "warning";
    if (s.includes("FAIL") || s.includes("CANCEL")) return "danger";
    return "neutral";
  };

  const getStatusPillClass = (tone) => {
    if (tone === "success") return "sales-status-pill sales-status-completed";
    if (tone === "warning") return "sales-status-pill sales-status-pending";
    if (tone === "danger") return "sales-status-pill sales-status-cancelled";
    return "sales-status-pill";
  };

  const getDotColor = (tone) => {
    if (tone === "success") return "#22C55E";
    if (tone === "warning") return "#F59E0B";
    if (tone === "danger") return "#EF4444";
    return "#94A3B8";
  };

  const fmtNo = (idx) => String(idx + 1).padStart(2, "0");

  return (
    <section className="payments-table-card" aria-label="Lịch sử thanh toán">
      <header className="payments-table-header">
        <h3 className="payments-table-title">Lịch sử thanh toán</h3>
      </header>

      <div className="payments-table-wrap">
        <table className="payments-table">
          <thead>
            <tr className="payments-thead-row">
              <th className="payments-th" style={{ width: 90 }}>#</th>
              <th className="payments-th">Phương thức</th>
              <th className="payments-th" style={{ width: 160 }}>Số tiền</th>
              <th className="payments-th" style={{ width: 160 }}>Trạng thái</th>
              <th className="payments-th" style={{ width: 190 }}>Mã giao dịch</th>
              <th className="payments-th" style={{ width: 210 }}>Thanh toán lúc</th>
            </tr>
          </thead>

          <tbody>
            {hasRows ? (
              rows.map((p, idx) => {
                const meta = getMethodMeta(p.paymentMethod);
                const tone = getStatusTone(p.status);
                const dotColor = getDotColor(tone);

                return (
                  <tr key={p.id || idx}>
                    <td className="payments-td sales-muted">
                      {fmtNo(idx)}
                    </td>

                    <td className="payments-td">
                      <div className="payments-method-cell">
                        <span
                          style={{
                            width: 34,
                            height: 34,
                            borderRadius: 999,
                            background: meta.bg,
                            color: meta.fg,
                            display: "inline-flex",
                            alignItems: "center",
                            justifyContent: "center",
                            flex: "0 0 auto",
                          }}
                          aria-hidden="true"
                        >
                          <meta.Icon />
                        </span>
                        <div style={{ display: "grid", gap: 2 }}>
                          <div style={{ fontWeight: 900, color: "#0F172A" }}>{meta.label}</div>
                          <div style={{ fontSize: "12.5px", color: "#94A3B8", fontWeight: 700 }}>
                            {meta.sub || "\u00A0"}
                          </div>
                        </div>
                      </div>
                    </td>

                    <td className="payments-td sales-money-bold">
                      {p.amount ?? "-"}
                    </td>

                    <td className="payments-td">
                      <span className={getStatusPillClass(tone)}>
                        <span
                          style={{
                            width: 7,
                            height: 7,
                            borderRadius: 999,
                            background: dotColor,
                            boxShadow: "0 0 0 3px rgba(0,0,0,0.04)",
                          }}
                          aria-hidden="true"
                        />
                        {p.status || "-"}
                      </span>
                    </td>

                    <td className="payments-td">
                      {p.transactionId ? (
                        <span className="payments-code-badge">{p.transactionId}</span>
                      ) : (
                        <span className="sales-muted">—</span>
                      )}
                    </td>

                    <td className="payments-td sales-money">
                      {p.paidAt || (
                        <span className="sales-muted">—</span>
                      )}
                    </td>
                  </tr>
                );
              })
            ) : (
              <tr>
                <td colSpan={6} style={{ padding: "14px 14px", color: "#64748B" }}>
                  Chưa có thanh toán
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="payments-footer">
        <div>
          Hiển thị {hasRows ? `1 đến ${rows.length}` : "0"} / {rows.length} kết quả
        </div>
        {/* UI-only: pagination mock (no behavior) */}
        <div className="sales-flex sales-gap-10" style={{ alignItems: "center" }}>
          <button
            type="button"
            style={{
              width: 34,
              height: 34,
              borderRadius: 10,
              border: "1px solid #E2E8F0",
              background: "#FFFFFF",
              color: "#334155",
              cursor: "default",
            }}
            aria-label="Trang trước"
            title="Trang trước"
          >
            ‹
          </button>
          <div
            style={{
              width: 34,
              height: 34,
              borderRadius: 10,
              border: "1px solid #1D4ED8",
              background: "#2563EB",
              color: "#fff",
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              fontWeight: 950,
            }}
          >
            1
          </div>
          <button
            type="button"
            style={{
              width: 34,
              height: 34,
              borderRadius: 10,
              border: "1px solid #E2E8F0",
              background: "#FFFFFF",
              color: "#334155",
              cursor: "default",
            }}
            aria-label="Trang sau"
            title="Trang sau"
          >
            ›
          </button>
        </div>
      </div>
    </section>
  );
}

/* ===== UI-only icons ===== */
function CardIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M3 7.5A2.5 2.5 0 0 1 5.5 5h13A2.5 2.5 0 0 1 21 7.5v9A2.5 2.5 0 0 1 18.5 19h-13A2.5 2.5 0 0 1 3 16.5v-9Z"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path
        d="M3 9h18"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M7 15h4"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function CashIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path d="M4 7h16v10H4V7Z" stroke="currentColor" strokeWidth="2" />
      <path
        d="M7 10h10M7 14h6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M12 12a1 1 0 1 0 0.001 0Z"
        stroke="currentColor"
        strokeWidth="2"
      />
    </svg>
  );
}

function ShieldIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M12 3l7 4v6c0 5-3 8-7 8s-7-3-7-8V7l7-4Z"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path
        d="M12 8v6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M9.5 11.5 12 14l2.5-2.5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
