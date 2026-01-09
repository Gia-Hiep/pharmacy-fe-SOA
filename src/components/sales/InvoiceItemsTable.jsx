import React from "react";
import "../../assets/styles/sale.css";

export default function InvoiceItemsTable({ items }) {
  const rows = Array.isArray(items) ? items : [];
  const hasItems = rows.length > 0;

  const totalQty = hasItems
    ? rows.reduce((sum, it) => sum + (Number(it.qty) || 0), 0)
    : 0;

  const totalMoney = hasItems
    ? rows.reduce((sum, it) => sum + (Number(it.lineTotal) || 0), 0)
    : 0;

  const fmtMoney = (v) => {
    if (v == null || v === "") return "";
    const n = Number(v);
    if (!Number.isFinite(n)) return String(v);
    return n.toLocaleString(undefined, {
      minimumFractionDigits: 0,
      maximumFractionDigits: 2,
    });
  };

  return (
    <section className="invoice-items-card" aria-label="Chi tiết hóa đơn">
      <header className="invoice-items-header">
        <div className="sales-flex sales-gap-12" style={{ alignItems: "center" }}>
          <span className="invoice-items-icon" aria-hidden="true">
            <ClipboardIcon />
          </span>
          <div className="sales-grid" style={{ gap: 2 }}>
            <h3 className="sales-title">Chi tiết hóa đơn</h3>
            <p style={{ margin: 0, fontSize: "13.5px", color: "#64748B", fontWeight: 650 }}>
              Đơn hàng mới
            </p>
          </div>
        </div>
      </header>

      {!hasItems ? (
        <div className="invoice-items-empty">
          <div className="invoice-items-empty-icon-wrap" aria-hidden="true">
            <EmptyBoxIcon />
          </div>
          <div style={{ margin: "4px 0 6px", fontSize: 18, fontWeight: 950, color: "#0F172A" }}>
            Chưa có sản phẩm nào
          </div>
          <p style={{ margin: 0, color: "#64748B", fontWeight: 650, fontSize: 14, lineHeight: 1.45 }}>
            Hóa đơn này chưa có sản phẩm. Quét mã vạch hoặc tìm kiếm thuốc để tạo đơn.
          </p>
        </div>
      ) : (
        <>
          <div className="invoice-items-table-wrap">
            <table className="invoice-items-table">
              <thead>
                <tr className="invoice-items-thead-row">
                  <th className="invoice-items-th" style={{ width: 100 }}>STT</th>
                  <th className="invoice-items-th">Mã thuốc</th>
                  <th className="invoice-items-th sales-text-center" style={{ width: 160 }}>
                    Số lượng
                  </th>
                  <th className="invoice-items-th sales-text-right" style={{ width: 170 }}>
                    Đơn giá
                  </th>
                  <th className="invoice-items-th sales-text-right" style={{ width: 180 }}>
                    Tổng dòng
                  </th>
                </tr>
              </thead>

              <tbody>
                {rows.map((it, idx) => {
                  const lineNo = String(idx + 1).padStart(2, "0");
                  return (
                    <tr key={it.id || idx} style={{ background: "#FFFFFF" }}>
                      <td className="invoice-items-td sales-muted">
                        {lineNo}
                      </td>

                      <td className="invoice-items-td">
                        <span className="invoice-items-mono-badge">
                          {String(it.medicineId ?? "")}
                        </span>
                      </td>

                      <td className="invoice-items-td sales-text-center">
                        <span className="invoice-items-qty-pill">{it.qty}</span>
                      </td>

                      <td className="invoice-items-td sales-text-right sales-money">
                        {fmtMoney(it.unitPrice)}
                      </td>

                      <td className="invoice-items-td sales-text-right sales-money-bold">
                        {fmtMoney(it.lineTotal)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <footer className="invoice-items-footer">
            <div style={{ color: "#334155", fontWeight: 900 }}>Tổng SL: {totalQty}</div>
            <div style={{ color: "#2563EB", fontWeight: 950, fontSize: 18 }}>
              ${fmtMoney(totalMoney)}
            </div>
          </footer>
        </>
      )}
    </section>
  );
}

/* ===== UI-only icons ===== */
function ClipboardIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M9 5h6m-6 4h6m-6 4h4"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M8 3h8a2 2 0 0 1 2 2v16H6V5a2 2 0 0 1 2-2Z"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path
        d="M9 3.5A1.5 1.5 0 0 1 10.5 2h3A1.5 1.5 0 0 1 15 3.5V5H9V3.5Z"
        stroke="currentColor"
        strokeWidth="2"
      />
    </svg>
  );
}

function EmptyBoxIcon() {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M7 8h10M8 3h8M6 8V20a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V8"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M10 12h4"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}
