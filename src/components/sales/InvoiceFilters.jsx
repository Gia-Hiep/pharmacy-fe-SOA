import React, { useState } from "react";
import "../../assets/styles/sale.css";

export default function InvoiceFilters({ initial, onSearch }) {
  const [f, setF] = useState({
    status: initial?.status || "",
    paymentStatus: initial?.paymentStatus || "",
    cashierId: initial?.cashierId || "",
    dateFrom: initial?.dateFrom || "",
    dateTo: initial?.dateTo || "",
  });

  const submit = (e) => {
    e.preventDefault();
    const params = {};
    if (f.status) params.status = f.status;
    if (f.paymentStatus) params.paymentStatus = f.paymentStatus;
    if (f.cashierId) params.cashierId = Number(f.cashierId);
    if (f.dateFrom) params.dateFrom = f.dateFrom;
    if (f.dateTo) params.dateTo = f.dateTo;
    onSearch(params);
  };

  const resetAll = () => {
    setF({
      status: "",
      paymentStatus: "",
      cashierId: "",
      dateFrom: "",
      dateTo: "",
    });
  };

  const removeChip = (key) => {
    setF((prev) => ({ ...prev, [key]: "" }));
  };

  const activeChips = [
    f.status
      ? {
          key: "status",
          label: `Trạng thái: ${prettyStatus(f.status)}`,
          tone: "blue",
        }
      : null,
    f.paymentStatus
      ? {
          key: "paymentStatus",
          label: `Thanh toán: ${prettyPayment(f.paymentStatus)}`,
          tone: "purple",
        }
      : null,
    f.dateFrom || f.dateTo
      ? {
          key: "dateRange",
          label: `Ngày: ${prettyDateRange(f.dateFrom, f.dateTo)}`,
          tone: "purple",
        }
      : null,
  ].filter(Boolean);

  return (
    <section className="invoice-filters-card" aria-label="Bộ lọc hóa đơn">
      <div className="invoice-filters-head">
        <div className="sales-flex sales-gap-10" style={{ alignItems: "center" }}>
          <span className="invoice-filters-icon" aria-hidden="true">
            <FilterIcon />
          </span>
          <h3 className="invoice-filters-title">Tùy chọn lọc</h3>
        </div>

        <button type="button" className="invoice-filters-reset-btn" onClick={resetAll}>
          Đặt lại bộ lọc
        </button>
      </div>

      <div className="invoice-filters-body">
        <form onSubmit={submit} className="invoice-filters-form">
          <div className="sales-field">
            <div className="invoice-filters-label">Trạng thái hóa đơn</div>
            <select
              value={f.status}
              onChange={(e) => setF({ ...f, status: e.target.value })}
              className="invoice-filters-control"
            >
              <option value="">Tất cả</option>
              <option value="DRAFT">Nháp</option>
              <option value="WAIT_PAYMENT">Chờ thanh toán</option>
              <option value="PAID">Đã thanh toán</option>
              <option value="CANCELLED">Đã hủy</option>
            </select>
          </div>

          <div className="sales-field">
            <div className="invoice-filters-label">Thanh toán</div>
            <select
              value={f.paymentStatus}
              onChange={(e) => setF({ ...f, paymentStatus: e.target.value })}
              className="invoice-filters-control"
            >
              <option value="">Tất cả</option>
              <option value="UNPAID">Chưa thanh toán</option>
              <option value="PAID">Đã thanh toán</option>
            </select>
          </div>

          <div className="sales-field">
            <div className="invoice-filters-label">Mã thu ngân</div>
            <div className="customer-control-wrap">
              <span className="additem-left-icon" aria-hidden="true">
                <UserIcon />
              </span>
              <input
                placeholder="Mã số #..."
                value={f.cashierId}
                onChange={(e) => setF({ ...f, cashierId: e.target.value })}
                className="invoice-filters-input"
                inputMode="numeric"
              />
            </div>
          </div>

          <div className="sales-field">
            <div className="invoice-filters-label">Khoảng thời gian giao dịch</div>
            <input
              type="datetime-local"
              value={f.dateFrom}
              onChange={(e) => setF({ ...f, dateFrom: e.target.value })}
              className="invoice-filters-date"
            />
          </div>

          <div className="sales-field">
            <div className="invoice-filters-label" style={{ opacity: 0 }}>.</div>
            <input
              type="datetime-local"
              value={f.dateTo}
              onChange={(e) => setF({ ...f, dateTo: e.target.value })}
              className="invoice-filters-date"
            />
          </div>

          <button className="invoice-filters-search-btn">
            <SearchIcon />
            Tìm kiếm
          </button>
        </form>

        <div className="invoice-filters-chips-row">
          <div style={{ color: "#64748B", fontWeight: 800, fontSize: 13 }}>Đang chọn:</div>

          {activeChips.length > 0 ? (
            activeChips.map((c) => {
              const chipClass = c.tone === "purple"
                ? "invoice-filters-chip invoice-filters-chip-purple"
                : "invoice-filters-chip";

              const onRemove =
                c.key === "dateRange"
                  ? () => setF((prev) => ({ ...prev, dateFrom: "", dateTo: "" }))
                  : () => removeChip(c.key);

              return (
                <span key={c.key} className={chipClass}>
                  {c.label}
                  <button
                    type="button"
                    style={{ border: "none", background: "transparent", color: "inherit", fontWeight: 950, cursor: "pointer", lineHeight: 1, padding: 0 }}
                    onClick={onRemove}
                    aria-label="Xóa"
                  >
                    ×
                  </button>
                </span>
              );
            })
          ) : (
            <div style={{ color: "#94A3B8", fontSize: 12, fontWeight: 700 }}>
              Chưa chọn bộ lọc
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

/* ===== UI-only helpers/icons ===== */

function prettyStatus(s) {
  if (s === "WAIT_PAYMENT") return "Chờ thanh toán";
  if (s === "DRAFT") return "Nháp";
  if (s === "PAID") return "Đã thanh toán";
  if (s === "CANCELLED") return "Đã hủy";
  return String(s || "").replaceAll("_", " ");
}
function prettyPayment(s) {
  if (s === "UNPAID") return "Chưa thanh toán";
  if (s === "PAID") return "Đã thanh toán";
  return String(s || "");
}
function prettyDateRange(from, to) {
  const a = from ? "Từ" : "";
  const b = to ? "Đến" : "";
  if (from && to) return `${from} → ${to}`;
  if (from) return `${a}: ${from}`;
  if (to) return `${b}: ${to}`;
  return "Bất kỳ";
}

function FilterIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M4 6h16M7 12h10M10 18h4"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function SearchIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M10.5 18a7.5 7.5 0 1 0 0-15 7.5 7.5 0 0 0 0 15Z"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path
        d="M16.5 16.5 21 21"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function UserIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M12 12a4 4 0 1 0-4-4 4 4 0 0 0 4 4Z"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path
        d="M4 21a8 8 0 0 1 16 0"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}
