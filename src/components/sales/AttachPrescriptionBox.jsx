import React, { useMemo, useState } from "react";
import { prescriptionApi } from "../../api/prescriptionApi";
import { salesApi } from "../../api/salesApi";

export default function AttachPrescriptionBox({ invoiceId, onAttached }) {
  const [q, setQ] = useState("");
  const [phone, setPhone] = useState("");
  const [status, setStatus] = useState(""); // PENDING/PROCESSING/COMPLETED/CANCELLED
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(false);

  const [err, setErr] = useState("");
  const [msg, setMsg] = useState("");

  const styles = useMemo(
    () => ({
      wrap: {
        border: "1px solid #E6EDF7",
        background: "#FFFFFF",
        borderRadius: 14,
        boxShadow: "0 10px 28px rgba(15, 23, 42, 0.06)",
        overflow: "hidden",
        marginTop: 14,
        fontFamily: "system-ui",
      },

      header: {
        padding: "14px 16px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 12,
        borderBottom: "1px solid #EEF2F6",
      },
      headerLeft: { display: "flex", alignItems: "center", gap: 10 },
      headerIcon: {
        width: 34,
        height: 34,
        borderRadius: 12,
        background: "#EEF5FF",
        color: "#1D4ED8",
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        flex: "0 0 auto",
      },
      title: {
        margin: 0,
        fontSize: 16,
        fontWeight: 950,
        letterSpacing: "-0.01em",
        color: "#0F172A",
      },
      closeBtn: {
        width: 34,
        height: 34,
        borderRadius: 10,
        border: "1px solid #E2E8F0",
        background: "#FFFFFF",
        color: "#64748B",
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        cursor: "default", // UI only
      },

      body: { padding: "14px 16px 16px" },

      info: {
        border: "1px solid #CFE0FF",
        background: "#EEF5FF",
        borderRadius: 12,
        padding: 14,
        display: "flex",
        alignItems: "flex-start",
        justifyContent: "space-between",
        gap: 12,
      },
      infoLeft: { display: "flex", gap: 10, alignItems: "flex-start" },
      infoIcon: {
        width: 28,
        height: 28,
        borderRadius: 999,
        background: "#2563EB",
        color: "#FFFFFF",
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        flex: "0 0 auto",
        marginTop: 2,
        fontWeight: 900,
      },
      infoTitle: { margin: 0, fontWeight: 900, color: "#1D4ED8" },
      infoText: { margin: "4px 0 0", color: "#1E3A8A", fontWeight: 700 },
      infoClose: {
        width: 32,
        height: 32,
        borderRadius: 10,
        border: "1px solid #CFE0FF",
        background: "transparent",
        color: "#1D4ED8",
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        cursor: "default", // UI only
        flex: "0 0 auto",
      },

      alerts: { marginTop: 10 },
      err: { color: "#DC2626", fontWeight: 800, marginTop: 8 },
      ok: { color: "#16A34A", fontWeight: 800, marginTop: 8 },

      form: {
        marginTop: 14,
        display: "grid",
        gridTemplateColumns: "1.4fr 1fr 0.9fr auto",
        gap: 12,
        alignItems: "end",
      },
      field: { display: "grid", gap: 8 },
      label: { fontSize: 12, fontWeight: 950, color: "#334155" },

      controlWrap: { position: "relative" },
      leftIcon: {
        position: "absolute",
        left: 12,
        top: "50%",
        transform: "translateY(-50%)",
        color: "#94A3B8",
        width: 18,
        height: 18,
        pointerEvents: "none",
      },
      input: {
        height: 44,
        width: "100%",
        borderRadius: 12,
        border: "1px solid #CBD5E1",
        outline: "none",
        padding: "0 12px 0 40px",
        fontSize: 14.5,
        color: "#0F172A",
        background: "#FFFFFF",
      },
      select: {
        height: 44,
        width: "100%",
        borderRadius: 12,
        border: "1px solid #CBD5E1",
        outline: "none",
        padding: "0 36px 0 12px",
        fontSize: 14.5,
        color: "#0F172A",
        background: "#FFFFFF",
      },
      actionBtn: {
        height: 44,
        padding: "0 18px",
        borderRadius: 12,
        border: "1px solid #1D4ED8",
        background: "#2563EB",
        color: "#FFFFFF",
        fontWeight: 900,
        display: "inline-flex",
        alignItems: "center",
        gap: 10,
        cursor: "pointer",
        boxShadow: "0 10px 22px rgba(37, 99, 235, 0.2)",
        whiteSpace: "nowrap",
      },
      actionBtnDisabled: {
        opacity: 0.7,
        cursor: "not-allowed",
      },

      tableWrap: {
        marginTop: 14,
        border: "1px solid #E6EDF7",
        borderRadius: 12,
        overflow: "hidden",
      },
      table: { width: "100%", borderCollapse: "collapse" },
      thRow: { background: "#F8FAFC" },
      th: {
        padding: "12px 12px",
        fontSize: 12,
        letterSpacing: "0.08em",
        textTransform: "uppercase",
        color: "#64748B",
        fontWeight: 950,
        borderBottom: "1px solid #EEF2F6",
      },
      td: {
        padding: "12px 12px",
        borderBottom: "1px solid #EEF2F6",
        color: "#0F172A",
        fontWeight: 750,
        verticalAlign: "middle",
      },
      tdMuted: { color: "#64748B", fontWeight: 800 },
      row: { background: "#FFFFFF" },

      idCell: { color: "#64748B", fontWeight: 900 },
      codeCell: { fontWeight: 950 },

      doctorCell: { display: "flex", alignItems: "center", gap: 10 },
      avatar: {
        width: 28,
        height: 28,
        borderRadius: 999,
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: 12,
        fontWeight: 950,
        border: "1px solid rgba(15,23,42,0.06)",
      },

      badge: {
        display: "inline-flex",
        alignItems: "center",
        padding: "5px 10px",
        borderRadius: 999,
        fontSize: 12,
        fontWeight: 950,
        border: "1px solid",
        whiteSpace: "nowrap",
      },

      attachBtn: {
        height: 34,
        padding: "0 14px",
        borderRadius: 10,
        border: "1px solid #2563EB",
        background: "#FFFFFF",
        color: "#1D4ED8",
        fontWeight: 900,
        display: "inline-flex",
        alignItems: "center",
        gap: 8,
        cursor: "pointer",
        whiteSpace: "nowrap",
      },
      attachedBtn: {
        height: 34,
        padding: "0 14px",
        borderRadius: 10,
        border: "1px solid #E2E8F0",
        background: "#F8FAFC",
        color: "#94A3B8",
        fontWeight: 900,
        display: "inline-flex",
        alignItems: "center",
        gap: 8,
        cursor: "not-allowed",
        whiteSpace: "nowrap",
      },

      empty: {
        padding: "40px 16px",
        textAlign: "center",
        color: "#64748B",
        fontWeight: 800,
      },
      emptyIconWrap: {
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
      },

      footer: {
        padding: "12px 16px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        borderTop: "1px solid #EEF2F6",
        background: "#FFFFFF",
      },
      footerText: { color: "#64748B", fontWeight: 800, fontSize: 13 },
      pager: {
        display: "flex",
        alignItems: "center",
        gap: 8,
        color: "#64748B",
      },
      pagerBtn: {
        width: 34,
        height: 34,
        borderRadius: 10,
        border: "1px solid #E2E8F0",
        background: "#FFFFFF",
        color: "#64748B",
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        cursor: "default", // UI only
      },

      // responsive-ish
      formMd: {
        "@media(maxWidth: 900px)": {},
      },
    }),
    []
  );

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
    // deterministic-ish by first char
    const c = i.charCodeAt(0) % 3;
    if (c === 0) return { background: "#E0F2FE", color: "#0369A1" }; // blue
    if (c === 1) return { background: "#DCFCE7", color: "#166534" }; // green
    return { background: "#FCE7F3", color: "#9D174D" }; // pink
  };

  return (
    <section style={styles.wrap} aria-label="Gắn đơn thuốc">
      {/* Header */}
      <div style={styles.header}>
        <div style={styles.headerLeft}>
          <span style={styles.headerIcon} aria-hidden="true">
            <PaperIcon />
          </span>
          <h3 style={styles.title}>Gắn đơn thuốc</h3>
        </div>

        {/* UI-only close icon */}
        <button
          type="button"
          style={styles.closeBtn}
          aria-label="Đóng"
          title="Đóng"
        >
          <XIcon />
        </button>
      </div>

      <div style={styles.body}>
        {/* Info banner */}
        <div style={styles.info}>
          <div style={styles.infoLeft}>
            <div style={styles.infoIcon} aria-hidden="true">
              i
            </div>
            <div>
              <p style={styles.infoTitle}>Sẵn sàng tìm kiếm</p>
              <p style={styles.infoText}>
                Nhập thông tin bệnh nhân hoặc mã đơn thuốc để tìm và gắn đơn thuốc.
              </p>
            </div>
          </div>

          {/* UI-only close */}
          <button
            type="button"
            style={styles.infoClose}
            aria-label="Ẩn"
            title="Ẩn"
          >
            <XIcon />
          </button>
        </div>

        {/* Alerts (keep existing text/behavior) */}
        <div style={styles.alerts}>
          {err && <div style={styles.err}>{err}</div>}
          {msg && <div style={styles.ok}>{msg}</div>}
        </div>

        {/* Filters */}
        <form onSubmit={search} style={styles.form}>
          <div style={styles.field}>
            <div style={styles.label}>Tìm kiếm</div>
            <div style={styles.controlWrap}>
              <span style={styles.leftIcon} aria-hidden="true">
                <SearchIcon />
              </span>
              <input
                placeholder="Mã, bác sĩ..."
                value={q}
                onChange={(e) => setQ(e.target.value)}
                style={styles.input}
              />
            </div>
          </div>

          <div style={styles.field}>
            <div style={styles.label}>Số điện thoại</div>
            <div style={styles.controlWrap}>
              <span style={styles.leftIcon} aria-hidden="true">
                <PhoneIcon />
              </span>
              <input
                placeholder="SĐT bệnh nhân..."
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                style={styles.input}
                inputMode="tel"
              />
            </div>
          </div>

          <div style={styles.field}>
            <div style={styles.label}>Trạng thái</div>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              style={styles.select}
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
            style={{
              ...styles.actionBtn,
              ...(loading ? styles.actionBtnDisabled : null),
            }}
          >
            <SearchIconSolid />
            {loading ? "Đang tìm..." : "Tìm kiếm"}
          </button>
        </form>

        {/* Table */}
        <div style={styles.tableWrap}>
          <table style={styles.table}>
            <thead>
              <tr style={styles.thRow}>
                <th style={styles.th}>ID</th>
                <th style={styles.th}>MÃ</th>
                <th style={styles.th}>SĐT</th>
                <th style={styles.th}>BÁC SĨ</th>
                <th style={styles.th}>TRẠNG THÁI</th>
                <th style={styles.th}>NGÀY</th>
                <th style={{ ...styles.th, textAlign: "right" }}>THAO TÁC</th>
              </tr>
            </thead>

            <tbody>
              {rows.length > 0 ? (
                rows.map((r) => (
                  <tr key={r.id} style={styles.row}>
                    <td style={{ ...styles.td, ...styles.idCell }}>#{r.id}</td>
                    <td style={{ ...styles.td, ...styles.codeCell }}>
                      {r.prescriptionCode}
                    </td>
                    <td style={{ ...styles.td, ...styles.tdMuted }}>
                      {r.customerPhone}
                    </td>

                    <td style={styles.td}>
                      <div style={styles.doctorCell}>
                        <span
                          style={{
                            ...styles.avatar,
                            ...avatarStyle(r.doctorName),
                          }}
                        >
                          {initials(r.doctorName)}
                        </span>
                        <span>{r.doctorName}</span>
                      </div>
                    </td>

                    <td style={styles.td}>
                      <span style={{ ...styles.badge, ...badgeStyle(r.status) }}>
                        {String(r.status || "").toUpperCase()}
                      </span>
                    </td>

                    <td style={{ ...styles.td, ...styles.tdMuted }}>
                      {r.prescriptionDate}
                    </td>

                    <td style={{ ...styles.td, textAlign: "right" }}>
                      <button
                        type="button"
                        onClick={() => attach(r.id)}
                        style={styles.attachBtn}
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
                  <td colSpan={7} style={styles.empty}>
                    <div style={styles.emptyIconWrap} aria-hidden="true">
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
      <div style={styles.footer}>
        <div style={styles.footerText}>Hiển thị {rows.length} kết quả</div>

        {/* UI-only pager icons */}
        <div style={styles.pager} aria-label="Phân trang">
          <button type="button" style={styles.pagerBtn} aria-label="Trang trước">
            <ChevronLeft />
          </button>
          <button type="button" style={styles.pagerBtn} aria-label="Trang sau">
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
