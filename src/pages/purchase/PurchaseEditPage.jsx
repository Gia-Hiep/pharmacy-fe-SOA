import React, { useEffect, useMemo, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { purchaseApi } from "../../api/purchaseApi";

export default function PurchaseEditPage() {
  const { id } = useParams();
  const nav = useNavigate();
  const [form, setForm] = useState({ supplierId: "", notes: "" });
  const [err, setErr] = useState("");

  useEffect(() => {
    purchaseApi
      .get(id)
      .then((p) => {
        setForm({
          supplierId: p.supplierId ?? "",
          notes: p.notes ?? "",
        });
      })
      .catch(() => {});
  }, [id]);

  const submit = async (e) => {
    e.preventDefault();
    setErr("");
    try {
      await purchaseApi.update(id, {
        supplierId: form.supplierId === "" ? null : Number(form.supplierId),
        notes: form.notes || null,
      });
      nav(`/purchase/purchases/${id}`);
    } catch (e) {
      setErr(e?.response?.data?.message || e?.message || "Cập nhật thất bại");
    }
  };

  const styles = useMemo(
    () => ({
      page: {
        maxWidth: 980,
        margin: "0 auto",
        padding: "26px 14px 60px",
        fontFamily:
          "system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif",
        color: "#0F172A",
      },

      breadcrumb: {
        display: "flex",
        alignItems: "center",
        gap: 10,
        margin: "10px 0 14px",
        color: "#64748B",
        fontSize: 14,
        fontWeight: 800,
      },
      crumbLink: {
        color: "#2563EB",
        textDecoration: "none",
        fontWeight: 900,
      },
      sep: { opacity: 0.6 },

      headerRow: {
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 12,
        marginBottom: 14,
      },
      h1: {
        margin: 0,
        fontSize: 44,
        fontWeight: 950,
        letterSpacing: "-0.02em",
      },
      createdPill: {
        display: "inline-flex",
        alignItems: "center",
        gap: 10,
        padding: "8px 12px",
        borderRadius: 999,
        border: "1px solid #D7E0EE",
        background: "#F8FAFF",
        color: "#1E3A8A",
        fontWeight: 900,
        whiteSpace: "nowrap",
      },

      alert: {
        display: "flex",
        alignItems: "flex-start",
        gap: 12,
        padding: "14px 14px",
        borderRadius: 12,
        border: "1px solid #FECACA",
        background: "#FEF2F2",
        color: "#991B1B",
        fontWeight: 900,
        marginBottom: 16,
        position: "relative",
      },
      alertBar: {
        position: "absolute",
        left: 0,
        top: 0,
        bottom: 0,
        width: 4,
        background: "#EF4444",
        borderTopLeftRadius: 12,
        borderBottomLeftRadius: 12,
      },
      alertTitle: { margin: 0, fontSize: 14, fontWeight: 950 },
      alertText: { margin: "4px 0 0", fontSize: 14, fontWeight: 800 },

      card: {
        border: "1px solid #E6EDF7",
        background: "#FFFFFF",
        borderRadius: 14,
        boxShadow: "0 14px 35px rgba(15, 23, 42, 0.08)",
        overflow: "hidden",
      },
      cardTopAccent: {
        height: 6,
        background: "linear-gradient(90deg, #2F6BFF, #5B8CFF)",
      },
      cardBody: { padding: 22 },

      formGrid: {
        display: "grid",
        gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
        gap: 18,
        alignItems: "start",
      },

      field: { display: "grid", gap: 8 },
      labelRow: {
        display: "flex",
        alignItems: "baseline",
        justifyContent: "space-between",
        gap: 10,
      },
      label: {
        fontWeight: 950,
        color: "#0F172A",
      },
      req: { color: "#EF4444", marginLeft: 6 },
      optional: { color: "#94A3B8", fontWeight: 900, fontSize: 12 },

      control: {
        width: "100%",
        height: 46,
        borderRadius: 10,
        border: "1px solid #CBD5E1",
        padding: "0 12px 0 42px",
        outline: "none",
        background: "#FFFFFF",
        fontSize: 15,
      },
      controlInvalid: {
        borderColor: "#FDA4AF",
        background: "#FFF1F2",
      },

      textarea: {
        width: "100%",
        minHeight: 132,
        borderRadius: 10,
        border: "1px solid #CBD5E1",
        padding: "12px 12px 12px 42px",
        outline: "none",
        resize: "vertical",
        fontSize: 15,
      },
      helperError: {
        display: "flex",
        alignItems: "center",
        gap: 8,
        color: "#EF4444",
        fontWeight: 900,
        fontSize: 13,
      },

      iconWrap: {
        position: "absolute",
        left: 12,
        top: "50%",
        transform: "translateY(-50%)",
        width: 18,
        height: 18,
        color: "#94A3B8",
      },
      iconWrapTop: {
        position: "absolute",
        left: 12,
        top: 14,
        width: 18,
        height: 18,
        color: "#94A3B8",
      },

      row: { position: "relative" },

      divider: {
        height: 1,
        background: "#EEF2F7",
        margin: "18px 0",
      },

      actions: {
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 12,
        flexWrap: "wrap",
        paddingTop: 6,
      },
      leftActions: { display: "flex", gap: 10, flexWrap: "wrap" },
      rightActions: { display: "flex", gap: 10, flexWrap: "wrap" },

      btn: {
        height: 44,
        padding: "0 16px",
        borderRadius: 12,
        border: "1px solid #D7E0EE",
        background: "#FFFFFF",
        color: "#0F172A",
        fontWeight: 900,
        cursor: "pointer",
        display: "inline-flex",
        alignItems: "center",
        gap: 10,
      },
      btnDangerGhost: {
        height: 44,
        padding: "0 16px",
        borderRadius: 12,
        border: "1px solid transparent",
        background: "transparent",
        color: "#DC2626",
        fontWeight: 950,
        cursor: "pointer",
        display: "inline-flex",
        alignItems: "center",
        gap: 10,
      },
      btnPrimary: {
        height: 48,
        padding: "0 18px",
        borderRadius: 12,
        border: "1px solid rgba(15, 23, 42, 0.10)",
        background: "#165DEC",
        color: "#FFFFFF",
        fontWeight: 950,
        cursor: "pointer",
        display: "inline-flex",
        alignItems: "center",
        gap: 10,
        boxShadow: "0 10px 22px rgba(22, 93, 236, 0.22)",
      },

      footer: {
        marginTop: 22,
        textAlign: "center",
        color: "#94A3B8",
        fontWeight: 800,
      },

      // responsive
      formGridMobile: {
        display: "grid",
        gridTemplateColumns: "1fr",
        gap: 18,
      },
    }),
    []
  );

  const supplierInvalid = !!err; // UI-only (no logic changes). Highlights when API returns error.

  return (
    <div style={styles.page}>
      {/* Breadcrumb */}
      <nav style={styles.breadcrumb} aria-label="Breadcrumb">
        <span aria-hidden="true" style={{ display: "inline-flex" }}>
          <HomeIcon />
        </span>
        <a
          href="#"
          style={styles.crumbLink}
          onClick={(e) => {
            e.preventDefault();
            nav("/");
          }}
        >
          Trang chủ
        </a>
        <span style={styles.sep}>/</span>
        <a
          href="#"
          style={styles.crumbLink}
          onClick={(e) => {
            e.preventDefault();
            nav("/purchase/purchases");
          }}
        >
          Phiếu nhập
        </a>
        <span style={styles.sep}>/</span>
        <span style={{ color: "#0F172A", fontWeight: 950 }}>Chỉnh sửa</span>
      </nav>

      {/* Title + created pill (created date is UI-only placeholder if not provided) */}
      <div style={styles.headerRow}>
        <h1 style={styles.h1}>Chỉnh sửa phiếu #{id}</h1>
        <div style={styles.createdPill} title="UI only">
          <CalendarIcon />
          Đã tạo: 24/10/2023
        </div>
      </div>

      {/* Error banner */}
      {err && (
        <div style={styles.alert} role="alert">
          <div style={styles.alertBar} aria-hidden="true" />
          <div style={{ marginTop: 1 }}>
            <p style={styles.alertTitle}>Yêu cầu hành động</p>
            <p style={styles.alertText}>{err}</p>
          </div>
        </div>
      )}

      {/* Form card */}
      <section style={styles.card} aria-label="Edit purchase form">
        <div style={styles.cardTopAccent} aria-hidden="true" />
        <div style={styles.cardBody}>
          <form onSubmit={submit}>
            <div
              style={
                window.innerWidth < 860
                  ? styles.formGridMobile
                  : styles.formGrid
              }
            >
              {/* Supplier */}
              <div style={{ gridColumn: "1 / -1" }}>
                <div style={styles.field}>
                  <div style={styles.labelRow}>
                    <label style={styles.label}>
                      Tên nhà cung cấp <span style={styles.req}>*</span>
                    </label>
                  </div>

                  <div style={styles.row}>
                    <span style={styles.iconWrap} aria-hidden="true">
                      <BuildingIcon />
                    </span>
                    <input
                      placeholder="Chọn nhà cung cấp..."
                      value={form.supplierId}
                      onChange={(e) =>
                        setForm({ ...form, supplierId: e.target.value })
                      }
                      style={{
                        ...styles.control,
                        ...(supplierInvalid ? styles.controlInvalid : null),
                      }}
                      aria-invalid={supplierInvalid ? "true" : "false"}
                    />
                    <span
                      aria-hidden="true"
                      style={{
                        position: "absolute",
                        right: 12,
                        top: "50%",
                        transform: "translateY(-50%)",
                        color: "#64748B",
                      }}
                    >
                      <ChevronDownIcon />
                    </span>
                  </div>

                  {supplierInvalid && (
                    <div style={styles.helperError}>
                      <ErrorDotIcon />
                      Vui lòng chọn nhà cung cấp
                    </div>
                  )}
                </div>
              </div>

              {/* Order Date (UI-only field, read-only) */}
              <div style={styles.field}>
                <label style={styles.label}>Ngày đặt hàng</label>
                <div style={styles.row}>
                  <span style={styles.iconWrap} aria-hidden="true">
                    <CalendarIcon />
                  </span>
                  <input
                    value={"10/24/2023"}
                    readOnly
                    style={{ ...styles.control, background: "#F8FAFC" }}
                  />
                </div>
              </div>

              {/* Expected Delivery (UI-only field) */}
              <div style={styles.field}>
                <label style={styles.label}>Ngày giao dự kiến</label>
                <div style={styles.row}>
                  <span style={styles.iconWrap} aria-hidden="true">
                    <TruckIcon />
                  </span>
                  <input
                    placeholder="mm/dd/yyyy"
                    style={styles.control}
                    readOnly
                    value={""}
                  />
                  <span
                    aria-hidden="true"
                    style={{
                      position: "absolute",
                      right: 12,
                      top: "50%",
                      transform: "translateY(-50%)",
                      color: "#0F172A",
                    }}
                  >
                    <CalendarSmallIcon />
                  </span>
                </div>
              </div>

              {/* Notes */}
              <div style={{ gridColumn: "1 / -1" }}>
                <div style={styles.field}>
                  <div style={styles.labelRow}>
                    <label style={styles.label}>Ghi chú đơn hàng</label>
                    <span style={styles.optional}>Tùy chọn</span>
                  </div>

                  <div style={styles.row}>
                    <span style={styles.iconWrapTop} aria-hidden="true">
                      <NoteIcon />
                    </span>
                    <textarea
                      placeholder="Thêm hướng dẫn đặc biệt hoặc chi tiết về đơn hàng này..."
                      value={form.notes}
                      onChange={(e) =>
                        setForm({ ...form, notes: e.target.value })
                      }
                      style={styles.textarea}
                    />
                  </div>

                  <div
                    style={{
                      display: "flex",
                      justifyContent: "flex-end",
                      color: "#94A3B8",
                      fontWeight: 900,
                      fontSize: 12,
                    }}
                  >
                    0/500 ký tự
                  </div>
                </div>
              </div>
            </div>

            <div style={styles.divider} />

            <div style={styles.actions}>
              <div style={styles.leftActions}>
                <button
                  type="button"
                  style={styles.btn}
                  onClick={() => nav(-1)}
                >
                  <ArrowLeftIcon /> Quay lại
                </button>
              </div>

              <div style={styles.rightActions}>
                {/* Delete button is UI-only; keep it non-destructive to avoid changing functionality */}
                <button
                  type="button"
                  style={styles.btnDangerGhost}
                  onClick={() => {
                    // UI-only: keep current behavior safe (no API delete exists in this component)
                    // eslint-disable-next-line no-alert
                    alert("Hành động xóa không khả dụng trên trang này.");
                  }}
                >
                  <TrashIcon /> Xóa phiếu
                </button>

                <button type="submit" style={styles.btnPrimary}>
                  <SaveIcon /> Lưu thay đổi
                </button>
              </div>
            </div>
          </form>
        </div>
      </section>

      <div style={styles.footer}>
        © 2024 Hệ thống quản lý nhà thuốc. Bảo lưu mọi quyền.
      </div>
    </div>
  );
}

/* ======= inline icons (UI only) ======= */
function HomeIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M4 10.5 12 4l8 6.5V20a2 2 0 0 1-2 2h-4v-6H10v6H6a2 2 0 0 1-2-2v-9.5Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function CalendarIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M8 3v3M16 3v3M4 8h16M6 5h12a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function CalendarSmallIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M7 3v2M17 3v2M5 8h14M6 5h12a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Z"
        stroke="currentColor"
        strokeWidth="2"
      />
    </svg>
  );
}

function BuildingIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M4 20V6a2 2 0 0 1 2-2h8v16H4Z"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path
        d="M14 8h4a2 2 0 0 1 2 2v10H14V8Z"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path
        d="M7 8h4M7 12h4M7 16h4"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function TruckIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path d="M3 7h11v10H3V7Z" stroke="currentColor" strokeWidth="2" />
      <path d="M14 10h4l3 3v4h-7v-7Z" stroke="currentColor" strokeWidth="2" />
      <path
        d="M7 20a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3ZM18 20a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Z"
        fill="currentColor"
      />
    </svg>
  );
}

function NoteIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M7 3h8l2 2v16a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path
        d="M8 11h8M8 15h8"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function ChevronDownIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M6 9l6 6 6-6"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ErrorDotIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="10" fill="#EF4444" opacity="0.12" />
      <circle cx="12" cy="12" r="5" fill="#EF4444" />
    </svg>
  );
}

function ArrowLeftIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M15 18 9 12l6-6"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function TrashIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M6 7h12M10 7V5h4v2m-7 0 1 14h8l1-14"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M10 11v6M14 11v6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function SaveIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M7 3h10l3 3v15a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path d="M8 21v-8h8v8" stroke="currentColor" strokeWidth="2" />
      <path d="M9 3v6h6V3" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}
