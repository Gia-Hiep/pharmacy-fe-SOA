import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { prescriptionApi } from "../../api/prescriptionApi";
import "../../assets/styles/prescription.css";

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

  return (
    <div className="ps-page">
      <div className="ps-container">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="ps-breadcrumb">
          <Link to="/" className="ps-breadcrumb-link">
            Trang chủ
          </Link>
          <span className="ps-breadcrumb-sep">/</span>
          <Link to="/prescriptions" className="ps-breadcrumb-link">
            Đơn thuốc
          </Link>
          <span className="ps-breadcrumb-sep">/</span>
          <span className="ps-breadcrumb-current">Tạo mới</span>
        </nav>

        {/* Header */}
        <h1 className="ps-title">Tạo đơn thuốc mới</h1>
        <p className="ps-subtitle">
          Nhập thông tin bên dưới để tạo hồ sơ đơn thuốc mới cho bệnh nhân.
        </p>

        {/* Top success/info banner (visual like reference) */}
        <div className="ps-banner" aria-label="System status">
          <div className="ps-banner-icon-wrap" aria-hidden="true">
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
            <div className="ps-banner-title">Hệ thống sẵn sàng</div>
            <div className="ps-banner-text">
              Đã kết nối cơ sở dữ liệu. Sẵn sàng xử lý các mục nhập mới.
            </div>
          </div>
        </div>

        {/* Messages from actions (keep logic) */}
        {err && <div className="ps-error-box">{err}</div>}
        {msg && <div className="ps-success-box">{msg}</div>}

        {/* Form card */}
        <div className="ps-form-wrap">
          <div className="ps-card">
            <form onSubmit={submit}>
              <div className="ps-card-body">
                <div className="ps-grid-2">
                  {/* Prescription Code */}
                  <div className="ps-field">
                    <label className="ps-label">Mã đơn thuốc</label>
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      className="ps-icon"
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
                    />
                  </div>

                  {/* Date */}
                  <div className="ps-field">
                    <label className="ps-label">Ngày tạo</label>
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      className="ps-icon"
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
                    />
                  </div>

                  {/* Customer Phone */}
                  <div className="ps-field ps-col-span-2">
                    <label className="ps-label">
                      Số điện thoại khách hàng<span className="ps-req">*</span>
                    </label>
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      className="ps-icon"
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
                    />
                  </div>
                </div>

                <div className="ps-divider" />

                {/* Clinical Information */}
                <div className="ps-section-title">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    className="ps-section-icon"
                    aria-hidden="true"
                  >
                    <path d="M4 10h4l2-6 4 16 2-10h4" />
                    <path d="M8 21h8" />
                  </svg>
                  Thông tin lâm sàng
                </div>

                <div className="ps-grid-2">
                  {/* Doctor */}
                  <div>
                    <label className="ps-label">Tên bác sĩ</label>
                    <input
                      className="ps-input-plain"
                      placeholder="Tên bác sĩ"
                      value={form.doctorName}
                      onChange={(e) =>
                        setForm({ ...form, doctorName: e.target.value })
                      }
                    />
                  </div>

                  {/* Diagnosis */}
                  <div>
                    <label className="ps-label">Chẩn đoán</label>
                    <input
                      className="ps-input-plain"
                      placeholder="Chẩn đoán chính"
                      value={form.diagnosis}
                      onChange={(e) =>
                        setForm({ ...form, diagnosis: e.target.value })
                      }
                    />
                  </div>

                  {/* Notes */}
                  <div className="ps-col-span-2">
                    <div className="ps-notes-header">
                      <label className="ps-label">Ghi chú</label>
                      <span className="ps-note-hint">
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
                    />
                  </div>
                </div>
              </div>

              {/* Footer actions */}
              <div className="ps-footer">
                <Link to="/prescriptions" className="ps-cancel-link">
                  Hủy bỏ
                </Link>

                <button type="submit" className="ps-primary-btn">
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

