import React, { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { prescriptionApi } from "../../api/prescriptionApi";
import PrescriptionFilters from "../../components/prescriptions/PrescriptionFilters";

export default function PrescriptionListPage() {
  const [rows, setRows] = useState([]);
  const [params, setParams] = useState({});
  const [err, setErr] = useState("");

  const load = async (p = {}) => {
    setErr("");
    try {
      const data = await prescriptionApi.list(p);
      setRows(Array.isArray(data) ? data : []);
      setParams(p);
    } catch (e) {
      setErr(e?.response?.data?.message || e?.message || "Tải dữ liệu thất bại");
    }
  };

  useEffect(() => {
    (async () => {
      await load();
    })();
  }, []);

  const s = useMemo(
    () => ({
      page: {
        fontFamily: "system-ui",
        background: "#F6F8FC",
        minHeight: "calc(100vh - 60px)",
        padding: "22px 18px 40px",
      },
      container: {
        maxWidth: 1120,
        margin: "0 auto",
      },

      headerRow: {
        display: "flex",
        alignItems: "flex-start",
        justifyContent: "space-between",
        gap: 16,
        marginTop: 8,
      },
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

      primaryLink: {
        display: "inline-flex",
        alignItems: "center",
        gap: 10,
        padding: "12px 16px",
        borderRadius: 12,
        background: "#2563EB",
        border: "1px solid #1D4ED8",
        color: "#fff",
        textDecoration: "none",
        fontWeight: 900,
        boxShadow: "0 12px 24px rgba(37, 99, 235, 0.22)",
        whiteSpace: "nowrap",
        height: 44,
        marginTop: 8,
      },

      alert: {
        marginTop: 18,
        borderRadius: 12,
        border: "1px solid #FCA5A5",
        background: "#FEF2F2",
        color: "#B91C1C",
        padding: "14px 14px",
        display: "flex",
        alignItems: "flex-start",
        gap: 12,
      },
      alertIcon: {
        width: 20,
        height: 20,
        marginTop: 2,
        flex: "0 0 auto",
      },
      alertTitle: {
        fontWeight: 900,
        marginBottom: 4,
      },
      alertText: { color: "#B91C1C", fontWeight: 600 },

      card: {
        marginTop: 16,
        borderRadius: 14,
        background: "#fff",
        border: "1px solid #E6ECF5",
        boxShadow: "0 10px 26px rgba(15, 23, 42, 0.06)",
        overflow: "hidden",
      },
      tableWrap: {
        overflowX: "auto",
      },
      table: {
        width: "100%",
        borderCollapse: "separate",
        borderSpacing: 0,
        minWidth: 860,
      },
      thRow: {
        background: "#F8FAFC",
      },
      th: {
        textAlign: "left",
        padding: "14px 18px",
        fontSize: 12,
        letterSpacing: "0.08em",
        textTransform: "uppercase",
        color: "#64748B",
        fontWeight: 900,
        borderBottom: "1px solid #E6ECF5",
        whiteSpace: "nowrap",
      },
      td: {
        padding: "16px 18px",
        borderBottom: "1px solid #EEF2F7",
        color: "#0F172A",
        fontSize: 14,
        fontWeight: 700,
        verticalAlign: "middle",
        whiteSpace: "nowrap",
      },
      mono: {
        fontFamily:
          "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace",
      },
      muted: { color: "#64748B", fontWeight: 700 },

      badge: {
        display: "inline-flex",
        alignItems: "center",
        padding: "6px 10px",
        borderRadius: 999,
        fontSize: 12,
        fontWeight: 900,
        letterSpacing: "0.02em",
        border: "1px solid transparent",
      },
      actionLink: {
        color: "#2563EB",
        textDecoration: "none",
        fontWeight: 900,
      },

      empty: {
        padding: "18px",
        color: "#64748B",
        fontWeight: 700,
      },

      footer: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        gap: 12,
        padding: "14px 18px",
      },
      footerText: { color: "#64748B", fontWeight: 700, fontSize: 14 },
      pager: { display: "flex", alignItems: "center", gap: 8 },
      pageBtn: {
        width: 36,
        height: 36,
        borderRadius: 10,
        border: "1px solid #E2E8F0",
        background: "#F8FAFC",
        display: "grid",
        placeItems: "center",
        color: "#334155",
        fontWeight: 900,
        fontSize: 13,
      },
      pageBtnActive: {
        background: "#2563EB",
        borderColor: "#1D4ED8",
        color: "#fff",
      },

      // focus styles for links
      css: `
        a.p-link:focus, a.p-action:focus {
          outline: none;
          box-shadow: 0 0 0 4px rgba(59, 130, 246, 0.18);
          border-radius: 12px;
        }
        @media (max-width: 920px){
          .p-title { font-size: 34px !important; }
        }
      `,
    }),
    []
  );

  const badgeStyle = (st) => {
    const base = s.badge;
    const v = String(st || "").toUpperCase();
    if (v === "COMPLETED")
      return {
        ...base,
        background: "#DCFCE7",
        borderColor: "#86EFAC",
        color: "#166534",
      };
    if (v === "PROCESSING")
      return {
        ...base,
        background: "#DBEAFE",
        borderColor: "#93C5FD",
        color: "#1D4ED8",
      };
    if (v === "PENDING")
      return {
        ...base,
        background: "#F1F5F9",
        borderColor: "#E2E8F0",
        color: "#334155",
      };
    if (v === "CANCELLED")
      return {
        ...base,
        background: "#FEE2E2",
        borderColor: "#FCA5A5",
        color: "#B91C1C",
      };
    return {
      ...base,
      background: "#F1F5F9",
      borderColor: "#E2E8F0",
      color: "#334155",
    };
  };

  const tStatus = (st) => {
    const v = String(st || "").toUpperCase();
    const map = {
      COMPLETED: "Hoàn thành",
      PROCESSING: "Đang xử lý",
      PENDING: "Chờ xử lý",
      CANCELLED: "Đã hủy",
    };
    return map[v] || st;
  };

  return (
    <div style={s.page}>
      <style>{s.css}</style>

      <div style={s.container}>
        {/* Header */}
        <div style={s.headerRow}>
          <div style={{ minWidth: 0 }}>
            <h1 className="p-title" style={s.title}>
              Đơn thuốc
            </h1>
            <p style={s.subtitle}>
              Quản lý và theo dõi đơn thuốc của bệnh nhân.
            </p>
          </div>

          <Link
            className="p-link"
            to="/prescriptions/new"
            style={s.primaryLink}
          >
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
          </Link>
        </div>

        {/* Error banner */}
        {err && (
          <div role="alert" style={s.alert}>
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              style={s.alertIcon}
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="9" />
              <path d="M12 8v5" />
              <path d="M12 16h.01" />
            </svg>
            <div style={{ minWidth: 0 }}>
              <div style={s.alertTitle}>Cảnh báo đồng bộ</div>
              <div style={s.alertText}>{err}</div>
            </div>
          </div>
        )}

        {/* Filters (component already refactored) */}
        <div style={{ marginTop: 18 }}>
          <PrescriptionFilters initial={params} onSearch={load} />
        </div>

        {/* Table card */}
        <div style={s.card} aria-label="Prescription list">
          <div style={s.tableWrap}>
            <table style={s.table}>
              <thead>
                <tr style={s.thRow}>
                  <th style={s.th}>ID</th>
                  <th style={s.th}>Mã đơn</th>
                  <th style={s.th}>SĐT</th>
                  <th style={s.th}>Bác sĩ</th>
                  <th style={s.th}>Trạng thái</th>
                  <th style={s.th}>Ngày</th>
                  <th style={{ ...s.th, textAlign: "right" }}>Thao tác</th>
                </tr>
              </thead>

              <tbody>
                {rows.map((r) => (
                  <tr key={r.id}>
                    <td style={{ ...s.td, ...s.mono }}>{`#${r.id}`}</td>
                    <td style={{ ...s.td, ...s.mono }}>{r.prescriptionCode}</td>
                    <td style={{ ...s.td, ...s.muted }}>{r.customerPhone}</td>
                    <td style={s.td}>{r.doctorName}</td>
                    <td style={s.td}>
                      <span style={badgeStyle(r.status)}>{tStatus(r.status)}</span>
                    </td>
                    <td style={{ ...s.td, ...s.muted }}>
                      {r.prescriptionDate}
                    </td>
                    <td style={{ ...s.td, textAlign: "right" }}>
                      <Link
                        className="p-action"
                        to={`/prescriptions/${r.id}`}
                        style={s.actionLink}
                      >
                        Mở
                      </Link>
                    </td>
                  </tr>
                ))}

                {rows.length === 0 && (
                  <tr>
                    <td colSpan={7} style={s.empty}>
                      Không có đơn thuốc nào
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Footer / pagination (UI only, placeholder like design) */}
          <div style={s.footer}>
            <div style={s.footerText}>
              Hiển thị <b>1</b> đến <b>{Math.min(rows.length || 0, 5)}</b> trong{" "}
              <b>{rows.length}</b> kết quả
            </div>

            <div style={s.pager} aria-label="Pagination (UI preview)">
              <div style={s.pageBtn} aria-hidden="true">
                ‹
              </div>
              <div style={{ ...s.pageBtn, ...s.pageBtnActive }}>1</div>
              <div style={s.pageBtn}>2</div>
              <div style={s.pageBtn}>3</div>
              <div
                style={{
                  ...s.pageBtn,
                  width: 36,
                  background: "transparent",
                  border: "none",
                }}
              >
                …
              </div>
              <div style={s.pageBtn}>9</div>
              <div style={s.pageBtn} aria-hidden="true">
                ›
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
