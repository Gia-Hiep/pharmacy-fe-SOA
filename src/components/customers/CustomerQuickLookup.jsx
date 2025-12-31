import { useMemo, useState } from "react";
import { customerApi } from "../../api/customerApi";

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

  const styles = useMemo(
    () => ({
      wrap: {
        minHeight: 360,
        display: "grid",
        placeItems: "center",
        padding: "28px 16px",
        fontFamily:
          "system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif",
        color: "#0F172A",
      },
      card: {
        width: "100%",
        maxWidth: 860,
        background: "#FFFFFF",
        border: "1px solid #E6EDF7",
        borderRadius: 14,
        boxShadow: "0 14px 30px rgba(15, 23, 42, 0.08)",
        overflow: "hidden",
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
      },
      left: {
        padding: "26px 28px",
      },
      right: {
        padding: "22px 22px",
        background: "#F8FAFC",
        borderLeft: "1px solid #EEF2F7",
        display: "grid",
        alignContent: "center",
        justifyItems: "center",
        gap: 14,
      },

      // left content
      kicker: {
        fontSize: 12,
        fontWeight: 950,
        letterSpacing: "0.12em",
        color: "#0F172A",
        opacity: 0.9,
      },
      title: {
        margin: "8px 0 6px",
        fontSize: 28,
        fontWeight: 950,
        letterSpacing: "-0.02em",
        color: "#0B1220",
      },
      subtitle: {
        margin: 0,
        color: "#64748B",
        fontSize: 14,
        fontWeight: 750,
      },

      label: {
        marginTop: 22,
        marginBottom: 8,
        fontSize: 13,
        fontWeight: 900,
        color: "#0F172A",
      },

      lookupRow: {
        display: "grid",
        gridTemplateColumns: "1fr 148px",
        borderRadius: 10,
        border: "1px solid #CBD5E1",
        background: "#FFFFFF",
        overflow: "hidden",
        height: 44,
      },
      inputCell: {
        display: "flex",
        alignItems: "center",
        gap: 10,
        padding: "0 12px",
      },
      phoneIcon: {
        width: 30,
        height: 30,
        borderRadius: 10,
        display: "grid",
        placeItems: "center",
        color: "#94A3B8",
        background: "#F8FAFC",
        border: "1px solid #EEF2F7",
        flex: "0 0 auto",
      },
      input: {
        width: "100%",
        border: "none",
        outline: "none",
        fontSize: 14,
        fontWeight: 800,
        color: "#0F172A",
      },
      btn: {
        border: "none",
        background: "#165DEC",
        color: "#FFFFFF",
        fontWeight: 950,
        cursor: "pointer",
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 10,
      },
      btnIcon: {
        width: 30,
        height: 30,
        borderRadius: 10,
        background: "rgba(255,255,255,0.16)",
        display: "grid",
        placeItems: "center",
      },

      addLink: {
        marginTop: 16,
        display: "inline-flex",
        alignItems: "center",
        gap: 10,
        color: "#64748B",
        fontWeight: 850,
        textDecoration: "none",
      },
      plus: {
        width: 22,
        height: 22,
        borderRadius: 999,
        background: "#F1F5F9",
        border: "1px solid #E2E8F0",
        display: "grid",
        placeItems: "center",
        color: "#334155",
        flex: "0 0 auto",
      },

      // right card content
      resultCard: {
        width: "100%",
        maxWidth: 380,
        background: "#FFFFFF",
        border: "1px solid #E6EDF7",
        borderRadius: 14,
        boxShadow: "0 8px 18px rgba(15, 23, 42, 0.08)",
        overflow: "hidden",
      },
      resultInner: {
        padding: 16,
        borderLeft: "4px solid #16A34A",
      },
      topRow: {
        display: "grid",
        gridTemplateColumns: "56px 1fr",
        gap: 12,
        alignItems: "center",
      },
      okCircle: {
        width: 52,
        height: 52,
        borderRadius: 999,
        background: "rgba(34,197,94,0.12)",
        border: "1px solid rgba(34,197,94,0.22)",
        display: "grid",
        placeItems: "center",
        color: "#16A34A",
      },
      nameRow: {
        display: "flex",
        alignItems: "center",
        gap: 10,
        flexWrap: "wrap",
      },
      name: {
        margin: 0,
        fontSize: 18,
        fontWeight: 950,
        color: "#0B1220",
      },
      badge: {
        padding: "3px 8px",
        borderRadius: 999,
        background: "rgba(37,99,235,0.10)",
        border: "1px solid rgba(37,99,235,0.16)",
        color: "#1D4ED8",
        fontSize: 12,
        fontWeight: 900,
      },
      meta: {
        marginTop: 4,
        color: "#64748B",
        fontSize: 13,
        fontWeight: 750,
        display: "grid",
        gap: 4,
      },

      statRow: {
        marginTop: 14,
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: 10,
      },
      statBox: {
        borderRadius: 12,
        background: "#F8FAFC",
        border: "1px solid #EEF2F7",
        padding: 12,
      },
      statLabel: {
        fontSize: 12,
        letterSpacing: "0.10em",
        fontWeight: 950,
        color: "#64748B",
      },
      statValue: {
        marginTop: 6,
        fontSize: 18,
        fontWeight: 950,
        color: "#0B1220",
      },

      actions: {
        marginTop: 14,
        display: "grid",
        gridTemplateColumns: "1fr 44px",
        gap: 10,
        alignItems: "center",
      },
      startBtn: {
        height: 40,
        borderRadius: 10,
        border: "1px solid rgba(22, 93, 236, 0.22)",
        background: "#165DEC",
        color: "#FFFFFF",
        fontWeight: 950,
        cursor: "pointer",
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 10,
      },
      ghostBtn: {
        height: 40,
        width: 44,
        borderRadius: 10,
        border: "1px solid #E2E8F0",
        background: "#FFFFFF",
        color: "#334155",
        display: "grid",
        placeItems: "center",
        cursor: "pointer",
      },

      rightFoot: {
        display: "inline-flex",
        alignItems: "center",
        gap: 10,
        color: "#94A3B8",
        fontSize: 13,
        fontWeight: 750,
      },

      responsive: `
        @media (max-width: 860px) {
          .__cql_card { grid-template-columns: 1fr !important; }
          .__cql_right { border-left: none !important; border-top: 1px solid #EEF2F7 !important; }
        }
      `,
    }),
    []
  );

  // UI-only helpers (safe fallbacks; does not affect behavior)
  const displayName = c?.name || c?.fullName || c?.username || "Khách hàng";
  const displayPhone = c?.phone || phone || "(—)";
  const memberTier =
    (c?.tier || c?.memberTier || c?.membership || "").toString().trim() ||
    "Thành viên";

  return (
    <div style={styles.wrap}>
      <style>{styles.responsive}</style>

      <section
        style={styles.card}
        className="__cql_card"
        aria-label="Tra cứu khách hàng"
      >
        {/* LEFT */}
        <div style={styles.left}>
          <div style={styles.kicker}>POS • BÁN HÀNG</div>
          <h2 style={styles.title}>Tra cứu khách hàng</h2>
          <p style={styles.subtitle}>Tìm theo số điện thoại hoặc mã tích điểm.</p>

          <div style={styles.label}>Số điện thoại</div>

          <div
            style={styles.lookupRow}
            role="group"
            aria-label="Tra cứu theo số điện thoại"
          >
            <div style={styles.inputCell}>
              <div style={styles.phoneIcon} aria-hidden="true">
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
                style={styles.input}
                inputMode="tel"
                aria-label="Số điện thoại"
              />
            </div>

            <button
              type="button"
              onClick={find}
              style={styles.btn}
              aria-label="Tra cứu"
            >
              <span style={styles.btnIcon} aria-hidden="true">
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
            style={styles.addLink}
            aria-label="Thêm khách hàng mới"
          >
            <span style={styles.plus} aria-hidden="true">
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
        <div style={styles.right} className="__cql_right">
          <div style={styles.resultCard} aria-label="Kết quả khách hàng">
            <div style={styles.resultInner}>
              <div style={styles.topRow}>
                <div style={styles.okCircle} aria-hidden="true">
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
                  <div style={styles.nameRow}>
                    <h3 style={styles.name}>
                      {c ? displayName : "Chưa chọn khách hàng"}
                    </h3>
                    {c && <span style={styles.badge}>{memberTier}</span>}
                  </div>

                  <div style={styles.meta}>
                    <div>
                      {c
                        ? displayPhone
                        : "Hãy tra cứu theo số điện thoại để chọn khách hàng."}
                    </div>
                    <div style={{ color: "#94A3B8" }}>
                      {c ? "Lần ghé gần nhất: —" : " "}
                    </div>
                  </div>
                </div>
              </div>

              <div style={styles.statRow} aria-label="Chỉ số khách hàng">
                <div style={styles.statBox}>
                  <div style={styles.statLabel}>TÍCH ĐIỂM</div>
                  <div style={styles.statValue}>
                    {c?.rewards != null ? `$${Number(c.rewards).toFixed(2)}` : "—"}
                  </div>
                </div>
                <div style={styles.statBox}>
                  <div style={styles.statLabel}>ĐƠN THUỐC CÒN HIỆU LỰC</div>
                  <div style={styles.statValue}>
                    {c?.activeRx != null ? `${c.activeRx} đơn` : "—"}
                  </div>
                </div>
              </div>

              {/* UI only buttons - keep behavior intact.
                  The only required behavior here is lookup + onSelect(res).
                  So these buttons are presentational (no navigation) */}
              <div style={styles.actions}>
                <button
                  type="button"
                  style={styles.startBtn}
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
                  style={styles.ghostBtn}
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

          <div style={styles.rightFoot}>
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
