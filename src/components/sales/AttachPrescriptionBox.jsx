import React, { useState } from "react";
import { prescriptionApi } from "../../api/prescriptionApi";
import { salesApi } from "../../api/salesApi";
import "../../assets/styles/sale.css";

export default function AttachPrescriptionBox({ invoiceId, onAttached }) {
  const [q, setQ] = useState("");
  const [phone, setPhone] = useState("");
  const [status, setStatus] = useState(""); // PENDING/PROCESSING/COMPLETED/CANCELLED
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(false);

  const [err, setErr] = useState("");
  const [msg, setMsg] = useState("");

  const search = async (e) => {
    e?.preventDefault?.();
    setErr("");
    setMsg("");
    setLoading(true);
    try {
      const params = {};
      if (q) params.q = q;
      if (phone) params.phone = phone;
      if (status) params.status = status;

      const data = await prescriptionApi.list(params);
      setRows(Array.isArray(data) ? data : []);
      if (!data || data.length === 0) setMsg("Không có đơn thuốc phù hợp");
    } catch (e2) {
      setErr(e2?.response?.data?.message || e2?.message || "Tìm kiếm thất bại");
    } finally {
      setLoading(false);
    }
  };

  const attach = async (rxId) => {
    setErr("");
    setMsg("");
    try {
      await salesApi.attachPrescription(invoiceId, rxId);
      setMsg(`Đã gắn đơn thuốc #${rxId} vào hóa đơn #${invoiceId}`);
      if (typeof onAttached === "function") onAttached(rxId);
    } catch (e) {
      setErr(e?.response?.data?.message || e?.message || "Gắn đơn thuốc thất bại");
    }
  };

  const badgeStyle = (st) => {
    const s = String(st || "").toUpperCase();
    if (s === "PENDING")
      return {
        background: "#FEF9C3",
        color: "#854D0E",
        borderColor: "#FDE68A",
      };
    if (s === "PROCESSING")
      return {
        background: "#DBEAFE",
        color: "#1D4ED8",
        borderColor: "#BFDBFE",
      };
    if (s === "COMPLETED")
      return {
        background: "#DCFCE7",
        color: "#166534",
        borderColor: "#BBF7D0",
      };
    if (s === "CANCELLED")
      return {
        background: "#FEE2E2",
        color: "#991B1B",
        borderColor: "#FECACA",
      };
    return { background: "#F1F5F9", color: "#334155", borderColor: "#E2E8F0" };
  };

  const initials = (name) => {
    const parts = String(name || "")
      .trim()
      .split(/\s+/)
      .filter(Boolean);
    const a = parts[0]?.[0] || "U";
    const b = parts[1]?.[0] || parts[0]?.[1] || "S";
    return (a + b).toUpperCase();
  };

  const avatarStyle = (name) => {
    const i = initials(name);
    const c = i.charCodeAt(0) % 3;
    if (c === 0) return { background: "#E0F2FE", color: "#0369A1" };
    if (c === 1) return { background: "#DCFCE7", color: "#166534" };
    return { background: "#FCE7F3", color: "#9D174D" };
  };

  return (
    <section className="attach-rx-wrap" aria-label="Gắn đơn thuốc">
      {/* Header */}
      <div className="attach-rx-header">
        <div className="sales-flex sales-gap-10" style={{ alignItems: "center" }}>
          <span className="attach-rx-header-icon" aria-hidden="true">
            <PaperIcon />
          </span>
          <h3 className="sales-title">Gắn đơn thuốc</h3>
        </div>

        {/* UI-only close icon */}
        <button
          type="button"
          className="attach-rx-close-btn"
          aria-label="Đóng"
          title="Đóng"
        >
          <XIcon />
        </button>
      </div>

      <div className="sales-card-body">
        {/* Info banner */}
        <div className="attach-rx-info">
          <div className="sales-flex sales-gap-10" style={{ alignItems: "flex-start" }}>
            <div className="attach-rx-info-icon" aria-hidden="true">
              i
            </div>
            <div>
              <p style={{ margin: 0, fontWeight: 900, color: "#1D4ED8" }}>Sẵn sàng tìm kiếm</p>
              <p style={{ margin: "4px 0 0", color: "#1E3A8A", fontWeight: 700 }}>
                Nhập thông tin bệnh nhân hoặc mã đơn thuốc để tìm và gắn đơn thuốc.
              </p>
            </div>
          </div>

          {/* UI-only close */}
          <button
            type="button"
            style={{
              width: 32,
              height: 32,
              borderRadius: 10,
              border: "1px solid #CFE0FF",
              background: "transparent",
              color: "#1D4ED8",
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "default",
              flex: "0 0 auto",
            }}
            aria-label="Ẩn"
            title="Ẩn"
          >
            <XIcon />
          </button>
        </div>

        {/* Alerts */}
        <div style={{ marginTop: 10 }}>
          {err && <div style={{ color: "#DC2626", fontWeight: 800, marginTop: 8 }}>{err}</div>}
          {msg && <div style={{ color: "#16A34A", fontWeight: 800, marginTop: 8 }}>{msg}</div>}
        </div>

        {/* Filters */}
        <form onSubmit={search} className="attach-rx-form">
          <div className="sales-field">
            <div className="invoice-filters-label">Tìm kiếm</div>
            <div className="customer-control-wrap">
              <span className="additem-left-icon" aria-hidden="true">
                <SearchIcon />
              </span>
              <input
                placeholder="Mã, bác sĩ..."
                value={q}
                onChange={(e) => setQ(e.target.value)}
                className="sales-input"
                style={{ paddingLeft: "40px" }}
              />
            </div>
          </div>

          <div className="sales-field">
            <div className="invoice-filters-label">Số điện thoại</div>
            <div className="customer-control-wrap">
              <span className="additem-left-icon" aria-hidden="true">
                <PhoneIcon />
              </span>
              <input
                placeholder="SĐT bệnh nhân..."
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="sales-input"
                style={{ paddingLeft: "40px" }}
                inputMode="tel"
              />
            </div>
          </div>

          <div className="sales-field">
            <div className="invoice-filters-label">Trạng thái</div>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="sales-select"
            >
              <option value="">Tất cả trạng thái</option>
              <option value="PENDING">PENDING</option>
              <option value="PROCESSING">PROCESSING</option>
              <option value="COMPLETED">COMPLETED</option>
              <option value="CANCELLED">CANCELLED</option>
            </select>
          </div>

          <button
            disabled={loading}
            className="attach-rx-action-btn"
            style={loading ? { opacity: 0.7, cursor: "not-allowed" } : {}}
          >
            <SearchIconSolid />
            {loading ? "Đang tìm..." : "Tìm kiếm"}
          </button>
        </form>

        {/* Table */}
        <div className="attach-rx-table-wrap">
          <table className="attach-rx-table">
            <thead>
              <tr className="attach-rx-th-row">
                <th className="attach-rx-th">ID</th>
                <th className="attach-rx-th">MÃ</th>
                <th className="attach-rx-th">SĐT</th>
                <th className="attach-rx-th">BÁC SĨ</th>
                <th className="attach-rx-th">TRẠNG THÁI</th>
                <th className="attach-rx-th">NGÀY</th>
                <th className="attach-rx-th" style={{ textAlign: "right" }}>THAO TÁC</th>
              </tr>
            </thead>

            <tbody>
              {rows.length > 0 ? (
                rows.map((r) => (
                  <tr key={r.id} style={{ background: "#FFFFFF" }}>
                    <td className="attach-rx-td" style={{ color: "#64748B", fontWeight: 900 }}>
                      #{r.id}
                    </td>
                    <td className="attach-rx-td" style={{ fontWeight: 950 }}>
                      {r.prescriptionCode}
                    </td>
                    <td className="attach-rx-td sales-muted">
                      {r.customerPhone}
                    </td>

                    <td className="attach-rx-td">
                      <div className="sales-flex sales-gap-12" style={{ alignItems: "center" }}>
                        <span
                          style={{
                            width: 28,
                            height: 28,
                            borderRadius: 999,
                            display: "inline-flex",
                            alignItems: "center",
                            justifyContent: "center",
                            fontSize: 12,
                            fontWeight: 950,
                            border: "1px solid rgba(15,23,42,0.06)",
                            ...avatarStyle(r.doctorName),
                          }}
                        >
                          {initials(r.doctorName)}
                        </span>
                        <span>{r.doctorName}</span>
                      </div>
                    </td>

                    <td className="attach-rx-td">
                      <span className="sales-badge" style={badgeStyle(r.status)}>
                        {String(r.status || "").toUpperCase()}
                      </span>
                    </td>

                    <td className="attach-rx-td sales-muted">
                      {r.prescriptionDate}
                    </td>

                    <td className="attach-rx-td" style={{ textAlign: "right" }}>
                      <button
                        type="button"
                        onClick={() => attach(r.id)}
                        className="attach-rx-attach-btn"
                        aria-label="Gắn đơn thuốc"
                        title="Gắn đơn thuốc"
                      >
                        <LinkIcon />
                        Gắn
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={7} style={{ padding: "40px 16px", textAlign: "center", color: "#64748B", fontWeight: 800 }}>
                    <div style={{
                      width: 64,
                      height: 64,
                      borderRadius: 999,
                      background: "#F1F5F9",
                      border: "1px solid #E2E8F0",
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                      marginBottom: 10,
                      color: "#94A3B8",
                    }} aria-hidden="true">
                      <EmptyIcon />
                    </div>
                    <div>Chưa có dữ liệu. Nhập bộ lọc rồi bấm Tìm kiếm.</div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Footer */}
      <div className="attach-rx-footer">
        <div style={{ color: "#64748B", fontWeight: 800, fontSize: 13 }}>
          Hiển thị {rows.length} kết quả
        </div>

        {/* UI-only pager icons */}
        <div className="sales-flex sales-gap-10" style={{ alignItems: "center", color: "#64748B" }} aria-label="Phân trang">
          <button type="button" style={{
            width: 34,
            height: 34,
            borderRadius: 10,
            border: "1px solid #E2E8F0",
            background: "#FFFFFF",
            color: "#64748B",
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "default",
          }} aria-label="Trang trước">
            <ChevronLeft />
          </button>
          <button type="button" style={{
            width: 34,
            height: 34,
            borderRadius: 10,
            border: "1px solid #E2E8F0",
            background: "#FFFFFF",
            color: "#64748B",
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "default",
          }} aria-label="Trang sau">
            <ChevronRight />
          </button>
        </div>
      </div>
    </section>
  );
}

/* ===== Icons (UI-only) ===== */
function PaperIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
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

function XIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M18 6 6 18M6 6l12 12"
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

function SearchIconSolid() {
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
      <path
        d="M10.5 6.8a.9.9 0 0 1 .9.9"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M8 2h8a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Z"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path
        d="M11 19h2"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function LinkIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M10 13a5 5 0 0 0 7.1 0l2.1-2.1a5 5 0 0 0-7.1-7.1L11 4.9"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M14 11a5 5 0 0 0-7.1 0L4.8 13.1a5 5 0 0 0 7.1 7.1L13 19.1"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function EmptyIcon() {
  return (
    <svg
      width="28"
      height="28"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M4 6h10M4 12h10M4 18h7"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M19 19l-3-3"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M16.5 10.5a4 4 0 1 0 0 8 4 4 0 0 0 0-8Z"
        stroke="currentColor"
        strokeWidth="2"
      />
    </svg>
  );
}

function ChevronLeft() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M15 6 9 12l6 6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ChevronRight() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="m9 6 6 6-6 6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
