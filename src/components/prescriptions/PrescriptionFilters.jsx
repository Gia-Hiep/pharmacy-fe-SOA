import React, { useMemo, useState } from "react";

export default function PrescriptionFilters({ initial, onSearch }) {
  const [f, setF] = useState({
    q: initial?.q || "",
    status: initial?.status || "",
    phone: initial?.phone || "",
    dateFrom: initial?.dateFrom || "",
    dateTo: initial?.dateTo || "",
    createdBy: initial?.createdBy || "",
  });

  const submit = (e) => {
    e.preventDefault();
    const params = {};
    if (f.q) params.q = f.q;
    if (f.status) params.status = f.status;
    if (f.phone) params.phone = f.phone;
    if (f.dateFrom) params.dateFrom = f.dateFrom;
    if (f.dateTo) params.dateTo = f.dateTo;
    if (f.createdBy) params.createdBy = Number(f.createdBy);
    onSearch(params);
  };

  const styles = useMemo(
    () => ({
      card: {
        border: "1px solid #E6ECF5",
        borderRadius: 14,
        background: "#fff",
        boxShadow: "0 10px 26px rgba(15, 23, 42, 0.06)",
        padding: 16,
      },
      grid: {
        display: "grid",
        gridTemplateColumns: "2.2fr 1.1fr",
        gap: 16,
        alignItems: "end",
      },
      row2: {
        marginTop: 14,
        display: "grid",
        gridTemplateColumns: "1.05fr 1.3fr 1fr auto",
        gap: 16,
        alignItems: "end",
      },

      field: { display: "flex", flexDirection: "column", gap: 8, minWidth: 0 },
      label: {
        fontSize: 12,
        fontWeight: 900,
        letterSpacing: "0.08em",
        color: "#64748B",
        textTransform: "uppercase",
      },

      control: {
        height: 44,
        border: "1px solid #D8E1EE",
        borderRadius: 12,
        background: "#F8FAFC",
        padding: "0 12px 0 42px",
        fontSize: 14,
        fontWeight: 700,
        color: "#0F172A",
        outline: "none",
        width: "100%",
      },
      select: {
        height: 44,
        border: "1px solid #D8E1EE",
        borderRadius: 12,
        background: "#F8FAFC",
        padding: "0 12px",
        fontSize: 14,
        fontWeight: 700,
        color: "#0F172A",
        outline: "none",
        width: "100%",
        appearance: "none",
      },

      inputWrap: { position: "relative", minWidth: 0 },
      leftIcon: {
        position: "absolute",
        left: 12,
        top: "50%",
        transform: "translateY(-50%)",
        width: 18,
        height: 18,
        opacity: 0.65,
        pointerEvents: "none",
      },

      dateWrap: {
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: 12,
      },
      dateControl: {
        height: 44,
        border: "1px solid #D8E1EE",
        borderRadius: 12,
        background: "#F8FAFC",
        padding: "0 12px",
        fontSize: 14,
        fontWeight: 700,
        color: "#0F172A",
        outline: "none",
        width: "100%",
      },

      actions: {
        display: "flex",
        gap: 12,
        justifyContent: "flex-end",
        alignItems: "center",
      },
      iconBtn: {
        height: 44,
        width: 44,
        borderRadius: 12,
        border: "1px solid #D8E1EE",
        background: "#FFFFFF",
        display: "grid",
        placeItems: "center",
        cursor: "pointer",
      },
      primaryBtn: {
        height: 44,
        padding: "0 18px",
        borderRadius: 12,
        border: "1px solid #1D4ED8",
        background: "#2563EB",
        color: "#fff",
        fontWeight: 900,
        fontSize: 14,
        cursor: "pointer",
        display: "inline-flex",
        alignItems: "center",
        gap: 10,
        boxShadow: "0 10px 20px rgba(37, 99, 235, 0.22)",
        whiteSpace: "nowrap",
      },

      css: `
        .pf-input:focus, .pf-select:focus, .pf-date:focus {
          border-color: #93C5FD;
          box-shadow: 0 0 0 4px rgba(59, 130, 246, 0.18);
          background: #FFFFFF;
        }
        .pf-select-wrap{ position: relative; }
        .pf-select-chevron{
          position:absolute; right:12px; top:50%; transform: translateY(-50%);
          width:18px; height:18px; opacity:.55; pointer-events:none;
        }
        @media (max-width: 860px){
          .pf-grid { grid-template-columns: 1fr; }
          .pf-row2 { grid-template-columns: 1fr; }
          .pf-actions { justify-content: flex-start; }
          .pf-datewrap { grid-template-columns: 1fr; }
        }
      `,
    }),
    []
  );

  return (
    <form onSubmit={submit} style={styles.card} aria-label="Lọc đơn thuốc">
      <style>{styles.css}</style>

      {/* Row 1 */}
      <div className="pf-grid" style={styles.grid}>
        {/* SEARCH QUERY */}
        <div style={styles.field}>
          <div style={styles.label}>Từ khóa</div>
          <div style={styles.inputWrap}>
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              style={styles.leftIcon}
              aria-hidden="true"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="M20 20l-3.2-3.2" />
            </svg>
            <input
              className="pf-input"
              placeholder="Tìm theo mã đơn, tên bác sĩ, hoặc tên thuốc..."
              value={f.q}
              onChange={(e) => setF({ ...f, q: e.target.value })}
              style={styles.control}
            />
          </div>
        </div>

        {/* STATUS */}
        <div style={styles.field}>
          <div style={styles.label}>Trạng thái</div>
          <div className="pf-select-wrap">
            <select
              className="pf-select"
              value={f.status}
              onChange={(e) => setF({ ...f, status: e.target.value })}
              style={styles.select}
            >
              <option value="">Tất cả trạng thái</option>
              <option value="PENDING">PENDING</option>
              <option value="PROCESSING">PROCESSING</option>
              <option value="COMPLETED">COMPLETED</option>
              <option value="CANCELLED">CANCELLED</option>
            </select>
            <svg
              className="pf-select-chevron"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <path d="M6 9l6 6 6-6" />
            </svg>
          </div>
        </div>
      </div>

      {/* Row 2 */}
      <div className="pf-row2" style={styles.row2}>
        {/* PATIENT PHONE */}
        <div style={styles.field}>
          <div style={styles.label}>Số điện thoại khách hàng</div>
          <div style={styles.inputWrap}>
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              style={styles.leftIcon}
              aria-hidden="true"
            >
              <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1A19.5 19.5 0 0 1 3.2 10.8 19.8 19.8 0 0 1 .1 2.2 2 2 0 0 1 2.1 0h3a2 2 0 0 1 2 1.7c.2 1.2.5 2.4.9 3.5a2 2 0 0 1-.5 2.1L6.2 8.6a16 16 0 0 0 9.2 9.2l1.3-1.3a2 2 0 0 1 2.1-.5c1.1.4 2.3.7 3.5.9a2 2 0 0 1 1.7 2z" />
            </svg>
            <input
              className="pf-input"
              placeholder="+84 09xx xxx xxx"
              value={f.phone}
              onChange={(e) => setF({ ...f, phone: e.target.value })}
              style={styles.control}
            />
          </div>
        </div>

        {/* DATE RANGE */}
        <div style={styles.field}>
          <div style={styles.label}>Khoảng ngày</div>
          <div className="pf-datewrap" style={styles.dateWrap}>
            <input
              className="pf-date"
              type="date"
              value={f.dateFrom}
              onChange={(e) => setF({ ...f, dateFrom: e.target.value })}
              style={styles.dateControl}
            />
            <input
              className="pf-date"
              type="date"
              value={f.dateTo}
              onChange={(e) => setF({ ...f, dateTo: e.target.value })}
              style={styles.dateControl}
            />
          </div>
        </div>

        {/* CREATED BY */}
        <div style={styles.field}>
          <div style={styles.label}>Tạo bởi</div>
          <div style={styles.inputWrap}>
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              style={styles.leftIcon}
              aria-hidden="true"
            >
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
              <circle cx="12" cy="7" r="4" />
            </svg>
            <input
              className="pf-input"
              placeholder="Tên nhân viên / ID"
              value={f.createdBy}
              onChange={(e) => setF({ ...f, createdBy: e.target.value })}
              style={styles.control}
            />
          </div>
        </div>

        {/* ACTIONS */}
        <div className="pf-actions" style={styles.actions}>
          {/* UI-only reset button (doesn't change existing behavior since it doesn't submit) */}
          <button
            type="button"
            style={styles.iconBtn}
            onClick={() =>
              setF({
                q: "",
                status: "",
                phone: "",
                dateFrom: "",
                dateTo: "",
                createdBy: "",
              })
            }
            aria-label="Đặt lại bộ lọc"
            title="Đặt lại bộ lọc"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              width="18"
              height="18"
              aria-hidden="true"
            >
              <path d="M21 12a9 9 0 1 1-3-6.7" />
              <path d="M21 3v7h-7" />
            </svg>
          </button>

          <button type="submit" style={styles.primaryBtn}>
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              width="18"
              height="18"
              aria-hidden="true"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="M20 20l-3.2-3.2" />
            </svg>
            Tìm kiếm
          </button>
        </div>
      </div>
    </form>
  );
}
