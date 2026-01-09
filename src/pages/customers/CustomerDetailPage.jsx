import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { customerApi } from "../../api/customerApi";
import "../../assets/styles/customer.css";

export default function CustomerDetailPage() {
  const { id } = useParams();
  const nav = useNavigate();
  const [c, setC] = useState(null);

  useEffect(() => {
    customerApi.get(id).then(setC);
  }, [id]);

  if (!c) return <div style={{ padding: 20 }}>Loading...</div>;

  const fullName = c.fullName || "—";
  const email = c.email || "";
  const phone = c.phone || "";
  const address = c.address || "—";
  const notes = c.notes || "";

  return (
    <div className="cd-page">
      {/* Breadcrumb + Back */}
      <div className="cd-breadcrumb-row">
        <div className="cd-breadcrumb" aria-label="Breadcrumb">
          <span>Khách hàng</span>
          <span className="cd-sep">›</span>
          <span style={{ color: "#0F172A" }}>Thông tin khách hàng</span>
        </div>

        <button type="button" className="cd-back-link" onClick={() => nav("/customers")}>
          <span aria-hidden="true">←</span> Quay lại danh sách
        </button>
      </div>

      {/* Header */}
      <div className="cd-header-row">
        <div className="cd-title-block">
          <h1 className="cd-h1">Thông tin khách hàng</h1>

          <div className="cd-meta-row">
            <span className="cd-id-pill">ID: #{c.id}</span>
            <span className="cd-status-pill">Thành viên hoạt động</span>
          </div>
        </div>

        <button
          type="button"
          className="cd-primary-btn"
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
      <section className="cd-card">
        <header className="cd-card-header">
          <h2 className="cd-card-title">Thông tin cá nhân</h2>
          <p className="cd-card-sub">Thông tin chi tiết và trạng thái hồ sơ.</p>
        </header>

        <div className="cd-content">
          <div className="cd-kv-grid">
            <div className="cd-kv-col">
              <div className="cd-kv">
                <div className="cd-k">Họ và tên</div>
                <div className="cd-v">{fullName}</div>
              </div>

              <div className="cd-kv">
                <div className="cd-k">Địa chỉ Email</div>
                <div className="cd-v">
                  {email ? (
                    <a className="cd-link" href={`mailto:${email}`}>
                      {email}
                    </a>
                  ) : (
                    "—"
                  )}
                </div>
              </div>

              <div className="cd-kv">
                <div className="cd-k">Địa chỉ nhà</div>
                <div className="cd-v">{address}</div>
              </div>
            </div>

            <div className="cd-kv-col">
              {/* UI-only Date of Birth */}
              <div className="cd-kv">
                <div className="cd-k">Ngày sinh</div>
                <div className="cd-v">12/01/1985 (39 tuổi)</div>
              </div>

              <div className="cd-kv">
                <div className="cd-k">Số điện thoại</div>
                <div className="cd-v" style={{ display: "flex", alignItems: "center", gap: 8 }}>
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

          <div className="cd-divider" />

          <div className="cd-divider" />

          <div className="cd-note-title">Ghi chú lâm sàng & Hành chính</div>
          <div className="cd-note-box">
            <div className="cd-note-icon" aria-hidden="true">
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
              <div className="cd-note-heading">
                Dị ứng: {notes ? notes : "—"}
              </div>
              <div className="cd-note-text">
                {notes
                  ? "Bệnh nhân ưu tiên thuốc gốc khi có sẵn. Thẻ bảo hiểm đã được cập nhật 2 tuần trước. Yêu cầu tư vấn cho bất kỳ đơn thuốc opioid mới nào."
                  : "Không có ghi chú thêm."}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Recent Activity (UI-only table to match reference layout) */}
      <h3 className="cd-section-title">Hoạt động gần đây</h3>
      <div className="cd-table-card">
        <table className="cd-table">
          <thead>
            <tr>
              <th className="cd-th">Ngày</th>
              <th className="cd-th">Hành động</th>
              <th className="cd-th">Dược sĩ</th>
              <th className="cd-th" align="right">
                Tham chiếu
              </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="cd-td">24/10/2023</td>
              <td className="cd-td">
                <span className="cd-badge-filled">Đã cấp thuốc</span>
              </td>
              <td className="cd-td">S. Smith</td>
              <td className="cd-td" style={{ textAlign: "right" }}>
                <a className="cd-link" href="#/" onClick={(e) => e.preventDefault()}>
                  #RX-82910
                </a>
              </td>
            </tr>
            <tr>
              <td className="cd-td">11/10/2023</td>
              <td className="cd-td">
                <span
                  className="cd-badge-filled"
                  style={{
                    color: "#1D4ED8",
                    borderColor: "rgba(37,99,235,0.18)",
                    background: "rgba(37,99,235,0.10)",
                  }}
                >
                  Cập nhật hồ sơ
                </span>
              </td>
              <td className="cd-td">A. Nguyen</td>
              <td className="cd-td" style={{ textAlign: "right" }}>
                <a className="cd-link" href="#/" onClick={(e) => e.preventDefault()}>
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
