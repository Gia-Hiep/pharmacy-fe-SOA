import React, { useMemo, useState } from "react";

export default function InvoiceFilters({ initial, onSearch }) {
  const [f, setF] = useState({
    status: initial?.status || "",
    paymentStatus: initial?.paymentStatus || "",
    cashierId: initial?.cashierId || "",
    dateFrom: initial?.dateFrom || "",
    dateTo: initial?.dateTo || "",
  });

  const styles = useMemo(
    () => ({
      card: {
        border: "1px solid #E6EDF7",
        background: "#FFFFFF",
        borderRadius: 14,
        boxShadow: "0 10px 28px rgba(15, 23, 42, 0.05)",
        overflow: "hidden",
        fontFamily: "system-ui",
      },
      head: {
        padding: "14px 16px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        borderBottom: "1px solid #EEF2F6",
        background: "#FFFFFF",
      },
      headLeft: { display: "flex", alignItems: "center", gap: 10 },
      headIcon: {
        width: 32,
        height: 32,
        borderRadius: 12,
        background: "#EEF5FF",
        color: "#2563EB",
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        flex: "0 0 auto",
      },
      headTitle: {
        margin: 0,
        fontSize: 15.5,
        fontWeight: 950,
        color: "#0F172A",
        letterSpacing: "-0.01em",
      },
      resetBtn: {
        border: "none",
        background: "transparent",
        color: "#64748B",
        fontWeight: 800,
        cursor: "pointer",
        padding: 8,
        borderRadius: 10,
      },

      body: { padding: 16 },

      form: {
        display: "grid",
        gridTemplateColumns: "1fr 1fr 1fr 1.1fr 1.1fr auto",
        gap: 12,
        alignItems: "end",
      },
      field: { display: "grid", gap: 8 },
      label: {
        fontSize: 12,
        fontWeight: 950,
        letterSpacing: "0.08em",
        textTransform: "uppercase",
        color: "#64748B",
      },

      controlWrap: { position: "relative" },
      control: {
        height: 44,
        width: "100%",
        borderRadius: 12,
        border: "1px solid #CBD5E1",
        background: "#F8FAFC",
        outline: "none",
        padding: "0 12px",
        fontSize: 14.5,
        color: "#0F172A",
      },
      input: {
        height: 44,
        width: "100%",
        borderRadius: 12,
        border: "1px solid #CBD5E1",
        background: "#F8FAFC",
        outline: "none",
        padding: "0 12px 0 40px",
        fontSize: 14.5,
        color: "#0F172A",
      },
      date: {
        height: 44,
        width: "100%",
        borderRadius: 12,
        border: "1px solid #CBD5E1",
        background: "#F8FAFC",
        outline: "none",
        padding: "0 38px 0 12px",
        fontSize: 14.5,
        color: "#0F172A",
      },
      iconLeft: {
        position: "absolute",
        left: 12,
        top: "50%",
        transform: "translateY(-50%)",
        color: "#94A3B8",
        width: 18,
        height: 18,
        pointerEvents: "none",
      },

      searchBtn: {
        height: 44,
        padding: "0 18px",
        borderRadius: 12,
        border: "1px solid #1D4ED8",
        background: "#2563EB",
        color: "#FFFFFF",
        fontWeight: 950,
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 10,
        cursor: "pointer",
        boxShadow: "0 10px 22px rgba(37, 99, 235, 0.20)",
        whiteSpace: "nowrap",
      },

      chipsRow: {
        marginTop: 14,
        paddingTop: 14,
        borderTop: "1px solid #EEF2F6",
        display: "flex",
        alignItems: "center",
        gap: 10,
        flexWrap: "wrap",
      },
      chipsLabel: { color: "#64748B", fontWeight: 800, fontSize: 13 },
      chip: {
        display: "inline-flex",
        alignItems: "center",
        gap: 8,
        padding: "6px 10px",
        borderRadius: 999,
        background: "#EEF5FF",
        border: "1px solid #CFE0FF",
        color: "#1D4ED8",
        fontWeight: 900,
        fontSize: 13,
      },
      chipPurple: {
        background: "#F3E8FF",
        border: "1px solid #E9D5FF",
        color: "#6D28D9",
      },
      chipX: {
        border: "none",
        background: "transparent",
        color: "inherit",
        fontWeight: 950,
        cursor: "pointer",
        lineHeight: 1,
        padding: 0,
      },

      // responsive
      hint: { color: "#94A3B8", fontSize: 12, marginTop: 6, fontWeight: 700 },
    }),
    []
  );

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
    // keep same behavior: user will click Search to run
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
    <section style={styles.card} aria-label="Bộ lọc hóa đơn">
      <div style={styles.head}>
        <div style={styles.headLeft}>
          <span style={styles.headIcon} aria-hidden="true">
            <FilterIcon />
          </span>
          <h3 style={styles.headTitle}>Tùy chọn lọc</h3>
        </div>

        <button type="button" style={styles.resetBtn} onClick={resetAll}>
          Đặt lại bộ lọc
        </button>
      </div>

      <div style={styles.body}>
        <form onSubmit={submit} style={styles.form}>
          <div style={styles.field}>
            <div style={styles.label}>Trạng thái hóa đơn</div>
            <select
              value={f.status}
              onChange={(e) => setF({ ...f, status: e.target.value })}
              style={styles.control}
            >
              <option value="">Tất cả</option>
              <option value="DRAFT">Nháp</option>
              <option value="WAIT_PAYMENT">Chờ thanh toán</option>
              <option value="PAID">Đã thanh toán</option>
              <option value="CANCELLED">Đã hủy</option>
            </select>
          </div>

          <div style={styles.field}>
            <div style={styles.label}>Thanh toán</div>
            <select
              value={f.paymentStatus}
              onChange={(e) => setF({ ...f, paymentStatus: e.target.value })}
              style={styles.control}
            >
              <option value="">Tất cả</option>
              <option value="UNPAID">Chưa thanh toán</option>
              <option value="PAID">Đã thanh toán</option>
            </select>
          </div>

          <div style={styles.field}>
            <div style={styles.label}>Mã thu ngân</div>
            <div style={styles.controlWrap}>
              <span style={styles.iconLeft} aria-hidden="true">
                <UserIcon />
              </span>
              <input
                placeholder="Mã số #..."
                value={f.cashierId}
                onChange={(e) => setF({ ...f, cashierId: e.target.value })}
                style={styles.input}
                inputMode="numeric"
              />
            </div>
          </div>

          <div style={styles.field}>
            <div style={styles.label}>Khoảng thời gian giao dịch</div>
            <input
              type="datetime-local"
              value={f.dateFrom}
              onChange={(e) => setF({ ...f, dateFrom: e.target.value })}
              style={styles.date}
            />
          </div>

          <div style={styles.field}>
            <div style={{ ...styles.label, opacity: 0 }}>.</div>
            <input
              type="datetime-local"
              value={f.dateTo}
              onChange={(e) => setF({ ...f, dateTo: e.target.value })}
              style={styles.date}
            />
          </div>

          <button style={styles.searchBtn}>
            <SearchIcon />
            Tìm kiếm
          </button>
        </form>

        <div style={styles.chipsRow}>
          <div style={styles.chipsLabel}>Đang chọn:</div>

          {activeChips.length > 0 ? (
            activeChips.map((c) => {
              const chipStyle =
                c.tone === "purple"
                  ? { ...styles.chip, ...styles.chipPurple }
                  : styles.chip;

              // special: dateRange uses dateFrom/dateTo; clear both when removing
              const onRemove =
                c.key === "dateRange"
                  ? () =>
                      setF((prev) => ({ ...prev, dateFrom: "", dateTo: "" }))
                  : () => removeChip(c.key);

              return (
                <span key={c.key} style={chipStyle}>
                  {c.label}
                  <button
                    type="button"
                    style={styles.chipX}
                    onClick={onRemove}
                    aria-label="Xóa"
                  >
                    ×
                  </button>
                </span>
              );
            })
          ) : (
            <div style={styles.hint}>Chưa chọn bộ lọc</div>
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
