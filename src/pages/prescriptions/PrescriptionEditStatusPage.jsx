import React, { useEffect, useState, useMemo } from "react";
import { Link, useParams } from "react-router-dom";
import { prescriptionApi } from "../../api/prescriptionApi";

export default function PrescriptionEditStatusPage() {
  const { id } = useParams();
  const rxId = Number(id);

  const [rx, setRx] = useState(null);
  const [status, setStatus] = useState("PENDING");
  const [err, setErr] = useState("");
  const [msg, setMsg] = useState("");

  useEffect(() => {
    prescriptionApi
      .get(rxId)
      .then((d) => {
        setRx(d);
        setStatus(d?.status || "PENDING");
      })
      .catch(() => {});
  }, [rxId]);

  const submit = async (e) => {
    e.preventDefault();
    setErr("");
    setMsg("");
    try {
      const updated = await prescriptionApi.updateStatus(rxId, status);
      setRx(updated);
      setMsg("Cập nhật trạng thái thành công");
    } catch (e) {
      setErr(e?.response?.data?.message || e?.message || "Cập nhật thất bại");
    }
  };

  const styles = useMemo(
    () => ({
      page: {
        fontFamily: "system-ui",
        background: "#F6F8FC",
        minHeight: "calc(100vh - 60px)",
        padding: "22px 18px 48px",
      },
      container: { maxWidth: 980, margin: "0 auto" },

      backLink: {
        display: "inline-flex",
        alignItems: "center",
        gap: 8,
        color: "#2563EB",
        fontWeight: 900,
        textDecoration: "none",
        marginTop: 6,
      },

      titleWrap: { marginTop: 12 },
      title: {
        margin: 0,
        fontSize: 42,
        lineHeight: 1.05,
        letterSpacing: "-0.02em",
        color: "#0F172A",
      },
      subtitle: {
        margin: "8px 0 0",
        color: "#64748B",
        fontWeight: 700,
      },

      toast: {
        marginTop: 18,
        borderRadius: 12,
        padding: "14px 16px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 12,
        border: "1px solid #BBF7D0",
        background: "#ECFDF5",
        color: "#166534",
      },
      toastLeft: {
        display: "flex",
        alignItems: "center",
        gap: 12,
        minWidth: 0,
      },
      toastIcon: {
        width: 34,
        height: 34,
        borderRadius: 999,
        background: "#D1FAE5",
        display: "grid",
        placeItems: "center",
        flex: "0 0 auto",
      },
      toastTitle: { fontWeight: 900, color: "#0F172A", marginBottom: 2 },
      toastSub: { fontWeight: 700, color: "#166534" },
      toastX: {
        border: "none",
        background: "transparent",
        cursor: "pointer",
        padding: 6,
        borderRadius: 10,
        color: "#166534",
      },

      errBox: {
        marginTop: 18,
        borderRadius: 12,
        border: "1px solid #FCA5A5",
        background: "#FEF2F2",
        color: "#B91C1C",
        padding: "12px 14px",
        fontWeight: 800,
      },

      card: {
        marginTop: 16,
        background: "#fff",
        border: "1px solid #E6ECF5",
        borderRadius: 16,
        boxShadow: "0 12px 30px rgba(15, 23, 42, 0.06)",
        overflow: "hidden",
      },
      cardHeader: {
        padding: "16px 18px",
        borderBottom: "1px solid #EEF2F7",
        fontWeight: 900,
        color: "#0F172A",
      },
      cardBody: { padding: 18 },

      infoRow: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        gap: 16,
        flexWrap: "wrap",
      },
      label: {
        fontSize: 12,
        letterSpacing: "0.10em",
        textTransform: "uppercase",
        color: "#64748B",
        fontWeight: 900,
        marginBottom: 6,
      },
      code: {
        display: "inline-flex",
        alignItems: "center",
        gap: 10,
        fontWeight: 1000,
        color: "#0F172A",
        fontSize: 22,
      },
      codeIcon: {
        width: 28,
        height: 28,
        borderRadius: 10,
        background: "#F1F5F9",
        display: "grid",
        placeItems: "center",
        color: "#64748B",
      },

      pill: (kind) => {
        const base = {
          display: "inline-flex",
          alignItems: "center",
          gap: 8,
          height: 26,
          padding: "0 12px",
          borderRadius: 999,
          fontSize: 12,
          fontWeight: 1000,
          letterSpacing: "0.02em",
          textTransform: "uppercase",
          border: "1px solid #E2E8F0",
          background: "#F8FAFC",
          color: "#334155",
        };

        if (kind === "PROCESSING") {
          return {
            ...base,
            border: "1px solid #BFDBFE",
            background: "#EFF6FF",
            color: "#1D4ED8",
          };
        }
        if (kind === "COMPLETED") {
          return {
            ...base,
            border: "1px solid #BBF7D0",
            background: "#ECFDF5",
            color: "#166534",
          };
        }
        if (kind === "CANCELLED") {
          return {
            ...base,
            border: "1px solid #FECACA",
            background: "#FEF2F2",
            color: "#B91C1C",
          };
        }
        if (kind === "PENDING") {
          return {
            ...base,
            border: "1px solid #E2E8F0",
            background: "#F8FAFC",
            color: "#0F172A",
          };
        }
        return base;
      },

      assignedRow: {
        marginTop: 14,
        paddingTop: 14,
        borderTop: "1px solid #F1F5F9",
        color: "#64748B",
        display: "flex",
        alignItems: "center",
        gap: 10,
        fontWeight: 800,
      },

      formGrid: {
        display: "grid",
        gridTemplateColumns: "1fr 220px",
        gap: 14,
        alignItems: "end",
      },
      select: {
        width: "100%",
        height: 42,
        borderRadius: 10,
        border: "1px solid #D8E2F0",
        padding: "0 12px",
        outline: "none",
        background: "#fff",
        fontWeight: 800,
        color: "#0F172A",
      },
      hint: {
        display: "flex",
        alignItems: "center",
        gap: 10,
        marginTop: 10,
        color: "#64748B",
        fontWeight: 700,
      },
      textarea: {
        width: "100%",
        minHeight: 92,
        borderRadius: 12,
        border: "1px solid #D8E2F0",
        padding: 12,
        outline: "none",
        resize: "vertical",
        fontFamily: "inherit",
      },

      footer: {
        marginTop: 18,
        display: "flex",
        justifyContent: "flex-end",
        gap: 12,
      },
      btnGhost: {
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        height: 40,
        padding: "0 16px",
        borderRadius: 12,
        border: "1px solid #E2E8F0",
        background: "#fff",
        color: "#0F172A",
        fontWeight: 900,
        textDecoration: "none",
      },
      btnPrimary: {
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        height: 40,
        padding: "0 18px",
        borderRadius: 12,
        border: "1px solid #1D4ED8",
        background: "#2563EB",
        color: "#fff",
        fontWeight: 900,
        boxShadow: "0 12px 24px rgba(37, 99, 235, 0.18)",
        cursor: "pointer",
      },

      css: `
        @media (max-width: 720px){
          .rx-title{ font-size: 34px !important; }
          .rx-form-grid{ grid-template-columns: 1fr !important; }
          .rx-footer{ justify-content: flex-start !important; flex-wrap: wrap; }
        }
      `,
    }),
    []
  );

  return (
    <div style={styles.page}>
      <style>{styles.css}</style>

      <div style={styles.container}>
        <Link to={`/prescriptions/${rxId}`} style={styles.backLink}>
          <span aria-hidden="true">←</span> Quay lại chi tiết
        </Link>

        <div style={styles.titleWrap}>
          <h1 className="rx-title" style={styles.title}>
            Cập nhật trạng thái đơn thuốc
          </h1>
          <p style={styles.subtitle}>
            Quản lý trạng thái vòng đời của đơn thuốc.
          </p>
        </div>

        {/* Success banner like reference (dismiss is UI-only) */}
        {msg && (
          <div style={styles.toast} role="status" aria-live="polite">
            <div style={styles.toastLeft}>
              <div style={styles.toastIcon} aria-hidden="true">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#16A34A"
                  strokeWidth="2.5"
                  width="18"
                  height="18"
                >
                  <path d="M20 6 9 17l-5-5" />
                </svg>
              </div>
              <div style={{ minWidth: 0 }}>
                <div style={styles.toastTitle}>Hệ thống sẵn sàng</div>
                <div style={styles.toastSub}>
                  Hệ thống đang hoạt động và sẵn sàng cập nhật.
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setMsg("")}
              aria-label="Dismiss"
              style={styles.toastX}
              title="Dismiss"
            >
              <svg
                viewBox="0 0 24 24"
                width="18"
                height="18"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
              >
                <path d="M18 6 6 18M6 6l12 12" />
              </svg>
            </button>
          </div>
        )}

        {err && <div style={styles.errBox}>{err}</div>}

        {/* Current Information */}
        <section style={styles.card} aria-label="Current Information">
          <div style={styles.cardHeader}>Thông tin hiện tại</div>

          <div style={styles.cardBody}>
            <div style={styles.infoRow}>
              <div>
                <div style={styles.label}>Mã đơn thuốc</div>
                <div style={styles.code}>
                  <span style={styles.codeIcon} aria-hidden="true">
                    <svg
                      viewBox="0 0 24 24"
                      width="16"
                      height="16"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                      <path d="M14 2v6h6" />
                      <path d="M8 13h8M8 17h8M8 9h2" />
                    </svg>
                  </span>
                  {rx?.prescriptionCode ? rx.prescriptionCode : `#RX-${rxId}`}
                </div>
              </div>

              <div style={{ textAlign: "right" }}>
                <div style={styles.label}>Trạng thái hiện tại</div>
                <span style={styles.pill(rx?.status || "PENDING")}>
                  <span
                    aria-hidden="true"
                    style={{
                      width: 8,
                      height: 8,
                      borderRadius: 999,
                      background:
                        (rx?.status || "PENDING") === "PROCESSING"
                          ? "#2563EB"
                          : (rx?.status || "PENDING") === "COMPLETED"
                          ? "#16A34A"
                          : (rx?.status || "PENDING") === "CANCELLED"
                          ? "#EF4444"
                          : "#64748B",
                    }}
                  />
                  {rx?.status || "PENDING"}
                </span>
              </div>
            </div>

            <div style={styles.assignedRow}>
              <span aria-hidden="true">
                <svg
                  viewBox="0 0 24 24"
                  width="16"
                  height="16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M20 21a8 8 0 0 0-16 0" />
                  <circle cx="12" cy="7" r="4" />
                </svg>
              </span>
              <span>
                Được giao cho:{" "}
                <span style={{ color: "#0F172A", fontWeight: 900 }}>
                  {rx?.assignedTo || "Pharmacist Nguyen"}
                </span>
              </span>
            </div>
          </div>
        </section>

        {/* Update Status */}
        <section style={styles.card} aria-label="Update Status">
          <div style={styles.cardHeader}>Cập nhật trạng thái</div>

          <div style={styles.cardBody}>
            <form onSubmit={submit}>
              <div className="rx-form-grid" style={styles.formGrid}>
                <div>
                  <div style={{ ...styles.label, marginBottom: 8 }}>
                    Chọn trạng thái mới
                  </div>
                  <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                    style={styles.select}
                  >
                    <option value="PENDING">PENDING</option>
                    <option value="PROCESSING">PROCESSING</option>
                    <option value="COMPLETED">COMPLETED</option>
                    <option value="CANCELLED">CANCELLED</option>
                  </select>

                  <div style={styles.hint}>
                    <span aria-hidden="true">
                      <svg
                        viewBox="0 0 24 24"
                        width="16"
                        height="16"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <circle cx="12" cy="12" r="10" />
                        <path d="M12 16v-4" />
                        <path d="M12 8h.01" />
                      </svg>
                    </span>
                    <span>
                      Chỉ đổi trạng thái theo tiến trình xử lý của quầy thuốc.
                    </span>
                  </div>
                </div>

                <div style={{ textAlign: "right" }}>
                  <div style={{ ...styles.label, marginBottom: 8 }}>
                    Xem trước:
                  </div>
                  <span style={styles.pill(status)}>
                    <span
                      aria-hidden="true"
                      style={{
                        width: 8,
                        height: 8,
                        borderRadius: 999,
                        background:
                          status === "PROCESSING"
                            ? "#2563EB"
                            : status === "COMPLETED"
                            ? "#16A34A"
                            : status === "CANCELLED"
                            ? "#EF4444"
                            : "#64748B",
                      }}
                    />
                    {status}
                  </span>
                </div>
              </div>

              {/* UI-only notes box (does not affect logic / API) */}
              <div style={{ marginTop: 16 }}>
                <div style={styles.label}>
                  Ghi chú nội bộ{" "}
                  <span style={{ color: "#94A3B8", fontWeight: 800 }}>
                    (Tùy chọn)
                  </span>
                </div>
                <textarea
                  placeholder="Thêm lý do thay đổi trạng thái hoặc hướng dẫn đặc biệt..."
                  style={styles.textarea}
                  // intentionally uncontrolled (UI-only)
                />
              </div>

              <div className="rx-footer" style={styles.footer}>
                <Link to={`/prescriptions/${rxId}`} style={styles.btnGhost}>
                  Hủy bỏ
                </Link>
                <button type="submit" style={styles.btnPrimary}>
                  Cập nhật trạng thái
                </button>
              </div>
            </form>
          </div>
        </section>

        {/* Recent Activity (static UI preview only) */}
        <div style={{ marginTop: 16, color: "#64748B", fontWeight: 900 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <span aria-hidden="true">
              <svg
                viewBox="0 0 24 24"
                width="16"
                height="16"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M3 12a9 9 0 1 0 9-9" />
                <path d="M3 3v6h6" />
                <path d="M12 7v5l3 3" />
              </svg>
            </span>
            Hoạt động gần đây
          </div>

          <div
            style={{
              marginTop: 10,
              paddingLeft: 14,
              borderLeft: "2px solid #E2E8F0",
              display: "grid",
              gap: 10,
              fontWeight: 800,
            }}
          >
            <div>
              <div style={{ color: "#0F172A", fontWeight: 900 }}>
                {rx?.status || "Processing"} trạng thái được đặt bởi Admin
              </div>
              <div style={{ fontSize: 12, color: "#94A3B8", fontWeight: 800 }}>
                Hôm nay, 10:23 AM
              </div>
            </div>

            <div>
              <div style={{ color: "#0F172A", fontWeight: 900 }}>
                Được tạo bởi hệ thống
              </div>
              <div style={{ fontSize: 12, color: "#94A3B8", fontWeight: 800 }}>
                Hôm qua, 4:15 PM
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
