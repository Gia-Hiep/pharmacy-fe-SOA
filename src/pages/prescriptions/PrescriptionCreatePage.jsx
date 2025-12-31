import React, { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { prescriptionApi } from "../../api/prescriptionApi";

export default function PrescriptionCreatePage() {
  const nav = useNavigate();
  const [form, setForm] = useState(() => ({
    prescriptionCode: `rx_${Date.now()}`,
    customerPhone: "",
    doctorName: "",
    diagnosis: "",
    prescriptionDate: new Date().toISOString().slice(0, 10), // yyyy-mm-dd
    notes: "",
  }));
  const [err, setErr] = useState("");
  const [msg, setMsg] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    setErr("");
    setMsg("");
    try {
      const created = await prescriptionApi.create(form);
      setMsg("Tạo đơn thuốc thành công");
      nav(`/prescriptions/${created.id}`);
    } catch (e) {
      setErr(e?.response?.data?.message || e?.message || "Tạo thất bại");
    }
  };

  const s = useMemo(
    () => ({
      page: {
        fontFamily: "system-ui",
        background: "#F6F8FC",
        minHeight: "calc(100vh - 60px)",
        padding: "22px 18px 46px",
      },
      container: { maxWidth: 1120, margin: "0 auto" },

      breadcrumb: {
        display: "flex",
        alignItems: "center",
        gap: 10,
        color: "#64748B",
        fontWeight: 700,
        marginTop: 6,
        marginBottom: 14,
      },
      crumbLink: { color: "#2563EB", textDecoration: "none", fontWeight: 900 },
      crumbSep: { color: "#CBD5E1" },

      title: {
        margin: 0,
        fontSize: 44,
        lineHeight: 1.05,
        letterSpacing: "-0.02em",
        color: "#0F172A",
      },
      subtitle: {
        marginTop: 8,
        marginBottom: 0,
        color: "#64748B",
        fontSize: 16,
        fontWeight: 600,
      },

      banner: {
        marginTop: 22,
        borderRadius: 14,
        border: "1px solid #BBF7D0",
        background: "#ECFDF5",
        padding: "16px 18px",
        display: "flex",
        alignItems: "center",
        gap: 14,
      },
      bannerIconWrap: {
        width: 40,
        height: 40,
        borderRadius: 999,
        background: "#D1FAE5",
        display: "grid",
        placeItems: "center",
        flex: "0 0 auto",
      },
      bannerTitle: { fontWeight: 900, color: "#0F172A", marginBottom: 2 },
      bannerText: { color: "#1D4ED8", fontWeight: 700 },

      formWrap: {
        marginTop: 26,
        display: "flex",
        justifyContent: "center",
      },
      card: {
        width: "100%",
        maxWidth: 760,
        background: "#fff",
        border: "1px solid #E6ECF5",
        borderRadius: 16,
        boxShadow: "0 12px 30px rgba(15, 23, 42, 0.08)",
        overflow: "hidden",
      },
      cardBody: { padding: 26 },

      grid2: {
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: 18,
      },
      colSpan2: { gridColumn: "1 / -1" },

      label: {
        display: "block",
        fontSize: 12,
        letterSpacing: "0.08em",
        textTransform: "uppercase",
        color: "#1E3A8A",
        fontWeight: 900,
        marginBottom: 8,
      },
      req: { color: "#EF4444", marginLeft: 4 },

      field: {
        position: "relative",
      },
      input: {
        width: "100%",
        height: 44,
        borderRadius: 12,
        border: "1px solid #E2E8F0",
        background: "#F1F5F9",
        padding: "0 14px 0 44px",
        outline: "none",
        fontSize: 14,
        fontWeight: 700,
        color: "#0F172A",
      },
      inputPlain: {
        width: "100%",
        height: 44,
        borderRadius: 12,
        border: "1px solid #E2E8F0",
        background: "#F1F5F9",
        padding: "0 14px",
        outline: "none",
        fontSize: 14,
        fontWeight: 700,
        color: "#0F172A",
      },
      textarea: {
        width: "100%",
        minHeight: 110,
        borderRadius: 12,
        border: "1px solid #E2E8F0",
        background: "#F1F5F9",
        padding: "12px 14px",
        outline: "none",
        fontSize: 14,
        fontWeight: 700,
        color: "#0F172A",
        resize: "vertical",
      },
      icon: {
        position: "absolute",
        left: 14,
        top: "50%",
        transform: "translateY(-50%)",
        width: 18,
        height: 18,
        color: "#64748B",
        pointerEvents: "none",
      },

      divider: {
        margin: "18px 0",
        height: 1,
        background: "#EEF2F7",
      },

      sectionTitle: {
        display: "flex",
        alignItems: "center",
        gap: 10,
        fontWeight: 900,
        color: "#0F172A",
        marginBottom: 12,
      },
      sectionIcon: {
        width: 22,
        height: 22,
        color: "#2563EB",
      },

      footer: {
        display: "flex",
        justifyContent: "flex-end",
        alignItems: "center",
        gap: 12,
        padding: "18px 26px 22px",
        borderTop: "1px solid #EEF2F7",
        background: "#fff",
      },
      cancelLink: {
        color: "#2563EB",
        textDecoration: "none",
        fontWeight: 900,
        padding: "10px 12px",
        borderRadius: 12,
      },
      primaryBtn: {
        display: "inline-flex",
        alignItems: "center",
        gap: 10,
        padding: "12px 18px",
        borderRadius: 12,
        border: "1px solid #1D4ED8",
        background: "#2563EB",
        color: "#fff",
        fontWeight: 900,
        cursor: "pointer",
        boxShadow: "0 12px 24px rgba(37, 99, 235, 0.22)",
        whiteSpace: "nowrap",
      },

      // messages
      errBox: {
        marginTop: 14,
        borderRadius: 12,
        border: "1px solid #FCA5A5",
        background: "#FEF2F2",
        color: "#B91C1C",
        padding: "12px 14px",
        fontWeight: 800,
      },
      okBox: {
        marginTop: 14,
        borderRadius: 12,
        border: "1px solid #BBF7D0",
        background: "#ECFDF5",
        color: "#166534",
        padding: "12px 14px",
        fontWeight: 800,
      },

      css: `
        .ps-input:focus, .ps-textarea:focus {
          box-shadow: 0 0 0 4px rgba(59,130,246,.18);
          border-color: #93C5FD !important;
        }
        @media (max-width: 860px){
          .ps-grid2 { grid-template-columns: 1fr !important; }
          .ps-title { font-size: 34px !important; }
        }
      `,
    }),
    []
  );

  return (
    <div style={s.page}>
      <style>{s.css}</style>

      <div style={s.container}>
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" style={s.breadcrumb}>
          <Link to="/" style={s.crumbLink}>
            Trang chủ
          </Link>
          <span style={s.crumbSep}>/</span>
          <Link to="/prescriptions" style={s.crumbLink}>
            Đơn thuốc
          </Link>
          <span style={s.crumbSep}>/</span>
          <span style={{ color: "#0F172A", fontWeight: 900 }}>Tạo mới</span>
        </nav>

        {/* Header */}
        <h1 className="ps-title" style={s.title}>
          Tạo đơn thuốc mới
        </h1>
        <p style={s.subtitle}>
          Nhập thông tin bên dưới để tạo hồ sơ đơn thuốc mới cho bệnh nhân.
        </p>

        {/* Top success/info banner (visual like reference) */}
        <div style={s.banner} aria-label="System status">
          <div style={s.bannerIconWrap} aria-hidden="true">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="#16A34A"
              strokeWidth="2.5"
              width="20"
              height="20"
            >
              <path d="M20 6 9 17l-5-5" />
            </svg>
          </div>
          <div style={{ minWidth: 0 }}>
            <div style={s.bannerTitle}>Hệ thống sẵn sàng</div>
            <div style={s.bannerText}>
              Đã kết nối cơ sở dữ liệu. Sẵn sàng xử lý các mục nhập mới.
            </div>
          </div>
        </div>

        {/* Messages from actions (keep logic) */}
        {err && <div style={s.errBox}>{err}</div>}
        {msg && <div style={s.okBox}>{msg}</div>}

        {/* Form card */}
        <div style={s.formWrap}>
          <div style={s.card}>
            <form onSubmit={submit}>
              <div style={s.cardBody}>
                <div className="ps-grid2" style={s.grid2}>
                  {/* Prescription Code */}
                  <div style={s.field}>
                    <label style={s.label}>Mã đơn thuốc</label>
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      style={s.icon}
                      aria-hidden="true"
                    >
                      <path d="M4 7h16M4 12h10M4 17h16" />
                      <path d="M15 3v6M9 3v6" />
                    </svg>
                    <input
                      className="ps-input"
                      placeholder="RX-2024-8921"
                      value={form.prescriptionCode}
                      onChange={(e) =>
                        setForm({ ...form, prescriptionCode: e.target.value })
                      }
                      style={s.input}
                    />
                  </div>

                  {/* Date */}
                  <div style={s.field}>
                    <label style={s.label}>Ngày tạo</label>
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      style={s.icon}
                      aria-hidden="true"
                    >
                      <path d="M8 2v4M16 2v4" />
                      <path d="M3 10h18" />
                      <path d="M5 6h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z" />
                    </svg>
                    <input
                      className="ps-input"
                      type="date"
                      value={form.prescriptionDate}
                      onChange={(e) =>
                        setForm({ ...form, prescriptionDate: e.target.value })
                      }
                      style={s.input}
                    />
                  </div>

                  {/* Customer Phone */}
                  <div style={{ ...s.field, ...s.colSpan2 }}>
                    <label style={s.label}>
                      Số điện thoại khách hàng<span style={s.req}>*</span>
                    </label>
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      style={s.icon}
                      aria-hidden="true"
                    >
                      <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.3 1.8.6 2.6a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.5-1.2a2 2 0 0 1 2.1-.5c.8.3 1.7.5 2.6.6A2 2 0 0 1 22 16.9z" />
                    </svg>
                    <input
                      className="ps-input"
                      placeholder="Nhập số điện thoại khách hàng"
                      value={form.customerPhone}
                      onChange={(e) =>
                        setForm({ ...form, customerPhone: e.target.value })
                      }
                      style={s.input}
                    />
                  </div>
                </div>

                <div style={s.divider} />

                {/* Clinical Information */}
                <div style={s.sectionTitle}>
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    style={s.sectionIcon}
                    aria-hidden="true"
                  >
                    <path d="M4 10h4l2-6 4 16 2-10h4" />
                    <path d="M8 21h8" />
                  </svg>
                  Thông tin lâm sàng
                </div>

                <div className="ps-grid2" style={s.grid2}>
                  {/* Doctor */}
                  <div>
                    <label style={s.label}>Tên bác sĩ</label>
                    <input
                      className="ps-input"
                      placeholder="Tên bác sĩ"
                      value={form.doctorName}
                      onChange={(e) =>
                        setForm({ ...form, doctorName: e.target.value })
                      }
                      style={s.inputPlain}
                    />
                  </div>

                  {/* Diagnosis */}
                  <div>
                    <label style={s.label}>Chẩn đoán</label>
                    <input
                      className="ps-input"
                      placeholder="Chẩn đoán chính"
                      value={form.diagnosis}
                      onChange={(e) =>
                        setForm({ ...form, diagnosis: e.target.value })
                      }
                      style={s.inputPlain}
                    />
                  </div>

                  {/* Notes */}
                  <div style={s.colSpan2}>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "baseline",
                        justifyContent: "space-between",
                        gap: 12,
                      }}
                    >
                      <label style={s.label}>Ghi chú</label>
                      <span
                        style={{
                          color: "#1D4ED8",
                          fontWeight: 800,
                          fontSize: 13,
                        }}
                      >
                        Ghi chú thêm (nếu có)
                      </span>
                    </div>
                    <textarea
                      className="ps-textarea"
                      placeholder="Thêm hướng dẫn hoặc ghi chú tại đây..."
                      value={form.notes}
                      onChange={(e) =>
                        setForm({ ...form, notes: e.target.value })
                      }
                      style={s.textarea}
                    />
                  </div>
                </div>
              </div>

              {/* Footer actions */}
              <div style={s.footer}>
                <Link to="/prescriptions" style={s.cancelLink}>
                  Hủy bỏ
                </Link>

                <button type="submit" style={s.primaryBtn}>
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    width="18"
                    height="18"
                    aria-hidden="true"
                  >
                    <path d="M12 5v14M5 12h14" />
                  </svg>
                  Tạo đơn thuốc
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
