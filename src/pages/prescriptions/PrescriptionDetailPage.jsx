import React, { useEffect, useState, useCallback, useMemo } from "react";
import { Link, useParams } from "react-router-dom";
import { prescriptionApi } from "../../api/prescriptionApi";
import PrescriptionItemsTable from "../../components/prescriptions/PrescriptionItemsTable";
import AddPrescriptionItemBox from "../../components/prescriptions/AddPrescriptionItemBox";

export default function PrescriptionDetailPage() {
  const { id } = useParams();
  const rxId = Number(id);

  const [rx, setRx] = useState(null);
  const [items, setItems] = useState([]);
  const [err, setErr] = useState("");
  const [msg, setMsg] = useState("");

  // reload
  const reload = useCallback(async () => {
    setErr("");
    const [a, b] = await Promise.all([
      prescriptionApi.get(rxId),
      prescriptionApi.items(rxId),
    ]);
    setRx(a);
    setItems(Array.isArray(b) ? b : []);
  }, [rxId]);

  useEffect(() => {
    let alive = true;

    (async () => {
      setErr("");
      try {
        const [a, b] = await Promise.all([
          prescriptionApi.get(rxId),
          prescriptionApi.items(rxId),
        ]);
        if (!alive) return;

        setRx(a);
        setItems(Array.isArray(b) ? b : []);
      } catch (e) {
        if (!alive) return;
        setErr(e?.response?.data?.message || e?.message || "Tải dữ liệu thất bại");
      }
    })();

    return () => {
      alive = false;
    };
  }, [rxId]);

  const addItem = async (payload) => {
    setErr("");
    setMsg("");
    try {
      await prescriptionApi.addItem(rxId, payload);
      setMsg("Thêm thuốc thành công");
      await reload(); // gọi từ event handler => OK
    } catch (e) {
      setErr(e?.response?.data?.message || e?.message || "Thêm thuốc thất bại");
    }
  };

  const s = useMemo(
    () => ({
      page: {
        fontFamily: "system-ui",
        background: "#F6F8FC",
        minHeight: "calc(100vh - 60px)",
        padding: "22px 18px 48px",
      },
      container: { maxWidth: 1120, margin: "0 auto" },

      topBar: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "flex-start",
        gap: 16,
        marginTop: 6,
      },

      breadcrumb: {
        display: "flex",
        alignItems: "center",
        gap: 10,
        color: "#64748B",
        fontWeight: 800,
        marginBottom: 10,
      },
      crumbLink: { color: "#64748B", textDecoration: "none", fontWeight: 800 },
      crumbSep: { color: "#CBD5E1" },

      title: {
        margin: 0,
        fontSize: 44,
        lineHeight: 1.05,
        letterSpacing: "-0.02em",
        color: "#0F172A",
      },

      actions: { display: "flex", gap: 12, alignItems: "center" },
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
        padding: "0 16px",
        borderRadius: 12,
        border: "1px solid #1D4ED8",
        background: "#2563EB",
        color: "#fff",
        fontWeight: 900,
        textDecoration: "none",
        boxShadow: "0 12px 24px rgba(37, 99, 235, 0.18)",
      },

      toast: {
        marginTop: 12,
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
        marginTop: 12,
        borderRadius: 12,
        border: "1px solid #FCA5A5",
        background: "#FEF2F2",
        color: "#B91C1C",
        padding: "12px 14px",
        fontWeight: 800,
      },

      grid: {
        marginTop: 16,
        display: "grid",
        gridTemplateColumns: "1fr",
        gap: 16,
      },

      card: {
        background: "#fff",
        border: "1px solid #E6ECF5",
        borderRadius: 16,
        boxShadow: "0 12px 30px rgba(15, 23, 42, 0.06)",
        overflow: "hidden",
      },
      cardHeader: {
        padding: "16px 18px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 12,
        borderBottom: "1px solid #EEF2F7",
        background: "#fff",
      },
      cardHeaderLeft: { display: "flex", alignItems: "center", gap: 12 },
      cardIconWrap: {
        width: 34,
        height: 34,
        borderRadius: 10,
        background: "#F1F5F9",
        display: "grid",
        placeItems: "center",
        color: "#64748B",
      },
      cardTitle: { fontWeight: 900, color: "#0F172A" },

      statusPill: {
        display: "inline-flex",
        alignItems: "center",
        height: 22,
        padding: "0 10px",
        borderRadius: 999,
        fontSize: 12,
        fontWeight: 900,
        letterSpacing: "0.02em",
        border: "1px solid #BFDBFE",
        background: "#EFF6FF",
        color: "#1D4ED8",
        textTransform: "uppercase",
      },

      cardBody: { padding: 18 },

      summaryGrid: {
        display: "grid",
        gridTemplateColumns: "repeat(4, minmax(0, 1fr))",
        gap: 18,
      },
      fieldLabel: {
        fontSize: 12,
        letterSpacing: "0.10em",
        textTransform: "uppercase",
        color: "#64748B",
        fontWeight: 900,
        marginBottom: 6,
      },
      fieldValue: { color: "#0F172A", fontWeight: 900 },
      linkValue: { color: "#2563EB", fontWeight: 900, textDecoration: "none" },
      smallValue: { color: "#334155", fontWeight: 800 },

      notesBox: {
        marginTop: 16,
        borderRadius: 12,
        border: "1px solid #EEF2F7",
        background: "#F8FAFC",
        padding: "14px 14px",
      },
      notesTitle: {
        fontSize: 12,
        letterSpacing: "0.10em",
        textTransform: "uppercase",
        color: "#64748B",
        fontWeight: 900,
        marginBottom: 8,
      },
      notesText: {
        margin: 0,
        color: "#0F172A",
        fontWeight: 700,
        lineHeight: 1.5,
      },

      itemsInner: { padding: 18 },

      css: `
        @media (max-width: 980px){
          .rx-summary-grid{ grid-template-columns: repeat(2, minmax(0, 1fr)) !important; }
          .rx-title{ font-size: 34px !important; }
        }
        @media (max-width: 560px){
          .rx-summary-grid{ grid-template-columns: 1fr !important; }
          .rx-actions{ width: 100%; justify-content: flex-start; flex-wrap: wrap; }
        }
      `,
    }),
    []
  );

  const statusText = rx?.status ? String(rx.status).toUpperCase() : "";

  return (
    <div style={s.page}>
      <style>{s.css}</style>

      <div style={s.container}>
        {/* Success toast (matches reference layout; dismiss is UI-only) */}
        {msg && (
          <div style={s.toast} role="status" aria-live="polite">
            <div style={s.toastLeft}>
              <div style={s.toastIcon} aria-hidden="true">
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
                <div style={s.toastTitle}>Thành công</div>
                <div style={s.toastSub}>{msg}</div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setMsg("")}
              aria-label="Dismiss"
              style={s.toastX}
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

        {err && <div style={s.errBox}>{err}</div>}

        <div style={s.topBar}>
          <div style={{ minWidth: 0 }}>
            <nav aria-label="Breadcrumb" style={s.breadcrumb}>
              <Link to="/prescriptions" style={s.crumbLink}>
                ← Đơn thuốc
              </Link>
              <span style={s.crumbSep}>/</span>
              <span style={{ color: "#0F172A", fontWeight: 900 }}>
                {rx?.prescriptionCode ? rx.prescriptionCode : `#${rxId}`}
              </span>
            </nav>

            <h1 className="rx-title" style={s.title}>
              Chi tiết đơn thuốc
            </h1>
          </div>

          <div className="rx-actions" style={s.actions}>
            <Link to="/prescriptions" style={s.btnGhost}>
              Quay lại
            </Link>
            <Link to={`/prescriptions/${rxId}/status`} style={s.btnPrimary}>
              Cập nhật trạng thái
            </Link>
          </div>
        </div>

        <div style={s.grid}>
          {/* Summary card */}
          <section style={s.card} aria-label="Summary">
            <header style={s.cardHeader}>
              <div style={s.cardHeaderLeft}>
                <div style={s.cardIconWrap} aria-hidden="true">
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                    <path d="M14 2v6h6" />
                    <path d="M8 13h8M8 17h8M8 9h2" />
                  </svg>
                </div>
                <div style={s.cardTitle}>Thông tin chung</div>
              </div>

              {statusText ? (
                <span style={s.statusPill}>{statusText}</span>
              ) : null}
            </header>

            <div style={s.cardBody}>
              {rx ? (
                <>
                  <div className="rx-summary-grid" style={s.summaryGrid}>
                    <div>
                      <div style={s.fieldLabel}>Mã đơn thuốc</div>
                      <div style={s.fieldValue}>{rx.prescriptionCode}</div>
                    </div>

                    <div>
                      <div style={s.fieldLabel}>SĐT Bệnh nhân</div>
                      <div style={s.fieldValue}>{rx.customerPhone || "-"}</div>
                    </div>

                    <div>
                      <div style={s.fieldLabel}>Bác sĩ</div>
                      <div>
                        <span style={s.linkValue}>{rx.doctorName || "-"}</span>
                      </div>
                    </div>

                    <div>
                      <div style={s.fieldLabel}>Ngày tạo</div>
                      <div style={s.fieldValue}>
                        {rx.prescriptionDate || "-"}
                      </div>
                    </div>

                    <div>
                      <div style={s.fieldLabel}>Chẩn đoán</div>
                      <div style={s.smallValue}>{rx.diagnosis || "-"}</div>
                    </div>

                    <div>
                      <div style={s.fieldLabel}>Người tạo</div>
                      <div style={s.smallValue}>
                        {rx.createdBy ?? rx.createdBy === 0
                          ? String(rx.createdBy)
                          : "-"}
                      </div>
                    </div>
                  </div>

                  <div style={s.notesBox}>
                    <div style={s.notesTitle}>Ghi chú</div>
                    <p style={s.notesText}>{rx.notes || "-"}</p>
                  </div>
                </>
              ) : (
                <div style={{ padding: 4, color: "#64748B", fontWeight: 800 }}>
                  Đang tải...
                </div>
              )}
            </div>
          </section>

          {/* Items card */}
          <section style={s.card} aria-label="Prescription Items">
            <header style={s.cardHeader}>
              <div style={s.cardHeaderLeft}>
                <div
                  style={{
                    ...s.cardIconWrap,
                    background: "#EEF2FF",
                    color: "#4F46E5",
                  }}
                  aria-hidden="true"
                >
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M21 8a2 2 0 0 0-2-2h-5.5l-1-2h-3l-1 2H5a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2z" />
                    <path d="M9 13h6M12 10v6" />
                  </svg>
                </div>
                <div style={s.cardTitle}>Danh sách thuốc</div>
              </div>

              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  height: 24,
                  padding: "0 10px",
                  borderRadius: 999,
                  border: "1px solid #E2E8F0",
                  background: "#F8FAFC",
                  color: "#64748B",
                  fontWeight: 900,
                  fontSize: 12,
                }}
              >
                {Array.isArray(items) ? items.length : 0} mục
              </span>
            </header>

            <div style={s.itemsInner}>
              {/* Add box UI handled inside component; we only wrap it in a nicer section */}
              <div
                style={{
                  border: "1px dashed #CBD5E1",
                  borderRadius: 14,
                  padding: 16,
                  background: "#FBFDFF",
                }}
              >
                <div
                  style={{
                    fontWeight: 900,
                    color: "#0F172A",
                    marginBottom: 10,
                  }}
                >
                  Thêm thuốc
                </div>
                <AddPrescriptionItemBox onAdd={addItem} />
              </div>

              <div style={{ marginTop: 14 }}>
                <PrescriptionItemsTable items={items} />
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
