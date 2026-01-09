import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { purchaseApi } from "../../api/purchaseApi";
import "../../assets/styles/purchase.css";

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

  const supplierInvalid = !!err; // UI-only (no logic changes). Highlights when API returns error.

  return (
    <div className="pur-page" style={{ padding: "26px 14px 60px" }}>
      {/* Breadcrumb */}
      <nav className="pur-breadcrumb" aria-label="Breadcrumb">
        <span aria-hidden="true" style={{ display: "inline-flex" }}>
          <HomeIcon />
        </span>
        <a
          href="#"
          className="pur-crumb-link"
          onClick={(e) => {
            e.preventDefault();
            nav("/");
          }}
        >
          Trang chủ
        </a>
        <span className="pur-crumb-sep">/</span>
        <a
          href="#"
          className="pur-crumb-link"
          onClick={(e) => {
            e.preventDefault();
            nav("/purchase/purchases");
          }}
        >
          Phiếu nhập
        </a>
        <span className="pur-crumb-sep">/</span>
        <span className="pur-crumb-current">Chỉnh sửa</span>
      </nav>

      {/* Title + created pill (created date is UI-only placeholder if not provided) */}
      <div className="pe-header-row">
        <h1 className="pe-h1">Chỉnh sửa phiếu #{id}</h1>
        <div className="pe-created-pill" title="UI only">
          <CalendarIcon />
          Đã tạo: 24/10/2023
        </div>
      </div>

      {/* Error banner */}
      {err && (
        <div className="pe-alert" role="alert">
          <div className="pe-alert-bar" aria-hidden="true" />
          <div style={{ marginTop: 1 }}>
            <p className="pe-alert-title">Yêu cầu hành động</p>
            <p className="pe-alert-text">{err}</p>
          </div>
        </div>
      )}

      {/* Form card */}
      <section className="pe-card" aria-label="Edit purchase form">
        <div className="pe-card-top-accent" aria-hidden="true" />
        <div className="pe-card-body">
          <form onSubmit={submit}>
            <div
              className={
                window.innerWidth < 860
                  ? "pe-form-grid-mobile"
                  : "pe-form-grid"
              }
            >
              {/* Supplier */}
              <div style={{ gridColumn: "1 / -1" }}>
                <div className="pe-field">
                  <div className="pe-label-row">
                    <label className="pe-label">
                      Tên nhà cung cấp <span className="pe-req">*</span>
                    </label>
                  </div>

                  <div className="pe-row">
                    <span className="pe-icon-wrap" aria-hidden="true">
                      <BuildingIcon />
                    </span>
                    <input
                      placeholder="Chọn nhà cung cấp..."
                      value={form.supplierId}
                      onChange={(e) =>
                        setForm({ ...form, supplierId: e.target.value })
                      }
                      className={`pe-control ${supplierInvalid ? 'pe-control-invalid' : ''}`}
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
                    <div className="pe-helper-error">
                      <ErrorDotIcon />
                      Vui lòng chọn nhà cung cấp
                    </div>
                  )}
                </div>
              </div>

              {/* Order Date (UI-only field, read-only) */}
              <div className="pe-field">
                <label className="pe-label">Ngày đặt hàng</label>
                <div className="pe-row">
                  <span className="pe-icon-wrap" aria-hidden="true">
                    <CalendarIcon />
                  </span>
                  <input
                    value={"10/24/2023"}
                    readOnly
                    className="pe-control"
                    style={{ background: "#F8FAFC" }}
                  />
                </div>
              </div>

              {/* Expected Delivery (UI-only field) */}
              <div className="pe-field">
                <label className="pe-label">Ngày giao dự kiến</label>
                <div className="pe-row">
                  <span className="pe-icon-wrap" aria-hidden="true">
                    <TruckIcon />
                  </span>
                  <input
                    placeholder="mm/dd/yyyy"
                    className="pe-control"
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
                <div className="pe-field">
                  <div className="pe-label-row">
                    <label className="pe-label">Ghi chú đơn hàng</label>
                    <span className="pe-optional">Tùy chọn</span>
                  </div>

                  <div className="pe-row">
                    <span className="pe-icon-wrap-top" aria-hidden="true">
                      <NoteIcon />
                    </span>
                    <textarea
                      placeholder="Thêm hướng dẫn đặc biệt hoặc chi tiết về đơn hàng này..."
                      value={form.notes}
                      onChange={(e) =>
                        setForm({ ...form, notes: e.target.value })
                      }
                      className="pe-textarea"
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

            <div className="pe-divider" />

            <div className="pe-actions">
              <div className="pe-left-actions">
                <button
                  type="button"
                  className="pe-btn"
                  onClick={() => nav(-1)}
                >
                  <ArrowLeftIcon /> Quay lại
                </button>
              </div>

              <div className="pe-right-actions">
                {/* Delete button is UI-only; keep it non-destructive to avoid changing functionality */}
                <button
                  type="button"
                  className="pe-btn-danger-ghost"
                  onClick={() => {
                    // UI-only: keep current behavior safe (no API delete exists in this component)
                    // eslint-disable-next-line no-alert
                    alert("Hành động xóa không khả dụng trên trang này.");
                  }}
                >
                  <TrashIcon /> Xóa phiếu
                </button>

                <button type="submit" className="pe-btn-primary">
                  <SaveIcon /> Lưu thay đổi
                </button>
              </div>
            </div>
          </form>
        </div>
      </section>

      <div className="pe-footer">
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
        strokeLinecap="round"
      />
      <path d="M8 21v-8h8v8" stroke="currentColor" strokeWidth="2" />
      <path d="M9 3v6h6V3" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}
