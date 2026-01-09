import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { prescriptionApi } from "../../api/prescriptionApi";
import "../../assets/styles/prescription.css";

export default function PrescriptionEditStatusPage() {
  const { id } = useParams();
  const rxId = Number(id);

  const [rx, setRx] = useState(null);
  const [newStatus, setNewStatus] = useState("PENDING");
  const [err, setErr] = useState("");
  const [msg, setMsg] = useState("");

  useEffect(() => {
    prescriptionApi
      .get(rxId)
      .then((d) => {
        setRx(d);
        setNewStatus(d?.status || "PENDING");
      })
      .catch(() => {});
  }, [rxId]);

  const submit = async (e) => {
    e.preventDefault();
    setErr("");
    setMsg("");
    try {
      const updated = await prescriptionApi.updateStatus(rxId, newStatus);
      setRx(updated);
      setMsg("Cập nhật trạng thái thành công");
      // Optional: navigate back
      // nav(`/prescriptions/${rxId}`);
    } catch (e) {
      setErr(e?.response?.data?.message || e?.message || "Cập nhật thất bại");
    }
  };

  if (!rx) return <div className="rxes-loading">Đang tải...</div>;

  return (
    <div className="rxes-page">
      <div className="rxes-container">
        <Link to={`/prescriptions/${rxId}`} className="rxes-back-link">
          <span aria-hidden="true">←</span> Quay lại chi tiết
        </Link>

        {msg && (
          <div className="rxes-toast" role="status" aria-live="polite">
            <div className="rxes-toast-left">
              <div className="rxes-toast-icon" aria-hidden="true">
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
                <div className="rxes-toast-title">Thành công</div>
                <div className="rxes-toast-sub">{msg}</div>
              </div>
            </div>
          </div>
        )}

        {err && <div className="rxes-error">{err}</div>}

        <div className="rxes-card-wrap">
          <form onSubmit={submit} className="rxes-card">
            <div className="rxes-card-header">Cập nhật trạng thái</div>
            <div className="rxes-card-body">
              <h2 className="rxes-title">Trạng thái đơn thuốc</h2>
              <p className="rxes-subtitle">
                Điều chỉnh quy trình xử lý cho đơn thuốc{" "}
                <span className="rxes-mono">#{rx.prescriptionCode}</span>
              </p>

              <div style={{ marginTop: 24 }}>
                <div className="rxes-field">
                  <label className="rxes-label">Trạng thái hiện tại</label>
                  <div className="rxes-value-display">
                    {rx.status || "Chưa xác định"}
                  </div>
                </div>

                <div className="rxes-field">
                  <label className="rxes-label">Trạng thái mới</label>
                  <div className="rxes-select-wrap">
                    <select
                      className="rxes-select"
                      value={newStatus}
                      onChange={(e) => setNewStatus(e.target.value)}
                    >
                      <option value="PENDING">PENDING (Chờ xử lý)</option>
                      <option value="PROCESSING">
                        PROCESSING (Đang xử lý)
                      </option>
                      <option value="COMPLETED">COMPLETED (Hoàn thành)</option>
                      <option value="CANCELLED">CANCELLED (Đã hủy)</option>
                    </select>
                    <div className="rxes-select-icon" aria-hidden="true">
                      ▼
                    </div>
                  </div>
                </div>

                <div className="rxes-actions">
                  <Link
                    to={`/prescriptions/${rxId}`}
                    className="rxes-btn-secondary"
                  >
                    Hủy bỏ
                  </Link>
                  <button type="submit" className="rxes-btn-primary">
                    Lưu thay đổi
                  </button>
                </div>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

