import { useState } from "react";
import { customerApi } from "../../api/customerApi";
import "../../assets/styles/customer.css";

export default function CustomerQuickLookup({ onSelect }) {
  const [phone, setPhone] = useState("");
  const [c, setC] = useState(null);

  const find = async () => {
    try {
      const res = await customerApi.getByPhone(phone);
      setC(res);
      onSelect?.(res);
    } catch {
      setC(null);
    }
  };

  // UI-only helpers (safe fallbacks; does not affect behavior)
  const displayName = c?.name || c?.fullName || c?.username || "Khách hàng";
  const displayPhone = c?.phone || phone || "(—)";
  const memberTier =
    (c?.tier || c?.memberTier || c?.membership || "").toString().trim() ||
    "Thành viên";

  return (
    <div className="cql-wrap">
      <section className="cql-card" aria-label="Tra cứu khách hàng">
        {/* LEFT */}
        <div className="cql-left">
          <div className="cql-kicker">POS • BÁN HÀNG</div>
          <h2 className="cql-title">Tra cứu khách hàng</h2>
          <p className="cql-subtitle">Tìm theo số điện thoại hoặc mã tích điểm.</p>

          <div className="cql-label">Số điện thoại</div>

          <div
            className="cql-lookup-row"
            role="group"
            aria-label="Tra cứu theo số điện thoại"
          >
            <div className="cql-input-cell">
              <div className="cql-phone-icon" aria-hidden="true">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07A19.5 19.5 0 0 1 3.15 10.8 19.8 19.8 0 0 1 .08 2.18 2 2 0 0 1 2.06 0h3a2 2 0 0 1 2 1.72c.12.86.3 1.7.54 2.5a2 2 0 0 1-.45 2.11L6.1 7.39a16 16 0 0 0 10.51 10.51l1.06-1.05a2 2 0 0 1 2.11-.45c.8.24 1.64.42 2.5.54A2 2 0 0 1 22 16.92Z"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    fill="none"
                  />
                </svg>
              </div>

              <input
                placeholder="(555) 012-3456"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="cql-input"
                inputMode="tel"
                aria-label="Số điện thoại"
              />
            </div>

            <button
              type="button"
              onClick={find}
              className="cql-btn"
              aria-label="Tra cứu"
            >
              <span className="cql-btn-icon" aria-hidden="true">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M21 21l-4.3-4.3"
                    stroke="white"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                  <path
                    d="M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14Z"
                    stroke="white"
                    strokeWidth="2"
                  />
                </svg>
              </span>
              Tra cứu
            </button>
          </div>

          {/* UI only: link-like action (no behavior change) */}
          <a
            href="#"
            onClick={(e) => e.preventDefault()}
            className="cql-add-link"
            aria-label="Thêm khách hàng mới"
          >
            <span className="cql-plus" aria-hidden="true">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                <path
                  d="M12 5v14M5 12h14"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
              </svg>
            </span>
            Thêm khách hàng mới
          </a>
        </div>

        {/* RIGHT */}
        <div className="cql-right">
          <div className="cql-result-card" aria-label="Kết quả khách hàng">
            <div className="cql-result-inner">
              <div className="cql-top-row">
                <div className="cql-ok-circle" aria-hidden="true">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                    <path
                      d="m20 6-11 11-5-5"
                      stroke="currentColor"
                      strokeWidth="2.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>

                <div>
                  <div className="cql-name-row">
                    <h3 className="cql-name">
                      {c ? displayName : "Chưa chọn khách hàng"}
                    </h3>
                    {c && <span className="cql-badge">{memberTier}</span>}
                  </div>

                  <div className="cql-meta">
                    <div>
                      {c
                        ? displayPhone
                        : "Hãy tra cứu theo số điện thoại để chọn khách hàng."}
                    </div>
                    <div style={{ color: "var(--slate-400)" }}>
                      {c ? "Lần ghé gần nhất: —" : " "}
                    </div>
                  </div>
                </div>
              </div>

              <div className="cql-stat-row" aria-label="Chỉ số khách hàng">
                <div className="cql-stat-box">
                  <div className="cql-stat-label">TÍCH ĐIỂM</div>
                  <div className="cql-stat-value">
                    {c?.rewards != null ? `$${Number(c.rewards).toFixed(2)}` : "—"}
                  </div>
                </div>
                <div className="cql-stat-box">
                  <div className="cql-stat-label">ĐƠN THUỐC CÒN HIỆU LỰC</div>
                  <div className="cql-stat-value">
                    {c?.activeRx != null ? `${c.activeRx} đơn` : "—"}
                  </div>
                </div>
              </div>

              <div className="cql-actions">
                <button
                  type="button"
                  className="cql-start-btn"
                  onClick={() => c && onSelect?.(c)}
                  disabled={!c}
                  aria-disabled={!c}
                  aria-label="Bắt đầu bán hàng"
                >
                  <span aria-hidden="true">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                      <path
                        d="M6 6h15l-1.5 9h-12L6 6Z"
                        stroke="white"
                        strokeWidth="2"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M6 6 5 3H2"
                        stroke="white"
                        strokeWidth="2"
                        strokeLinecap="round"
                      />
                      <path
                        d="M9 20a1 1 0 1 0 0-2 1 1 0 0 0 0 2ZM18 20a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z"
                        stroke="white"
                        strokeWidth="2"
                      />
                    </svg>
                  </span>
                  Bắt đầu bán hàng
                </button>

                <button
                  type="button"
                  className="cql-ghost-btn"
                  onClick={() => c && onSelect?.(c)}
                  disabled={!c}
                  aria-label="Sửa khách hàng (chỉ UI)"
                  title="Sửa (chỉ UI)"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M12 20h9"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                    <path
                      d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4 12.5-12.5Z"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
              </div>
            </div>
          </div>

          <div className="cql-right-foot">
            <span aria-hidden="true">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path
                  d="M12 2 19 6v6c0 5-3 9-7 10C8 21 5 17 5 12V6l7-4Z"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinejoin="round"
                />
                <path
                  d="m9 12 2 2 4-5"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
            Tra cứu tuân thủ HIPAA
          </div>
        </div>
      </section>
    </div>
  );
}
