import { useEffect, useMemo, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { customerApi } from "../../api/customerApi";

export default function CustomerDetailPage() {
  const { id } = useParams();
  const nav = useNavigate();
  const [c, setC] = useState(null);

  useEffect(() => {
    customerApi.get(id).then(setC);
  }, [id]);

  const styles = useMemo(
    () => ({
      page: {
        maxWidth: 1040,
        margin: "0 auto",
        padding: "18px 18px 44px",
        fontFamily:
          "system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif",
        color: "#0F172A",
      },

      breadcrumbRow: {
        display: "grid",
        gap: 10,
        marginBottom: 8,
      },
      breadcrumb: {
        display: "flex",
        alignItems: "center",
        gap: 10,
        color: "#64748B",
        fontSize: 14,
        fontWeight: 700,
      },
      sep: { color: "#CBD5E1" },
      backLink: {
        display: "inline-flex",
        alignItems: "center",
        gap: 8,
        border: "none",
        background: "transparent",
        color: "#2563EB",
        fontWeight: 850,
        cursor: "pointer",
        padding: 0,
        width: "fit-content",
      },

      headerRow: {
        display: "flex",
        alignItems: "flex-end",
        justifyContent: "space-between",
        gap: 16,
        margin: "6px 0 14px",
      },
      titleBlock: { display: "grid", gap: 10 },
      h1: {
        margin: 0,
        fontSize: 40,
        fontWeight: 950,
        letterSpacing: "-0.03em",
        color: "#0B1220",
      },
      metaRow: { display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" },
      idPill: {
        display: "inline-flex",
        alignItems: "center",
        gap: 6,
        padding: "6px 10px",
        borderRadius: 999,
        fontSize: 12,
        fontWeight: 950,
        color: "#1D4ED8",
        background: "rgba(37, 99, 235, 0.10)",
        border: "1px solid rgba(37, 99, 235, 0.18)",
      },
      statusPill: {
        display: "inline-flex",
        alignItems: "center",
        gap: 8,
        padding: "6px 10px",
        borderRadius: 999,
        fontSize: 12,
        fontWeight: 950,
        color: "#16A34A",
        background: "rgba(22, 163, 74, 0.10)",
        border: "1px solid rgba(22, 163, 74, 0.18)",
      },

      primaryBtn: {
        height: 44,
        padding: "0 18px",
        borderRadius: 12,
        border: "1px solid rgba(22, 93, 236, 0.20)",
        background: "#165DEC",
        color: "#FFFFFF",
        fontWeight: 950,
        cursor: "pointer",
        display: "inline-flex",
        alignItems: "center",
        gap: 10,
        boxShadow: "0 14px 30px rgba(22, 93, 236, 0.18)",
        whiteSpace: "nowrap",
      },

      card: {
        background: "#FFFFFF",
        border: "1px solid #E6EDF7",
        borderRadius: 14,
        boxShadow: "0 14px 30px rgba(15, 23, 42, 0.06)",
        overflow: "hidden",
      },

      cardHeader: {
        padding: "18px 20px",
        borderBottom: "1px solid #EEF2F7",
        display: "grid",
        gap: 6,
      },
      cardTitle: {
        margin: 0,
        fontSize: 18,
        fontWeight: 950,
        color: "#0B1220",
      },
      cardSub: {
        margin: 0,
        fontSize: 14,
        fontWeight: 750,
        color: "#2563EB",
      },

      content: { padding: "18px 20px" },

      kvGrid: {
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: 26,
      },
      kvCol: { display: "grid", gap: 18 },
      kv: { display: "grid", gap: 6 },
      k: { fontSize: 13, fontWeight: 900, color: "#2563EB" },
      v: { fontSize: 15, fontWeight: 850, color: "#0F172A" },
      link: {
        color: "#1D4ED8",
        fontWeight: 850,
        textDecoration: "none",
      },

      divider: { height: 1, background: "#EEF2F7", margin: "20px 0" },

      noteTitle: { fontSize: 13, fontWeight: 900, color: "#2563EB", marginBottom: 10 },
      noteBox: {
        display: "flex",
        gap: 12,
        padding: 14,
        borderRadius: 12,
        background: "rgba(245, 158, 11, 0.10)",
        border: "1px solid rgba(245, 158, 11, 0.22)",
        color: "#92400E",
      },
      noteIcon: {
        width: 28,
        height: 28,
        borderRadius: 999,
        background: "rgba(245, 158, 11, 0.18)",
        border: "1px solid rgba(245, 158, 11, 0.28)",
        display: "grid",
        placeItems: "center",
        flex: "0 0 auto",
        marginTop: 2,
      },
      noteHeading: { fontWeight: 950, marginBottom: 6 },
      noteText: { fontWeight: 750, lineHeight: 1.35 },

      sectionTitle: {
        margin: "22px 0 10px",
        fontSize: 20,
        fontWeight: 950,
        color: "#0B1220",
      },

      tableCard: {
        marginTop: 8,
        background: "#FFFFFF",
        border: "1px solid #E6EDF7",
        borderRadius: 14,
        overflow: "hidden",
        boxShadow: "0 14px 30px rgba(15, 23, 42, 0.06)",
      },
      table: { width: "100%", borderCollapse: "collapse" },
      th: {
        textAlign: "left",
        padding: "12px 16px",
        fontSize: 12,
        letterSpacing: "0.06em",
        textTransform: "uppercase",
        color: "#64748B",
        background: "#F8FAFC",
        borderBottom: "1px solid #EEF2F7",
        fontWeight: 950,
      },
      td: {
        padding: "14px 16px",
        borderBottom: "1px solid #F1F5F9",
        fontSize: 14,
        color: "#0F172A",
        fontWeight: 750,
      },
      badgeFilled: {
        display: "inline-flex",
        alignItems: "center",
        padding: "4px 10px",
        borderRadius: 999,
        background: "rgba(22, 163, 74, 0.10)",
        border: "1px solid rgba(22, 163, 74, 0.18)",
        color: "#16A34A",
        fontWeight: 950,
        fontSize: 12,
      },

      responsive: `
        @media (max-width: 820px) {
          .__kv_grid { grid-template-columns: 1fr !important; }
        }
      `,
    }),
    []
  );

  if (!c) return <div style={{ padding: 20 }}>Loading...</div>;

  const fullName = c.fullName || "—";
  const email = c.email || "";
  const phone = c.phone || "";
  const address = c.address || "—";
  const notes = c.notes || "";

  return (
    <div style={styles.page}>
      <style>{styles.responsive}</style>

      {/* Breadcrumb + Back */}
      <div style={styles.breadcrumbRow}>
        <div style={styles.breadcrumb} aria-label="Breadcrumb">
          <span>Khách hàng</span>
          <span style={styles.sep}>›</span>
          <span style={{ color: "#0F172A" }}>Thông tin khách hàng</span>
        </div>

        <button type="button" style={styles.backLink} onClick={() => nav("/customers")}>
          <span aria-hidden="true">←</span> Quay lại danh sách
        </button>
      </div>

      {/* Header */}
      <div style={styles.headerRow}>
        <div style={styles.titleBlock}>
          <h1 style={styles.h1}>Thông tin khách hàng</h1>

          <div style={styles.metaRow}>
            <span style={styles.idPill}>ID: #{c.id}</span>
            <span style={styles.statusPill}>Thành viên hoạt động</span>
          </div>
        </div>

        <button
          type="button"
          style={styles.primaryBtn}
          onClick={() => nav(`/customers/${id}/edit`)}
        >
          <span aria-hidden="true">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path
                d="M12 20h9"
                stroke="white"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <path
                d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4 12.5-12.5Z"
                stroke="white"
                strokeWidth="2"
                strokeLinejoin="round"
              />
            </svg>
          </span>
          Chỉnh sửa thông tin
        </button>
      </div>

      {/* Personal information card */}
      <section style={styles.card}>
        <header style={styles.cardHeader}>
          <h2 style={styles.cardTitle}>Thông tin cá nhân</h2>
          <p style={styles.cardSub}>Thông tin chi tiết và trạng thái hồ sơ.</p>
        </header>

        <div style={styles.content}>
          <div style={styles.kvGrid} className="__kv_grid">
            <div style={styles.kvCol}>
              <div style={styles.kv}>
                <div style={styles.k}>Họ và tên</div>
                <div style={styles.v}>{fullName}</div>
              </div>

              <div style={styles.kv}>
                <div style={styles.k}>Địa chỉ Email</div>
                <div style={styles.v}>
                  {email ? (
                    <a style={styles.link} href={`mailto:${email}`}>
                      {email}
                    </a>
                  ) : (
                    "—"
                  )}
                </div>
              </div>

              <div style={styles.kv}>
                <div style={styles.k}>Địa chỉ nhà</div>
                <div style={styles.v}>{address}</div>
              </div>
            </div>

            <div style={styles.kvCol}>
              {/* UI-only Date of Birth */}
              <div style={styles.kv}>
                <div style={styles.k}>Ngày sinh</div>
                <div style={styles.v}>12/01/1985 (39 tuổi)</div>
              </div>

              <div style={styles.kv}>
                <div style={styles.k}>Số điện thoại</div>
                <div style={{ ...styles.v, display: "flex", alignItems: "center", gap: 8 }}>
                  <span>{phone || "—"}</span>
                  {phone && (
                    <span
                      aria-label="Đã xác thực"
                      title="Đã xác thực"
                      style={{
                        width: 18,
                        height: 18,
                        borderRadius: 999,
                        background: "rgba(22,163,74,0.12)",
                        border: "1px solid rgba(22,163,74,0.22)",
                        display: "grid",
                        placeItems: "center",
                        color: "#16A34A",
                      }}
                    >
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
                        <path
                          d="m20 6-11 11-5-5"
                          stroke="currentColor"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                  )}
                </div>
              </div>

              {/* empty slot to keep grid balanced visually like reference */}
              <div />
            </div>
          </div>

          <div style={styles.divider} />

          <div style={styles.divider} />

          <div style={styles.noteTitle}>Ghi chú lâm sàng & Hành chính</div>
          <div style={styles.noteBox}>
            <div style={styles.noteIcon} aria-hidden="true">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path
                  d="M12 9v5"
                  stroke="#B45309"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <path
                  d="M12 17h.01"
                  stroke="#B45309"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
                <path
                  d="M10.3 3.3h3.4L22 20H2L10.3 3.3Z"
                  stroke="#B45309"
                  strokeWidth="2"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            <div>
              <div style={styles.noteHeading}>
                Dị ứng: {notes ? notes : "—"}
              </div>
              <div style={styles.noteText}>
                {notes
                  ? "Bệnh nhân ưu tiên thuốc gốc khi có sẵn. Thẻ bảo hiểm đã được cập nhật 2 tuần trước. Yêu cầu tư vấn cho bất kỳ đơn thuốc opioid mới nào."
                  : "Không có ghi chú thêm."}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Recent Activity (UI-only table to match reference layout) */}
      <h3 style={styles.sectionTitle}>Hoạt động gần đây</h3>
      <div style={styles.tableCard}>
        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.th}>Ngày</th>
              <th style={styles.th}>Hành động</th>
              <th style={styles.th}>Dược sĩ</th>
              <th style={styles.th} align="right">
                Tham chiếu
              </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style={styles.td}>24/10/2023</td>
              <td style={styles.td}>
                <span style={styles.badgeFilled}>Đã cấp thuốc</span>
              </td>
              <td style={styles.td}>S. Smith</td>
              <td style={{ ...styles.td, textAlign: "right" }}>
                <a style={styles.link} href="#/" onClick={(e) => e.preventDefault()}>
                  #RX-82910
                </a>
              </td>
            </tr>
            <tr>
              <td style={styles.td}>11/10/2023</td>
              <td style={styles.td}>
                <span
                  style={{
                    ...styles.badgeFilled,
                    color: "#1D4ED8",
                    borderColor: "rgba(37,99,235,0.18)",
                    background: "rgba(37,99,235,0.10)",
                  }}
                >
                  Cập nhật hồ sơ
                </span>
              </td>
              <td style={styles.td}>A. Nguyen</td>
              <td style={{ ...styles.td, textAlign: "right" }}>
                <a style={styles.link} href="#/" onClick={(e) => e.preventDefault()}>
                  #CUST-LOG
                </a>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
