import React, { useEffect, useState, useCallback, useMemo } from "react";
import { Link, useParams } from "react-router-dom";
import { prescriptionApi } from "../../api/prescriptionApi";
import PrescriptionItemsTable from "../../components/prescriptions/PrescriptionItemsTable";
import AddPrescriptionItemBox from "../../components/prescriptions/AddPrescriptionItemBox";
import "../../assets/styles/prescription.css";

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
        setErr(
          e?.response?.data?.message || e?.message || "Tải dữ liệu thất bại"
        );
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

  const statusColor = (st) => {
    if (st === "COMPLETED") return "px-pill-green";
    if (st === "PROCESSING") return "px-pill-blue";
    if (st === "CANCELLED") return "px-pill-red";
    return "px-pill-gray";
  };

  if (err && !rx) return <div className="px-error-page">{err}</div>;
  if (!rx) return <div className="px-loading">Đang tải dữ liệu...</div>;

  const statusText = rx?.status ? String(rx.status).toUpperCase() : "";

  return (
    <div className="px-page">
      <div className="px-container">
        {msg && (
          <div className="px-toast" role="status" aria-live="polite">
            <div className="px-toast-left">
              <div className="px-toast-icon" aria-hidden="true">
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
                <div className="px-toast-title">Thành công</div>
                <div className="px-toast-sub">{msg}</div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setMsg("")}
              className="px-toast-close"
              title="Dismiss"
            >
              ✕
            </button>
          </div>
        )}

        {err && <div className="px-error-box">{err}</div>}

        <div className="px-top-nav">
          <div style={{ minWidth: 0 }}>
            <nav aria-label="Breadcrumb" className="px-breadcrumb">
              <Link to="/prescriptions" className="px-breadcrumb-link">
                ← Đơn thuốc
              </Link>
              <span className="px-breadcrumb-sep">/</span>
              <span className="px-breadcrumb-current">
                {rx?.prescriptionCode ? rx.prescriptionCode : `#${rxId}`}
              </span>
            </nav>

            <h1 className="px-title">Chi tiết đơn thuốc</h1>
          </div>

          <div className="px-top-actions">
            <Link to="/prescriptions" className="px-btn-ghost">
              Quay lại
            </Link>
            <Link
              to={`/prescriptions/${rxId}/edit-status`}
              className="px-btn-primary"
            >
              Cập nhật trạng thái
            </Link>
          </div>
        </div>

        <div className="px-grid-layout">
          {/* Summary card */}
          <section className="px-card" aria-label="Summary">
            <header className="px-card-header">
              <div className="px-card-header-left">
                <div className="px-card-icon-wrap" aria-hidden="true">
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
                <div className="px-card-title">Thông tin chung</div>
              </div>

              {statusText ? (
                <span className={`px-pill ${statusColor(statusText)}`}>
                  {statusText}
                </span>
              ) : null}
            </header>

            <div className="px-card-body">
              <div className="px-summary-grid">
                <div>
                  <div className="px-label">Mã đơn thuốc</div>
                  <div className="px-value">{rx.prescriptionCode}</div>
                </div>

                <div>
                  <div className="px-label">SĐT Bệnh nhân</div>
                  <div className="px-value">{rx.customerPhone || "-"}</div>
                </div>

                <div>
                  <div className="px-label">Bác sĩ</div>
                  <div>
                    <span className="px-link-val">
                      {rx.doctorName || "-"}
                    </span>
                  </div>
                </div>

                <div>
                  <div className="px-label">Ngày tạo</div>
                  <div className="px-value">
                    {rx.prescriptionDate || "-"}
                  </div>
                </div>

                <div>
                  <div className="px-label">Chẩn đoán</div>
                  <div className="px-value-sm">{rx.diagnosis || "-"}</div>
                </div>

                <div>
                  <div className="px-label">Người tạo</div>
                  <div className="px-value-sm">
                    {rx.createdBy ?? rx.createdBy === 0
                      ? String(rx.createdBy)
                      : "-"}
                  </div>
                </div>
              </div>

              <div className="px-notes-box">
                <div className="px-notes-title">Ghi chú</div>
                <p className="px-notes-text">{rx.notes || "-"}</p>
              </div>
            </div>
          </section>

          {/* Items card */}
          <section className="px-card" aria-label="Prescription Items">
            <header className="px-card-header">
              <div className="px-card-header-left">
                <div className="px-card-icon-wrap-blue" aria-hidden="true">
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
                <div className="px-card-title">Danh sách thuốc</div>
              </div>

              <span className="px-item-count">
                {Array.isArray(items) ? items.length : 0} mục
              </span>
            </header>

            <div className="px-items-inner">
              {/* Wrapped Add Box */}
              <div className="px-add-box-wrapper">
                <AddPrescriptionItemBox onAdd={addItem} />
              </div>

              {/* Items Table */}
              <div style={{ marginTop: 24 }}>
                <PrescriptionItemsTable items={items} />
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
