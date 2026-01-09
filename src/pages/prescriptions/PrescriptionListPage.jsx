import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { prescriptionApi } from "../../api/prescriptionApi";
import PrescriptionFilters from "../../components/prescriptions/PrescriptionFilters";
import "../../assets/styles/prescription.css";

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
      setErr(
        e?.response?.data?.message || e?.message || "Tải dữ liệu thất bại"
      );
    }
  };

  useEffect(() => {
    (async () => {
      await load();
    })();
  }, []);

  const badgeClass = (st) => {
    const v = String(st || "").toUpperCase();
    if (v === "COMPLETED") return "plist-badge-completed";
    if (v === "PROCESSING") return "plist-badge-processing";
    if (v === "PENDING") return "plist-badge-pending";
    if (v === "CANCELLED") return "plist-badge-cancelled";
    return "plist-badge-default";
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
    <div className="plist-page">
      <div className="plist-container">
        {/* Header */}
        <div className="plist-header-row">
          <div style={{ minWidth: 0 }}>
            <h1 className="p-title">Đơn thuốc</h1>
            <p className="p-subtitle">
              Quản lý và theo dõi đơn thuốc của bệnh nhân.
            </p>
          </div>

          <Link className="p-link" to="/prescriptions/new">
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
          <div role="alert" className="plist-alert">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="plist-alert-icon"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="9" />
              <path d="M12 8v5" />
              <path d="M12 16h.01" />
            </svg>
            <div style={{ minWidth: 0 }}>
              <div className="plist-alert-title">Cảnh báo đồng bộ</div>
              <div className="plist-alert-text">{err}</div>
            </div>
          </div>
        )}

        {/* Filters (component already refactored) */}
        <div style={{ marginTop: 18 }}>
          <PrescriptionFilters initial={params} onSearch={load} />
        </div>

        {/* Table card */}
        <div className="plist-table-card" aria-label="Prescription list">
          <div className="plist-table-wrap">
            <table className="plist-table">
              <thead>
                <tr className="plist-thead-row">
                  <th className="plist-th">ID</th>
                  <th className="plist-th">Mã đơn</th>
                  <th className="plist-th">SĐT</th>
                  <th className="plist-th">Bác sĩ</th>
                  <th className="plist-th">Trạng thái</th>
                  <th className="plist-th">Ngày</th>
                  <th className="plist-th" style={{ textAlign: "right" }}>
                    Thao tác
                  </th>
                </tr>
              </thead>

              <tbody>
                {rows.map((r) => (
                  <tr key={r.id}>
                    <td className="plist-td plist-mono">{`#${r.id}`}</td>
                    <td className="plist-td plist-mono">{r.prescriptionCode}</td>
                    <td className="plist-td plist-muted">{r.customerPhone}</td>
                    <td className="plist-td">{r.doctorName}</td>
                    <td className="plist-td">
                      <span className={`plist-badge ${badgeClass(r.status)}`}>
                        {tStatus(r.status)}
                      </span>
                    </td>
                    <td className="plist-td plist-muted">
                      {r.prescriptionDate}
                    </td>
                    <td className="plist-td" style={{ textAlign: "right" }}>
                      <Link
                        className="p-action"
                        to={`/prescriptions/${r.id}`}
                      >
                        Mở
                      </Link>
                    </td>
                  </tr>
                ))}

                {rows.length === 0 && (
                  <tr>
                    <td colSpan={7} className="plist-empty">
                      Không có đơn thuốc nào
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Footer / pagination (UI only, placeholder like design) */}
          <div className="plist-footer">
            <div className="plist-footer-text">
              Hiển thị <b>1</b> đến <b>{Math.min(rows.length || 0, 5)}</b> trong{" "}
              <b>{rows.length}</b> kết quả
            </div>

            <div className="plist-pager" aria-label="Pagination (UI preview)">
              <div className="plist-pager-btn" aria-hidden="true">
                ‹
              </div>
              <div className="plist-pager-btn plist-pager-active">1</div>
              <div className="plist-pager-btn">2</div>
              <div className="plist-pager-btn">3</div>
              <div className="plist-pager-dots">…</div>
              <div className="plist-pager-btn">9</div>
              <div className="plist-pager-btn" aria-hidden="true">
                ›
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

