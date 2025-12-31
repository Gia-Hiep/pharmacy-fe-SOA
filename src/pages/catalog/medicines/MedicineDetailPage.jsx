import React, { useEffect, useMemo, useState } from "react";
import { catalogApi } from "../../../api/catalogApi";
import { useNavigate, useParams } from "react-router-dom";

export default function MedicineDetailPage() {
  const nav = useNavigate();
  const { id } = useParams();
  const [m, setM] = useState(null);
  const [err, setErr] = useState("");

  const load = async () => {
    setErr("");
    try {
      const data = await catalogApi.getMedicine(id);
      setM(data);
    } catch (e) {
      setErr(e?.response?.data?.message || e?.message || "Tải dữ liệu thất bại");
    }
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const styles = useMemo(
    () => ({
      page: {
        maxWidth: 1180,
        margin: "0 auto",
        padding: "24px 18px 48px",
        fontFamily:
          "system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif",
        color: "#0F172A",
      },

      breadcrumbRow: {
        display: "flex",
        alignItems: "center",
        gap: 10,
        color: "#64748B",
        fontSize: 14,
        fontWeight: 800,
        marginBottom: 14,
      },
      crumbSep: { color: "#CBD5E1" },
      crumbLink: {
        color: "#64748B",
        textDecoration: "none",
      },
      crumbActive: {
        color: "#1D4ED8",
        textDecoration: "none",
        fontWeight: 900,
      },

      header: {
        display: "flex",
        alignItems: "flex-start",
        justifyContent: "space-between",
        gap: 14,
        marginBottom: 18,
      },
      titleWrap: { minWidth: 0 },
      title: {
        margin: 0,
        fontSize: 36,
        fontWeight: 950,
        letterSpacing: "-0.03em",
        color: "#0B1220",
      },
      subtitle: {
        margin: "6px 0 0",
        fontSize: 15,
        fontWeight: 750,
        color: "#64748B",
      },
      headerActions: { display: "flex", gap: 10, flexWrap: "wrap" },

      btn: {
        height: 40,
        padding: "0 14px",
        borderRadius: 10,
        border: "1px solid #D7E2F2",
        background: "#FFFFFF",
        fontWeight: 900,
        cursor: "pointer",
        color: "#0F172A",
        display: "inline-flex",
        alignItems: "center",
        gap: 10,
      },
      btnPrimary: {
        height: 40,
        padding: "0 16px",
        borderRadius: 10,
        border: "1px solid rgba(22, 93, 236, 0.20)",
        background: "#165DEC",
        color: "#FFFFFF",
        fontWeight: 950,
        cursor: "pointer",
        display: "inline-flex",
        alignItems: "center",
        gap: 10,
        boxShadow: "0 14px 30px rgba(22, 93, 236, 0.18)",
      },

      err: {
        marginTop: 10,
        padding: "10px 12px",
        borderRadius: 10,
        background: "rgba(239, 68, 68, 0.10)",
        border: "1px solid rgba(239, 68, 68, 0.22)",
        color: "#B91C1C",
        fontWeight: 850,
        fontSize: 14,
      },
      loading: { marginTop: 10, color: "#64748B", fontWeight: 800 },

      layout: {
        display: "grid",
        gridTemplateColumns: "320px 1fr",
        gap: 18,
        marginTop: 10,
      },

      card: {
        background: "#FFFFFF",
        border: "1px solid #E6EDF7",
        borderRadius: 14,
        boxShadow: "0 14px 30px rgba(15, 23, 42, 0.06)",
        overflow: "hidden",
      },

      // left summary card
      imageArea: {
        height: 220,
        background:
          "linear-gradient(140deg, rgba(215,136,86,0.95), rgba(131,67,35,0.95))",
        position: "relative",
      },
      stockPill: {
        position: "absolute",
        right: 12,
        top: 12,
        padding: "6px 10px",
        borderRadius: 999,
        fontSize: 12,
        fontWeight: 900,
        color: "#0F766E",
        background: "rgba(16, 185, 129, 0.16)",
        border: "1px solid rgba(16, 185, 129, 0.25)",
      },
      leftBody: { padding: 16 },
      priceLabel: { fontSize: 13, fontWeight: 900, color: "#64748B" },
      priceRow: {
        display: "flex",
        alignItems: "baseline",
        justifyContent: "space-between",
        gap: 10,
        marginTop: 4,
      },
      price: { fontSize: 34, fontWeight: 950, color: "#0B1220" },
      perUnit: { fontSize: 12, fontWeight: 800, color: "#94A3B8" },
      statsRow: {
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: 12,
        marginTop: 12,
      },
      statBox: {
        padding: 12,
        borderRadius: 12,
        background: "#F8FAFC",
        border: "1px solid #EEF2F7",
      },
      statLabel: {
        fontSize: 12,
        fontWeight: 950,
        letterSpacing: "0.06em",
        color: "#64748B",
      },
      statValue: {
        marginTop: 6,
        fontSize: 18,
        fontWeight: 950,
        color: "#0B1220",
      },
      statUnit: { fontSize: 13, fontWeight: 850, color: "#94A3B8" },
      reorderValue: { color: "#EA580C" },

      // classifications
      classWrap: { padding: 16 },
      classTitle: { margin: 0, fontSize: 16, fontWeight: 950, color: "#0B1220" },
      pillRow: { display: "flex", flexWrap: "wrap", gap: 8, marginTop: 12 },
      pill: {
        padding: "6px 10px",
        borderRadius: 10,
        fontSize: 12.5,
        fontWeight: 900,
        border: "1px solid #E2E8F0",
        background: "#F8FAFC",
        color: "#334155",
      },
      pillRx: {
        border: "1px solid rgba(249, 115, 22, 0.30)",
        background: "rgba(249, 115, 22, 0.10)",
        color: "#C2410C",
        display: "inline-flex",
        gap: 6,
        alignItems: "center",
      },
      pillGeneric: {
        border: "1px solid rgba(59, 130, 246, 0.28)",
        background: "rgba(59, 130, 246, 0.10)",
        color: "#1D4ED8",
      },

      // right section cards
      sectionHeader: {
        display: "flex",
        alignItems: "center",
        gap: 10,
        padding: "14px 16px",
        borderBottom: "1px solid #EEF2F7",
      },
      sectionIcon: {
        width: 26,
        height: 26,
        borderRadius: 9,
        display: "grid",
        placeItems: "center",
        background: "rgba(22, 93, 236, 0.10)",
        border: "1px solid rgba(22, 93, 236, 0.18)",
        color: "#165DEC",
        flex: "0 0 auto",
      },
      sectionTitle: {
        margin: 0,
        fontSize: 16,
        fontWeight: 950,
        color: "#0B1220",
      },
      sectionBody: { padding: "14px 16px 16px" },
      infoGrid: {
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: 18,
      },
      field: { display: "flex", flexDirection: "column", gap: 6 },
      fieldLabel: { fontSize: 13, fontWeight: 900, color: "#64748B" },
      fieldValue: { fontSize: 14, fontWeight: 900, color: "#0F172A" },
      mutedValue: { color: "#334155", fontWeight: 800 },

      miniCode: {
        display: "inline-flex",
        alignItems: "center",
        padding: "4px 8px",
        borderRadius: 9,
        border: "1px solid #E2E8F0",
        background: "#F8FAFC",
        fontSize: 12.5,
        fontWeight: 900,
        color: "#334155",
        width: "fit-content",
      },

      clinicalGrid: {
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: 14,
        marginTop: 12,
      },
      clinicalBox: {
        padding: 14,
        borderRadius: 12,
        background: "#F8FAFC",
        border: "1px solid #EEF2F7",
      },
      bullets: {
        margin: 0,
        paddingLeft: 18,
        color: "#0F172A",
        fontWeight: 800,
        lineHeight: 1.6,
        fontSize: 13.5,
      },

      warn: {
        marginTop: 14,
        padding: 14,
        borderRadius: 12,
        background: "rgba(249, 115, 22, 0.10)",
        border: "1px solid rgba(249, 115, 22, 0.22)",
        color: "#9A3412",
        display: "flex",
        gap: 12,
        alignItems: "flex-start",
        fontWeight: 850,
      },
      warnIcon: {
        width: 26,
        height: 26,
        borderRadius: 10,
        background: "rgba(249, 115, 22, 0.16)",
        display: "grid",
        placeItems: "center",
        flex: "0 0 auto",
        color: "#EA580C",
      },
      warnTitle: { fontWeight: 950, marginBottom: 4, color: "#9A3412" },

      footerBar: {
        marginTop: 26,
        paddingTop: 16,
        borderTop: "1px solid #E6EDF7",
        display: "flex",
        justifyContent: "space-between",
        gap: 10,
        color: "#64748B",
        fontWeight: 800,
        fontSize: 13,
        flexWrap: "wrap",
      },
      footerLinks: { display: "flex", gap: 18 },
      footerLink: {
        color: "#64748B",
        textDecoration: "none",
        fontWeight: 900,
      },

      responsive: `
        @media (max-width: 980px){
          .__layout{ grid-template-columns: 1fr; }
          .__infoGrid{ grid-template-columns: 1fr; }
          .__clinicalGrid{ grid-template-columns: 1fr; }
        }
      `,
    }),
    []
  );

  const fmtMoney = (v) => {
    const n = Number(v);
    if (!Number.isFinite(n)) return v ?? "";
    return n.toLocaleString(undefined, { style: "currency", currency: "USD" });
  };

  const fmtText = (v) => (v == null ? "" : String(v));

  // very light "best-effort" mapping for reference-like stats (no logic changes)
  const stockQty = m?.stockQty ?? m?.stock ?? m?.quantity ?? null;
  const reorderLevel = m?.reorderLevel ?? m?.reorder ?? null;
  const inStock = stockQty == null ? true : Number(stockQty) > 0;

  const splitBullets = (text) => {
    const t = (text || "").trim();
    if (!t) return [];
    // try to split by new lines, bullets, or periods
    const lines = t
      .split(/\n|•|-\s+/g)
      .map((s) => s.trim())
      .filter(Boolean);
    if (lines.length >= 2) return lines;
    return t
      .split(".")
      .map((s) => s.trim())
      .filter(Boolean)
      .slice(0, 5);
  };

  const usageItems = splitBullets(m?.usageInstructions);
  const sideItems = splitBullets(m?.sideEffects);

  return (
    <div style={styles.page}>
      <style>{styles.responsive}</style>

      <nav style={styles.breadcrumbRow} aria-label="Breadcrumb">
        <span aria-hidden="true">🏠</span>
        <span style={styles.crumbSep}>/</span>
        <a href="#" onClick={(e) => e.preventDefault()} style={styles.crumbLink}>
          Kho
        </a>
        <span style={styles.crumbSep}>/</span>
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault();
            nav("/catalog/medicines");
          }}
          style={styles.crumbLink}
        >
          Thuốc
        </a>
        <span style={styles.crumbSep}>/</span>
        <a href="#" onClick={(e) => e.preventDefault()} style={styles.crumbActive}>
          {m?.name || "Thuốc"}
        </a>
      </nav>

      <header style={styles.header}>
        <div style={styles.titleWrap}>
          <h1 style={styles.title}>{m?.name || "Thuốc"}</h1>
          <p style={styles.subtitle}>Thông tin chi tiết và trạng thái tồn kho</p>
        </div>

          <div style={styles.headerActions}>
          <button
            type="button"
            style={styles.btn}
            onClick={() => nav(`/catalog/medicines/${id}/edit`)}
            aria-label="Edit"
          >
            <span aria-hidden="true" style={{ display: "inline-flex" }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path
                  d="M4 20h4l10.5-10.5a2 2 0 0 0 0-2.8l-1.2-1.2a2 2 0 0 0-2.8 0L4 16v4Z"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
            Sửa
          </button>

          <button
            type="button"
            style={styles.btnPrimary}
            onClick={() => nav(`/catalog/medicines/${id}/price`)}
          >
            <span aria-hidden="true" style={{ display: "inline-flex" }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path
                  d="M6 7h12v10H6V7Zm3 3h6"
                  stroke="white"
                  strokeWidth="2.4"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
            Cập nhật giá
          </button>
        </div>
      </header>

      {err && <div style={styles.err}>{err}</div>}
      {!m && !err && <div style={styles.loading}>Đang tải...</div>}

      {m && (
        <>
          <div style={styles.layout} className="__layout">
            {/* LEFT */}
            <aside style={{ display: "grid", gap: 16 }}>
              <div style={styles.card}>
                <div style={styles.imageArea}>
                  <div style={styles.stockPill}>{inStock ? "Còn hàng" : "Hết hàng"}</div>
                </div>

                <div style={styles.leftBody}>
                  <div style={styles.priceLabel}>Giá bán</div>
                  <div style={styles.priceRow}>
                    <div style={styles.price}>{fmtMoney(m.salePrice)}</div>
                    <div style={styles.perUnit}>/ đơn vị</div>
                  </div>

                  <div style={styles.statsRow}>
                    <div style={styles.statBox}>
                      <div style={styles.statLabel}>SỐ LƯỢNG TỒN</div>
                      <div style={styles.statValue}>
                        {stockQty == null ? "—" : Number(stockQty).toLocaleString()}
                        <span style={styles.statUnit}> {stockQty == null ? "" : "đơn vị"}</span>
                      </div>
                    </div>

                    <div style={styles.statBox}>
                      <div style={styles.statLabel}>MỨC ĐẶT LẠI</div>
                      <div style={{ ...styles.statValue, ...styles.reorderValue }}>
                        {reorderLevel == null
                          ? "—"
                          : Number(reorderLevel).toLocaleString()}{" "}
                        <span style={styles.statUnit}>(đơn vị)</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div style={styles.card}>
                <div style={styles.classWrap}>
                  <h3 style={styles.classTitle}>Phân loại</h3>
                  <div style={styles.pillRow}>
                    {m.rx && (
                      <span style={{ ...styles.pill, ...styles.pillRx }}>
                        <span aria-hidden="true">⛨</span> Yêu cầu đơn thuốc
                      </span>
                    )}
                    <span style={styles.pill}>Kháng sinh</span>
                    <span style={styles.pill}>Uống</span>
                    <span style={{ ...styles.pill, ...styles.pillGeneric }}>Generic</span>
                  </div>
                </div>
              </div>
            </aside>

            {/* RIGHT */}
            <main style={{ display: "grid", gap: 16 }}>
              {/* General Information */}
              <section style={styles.card} aria-label="General Information">
                <div style={styles.sectionHeader}>
                  <div style={styles.sectionIcon} aria-hidden="true">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                      <path
                        d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Z"
                        stroke="currentColor"
                        strokeWidth="2.2"
                      />
                      <path
                        d="M12 10v7"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                      />
                      <path
                        d="M12 7.2h.01"
                        stroke="currentColor"
                        strokeWidth="3.2"
                        strokeLinecap="round"
                      />
                    </svg>
                  </div>
                  <h2 style={styles.sectionTitle}>Thông tin chung</h2>
                </div>

                <div style={styles.sectionBody}>
                  <div style={styles.infoGrid} className="__infoGrid">
                    <div style={styles.field}>
                      <div style={styles.fieldLabel}>Mã / SKU</div>
                      <div style={styles.fieldValue}>{fmtText(m.code)}</div>
                    </div>

                    <div style={styles.field}>
                      <div style={styles.fieldLabel}>Tên gốc</div>
                      <div style={styles.fieldValue}>
                        {m.genericName ? fmtText(m.genericName) : <span style={styles.mutedValue}>—</span>}
                      </div>
                    </div>

                    <div style={styles.field}>
                      <div style={styles.fieldLabel}>Nhà sản xuất</div>
                      <div style={styles.fieldValue}>
                        {m.manufacturer ? fmtText(m.manufacturer) : <span style={styles.mutedValue}>—</span>}
                      </div>
                    </div>

                    <div style={styles.field}>
                      <div style={styles.fieldLabel}>Danh mục</div>
                      <div style={styles.fieldValue}>
                        {m.categoryId != null ? (
                          <span style={styles.mutedValue}>#{m.categoryId}</span>
                        ) : (
                          <span style={styles.mutedValue}>—</span>
                        )}
                      </div>
                    </div>

                    <div style={styles.field}>
                      <div style={styles.fieldLabel}>Đơn vị tính</div>
                      <div style={styles.fieldValue}>{fmtText(m.unit)}</div>
                    </div>

                    <div style={styles.field}>
                      <div style={styles.fieldLabel}>Mã vạch / UPC</div>
                      {m.barcode ? (
                        <span style={styles.miniCode}>{m.barcode}</span>
                      ) : (
                        <span style={styles.mutedValue}>—</span>
                      )}
                    </div>
                  </div>
                </div>
              </section>

              {/* Clinical Details */}
              <section style={styles.card} aria-label="Clinical Details">
                <div style={styles.sectionHeader}>
                  <div style={styles.sectionIcon} aria-hidden="true">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                      <path
                        d="M12 7v10M7 12h10"
                        stroke="currentColor"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                      />
                      <path
                        d="M7 4h10v16H7V4Z"
                        stroke="currentColor"
                        strokeWidth="2.1"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                  <h2 style={styles.sectionTitle}>Thông tin lâm sàng</h2>
                </div>

                <div style={styles.sectionBody}>
                  <div style={styles.field}>
                    <div style={styles.fieldLabel}>Mô tả</div>
                    <div style={{ ...styles.fieldValue, fontWeight: 800, color: "#334155", lineHeight: 1.7 }}>
                      {m.description ? fmtText(m.description) : "—"}
                    </div>
                  </div>

                  <div style={styles.clinicalGrid} className="__clinicalGrid">
                    <div style={styles.clinicalBox}>
                      <div style={{ ...styles.fieldLabel, marginBottom: 8 }}>
                        Hướng dẫn sử dụng
                      </div>
                      {usageItems.length > 0 ? (
                        <ul style={styles.bullets}>
                          {usageItems.map((it, idx) => (
                            <li key={idx}>{it}</li>
                          ))}
                        </ul>
                      ) : (
                        <div style={styles.mutedValue}>—</div>
                      )}
                    </div>

                    <div style={styles.clinicalBox}>
                      <div style={{ ...styles.fieldLabel, marginBottom: 8 }}>
                        Tác dụng phụ
                      </div>
                      {sideItems.length > 0 ? (
                        <ul style={styles.bullets}>
                          {sideItems.map((it, idx) => (
                            <li key={idx}>{it}</li>
                          ))}
                        </ul>
                      ) : (
                        <div style={styles.mutedValue}>—</div>
                      )}
                    </div>
                  </div>

                  {/* purely visual warning block like reference */}
                  <div style={styles.warn} role="note" aria-label="Cảnh báo tương tác thuốc">
                    <div style={styles.warnIcon} aria-hidden="true">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                        <path
                          d="M12 3 1.8 20h20.4L12 3Z"
                          stroke="currentColor"
                          strokeWidth="2.2"
                          strokeLinejoin="round"
                        />
                        <path
                          d="M12 9v5"
                          stroke="currentColor"
                          strokeWidth="2.2"
                          strokeLinecap="round"
                        />
                        <path
                          d="M12 17.2h.01"
                          stroke="currentColor"
                          strokeWidth="3.2"
                          strokeLinecap="round"
                        />
                      </svg>
                    </div>
                    <div>
                      <div style={styles.warnTitle}>Cảnh báo tương tác</div>
                      <div style={{ fontWeight: 800, color: "#9A3412" }}>
                        Có thể tương tác với thuốc làm loãng máu và một số kháng sinh khác. Luôn kiểm tra lịch sử bệnh nhân.
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              <div style={{ display: "flex", justifyContent: "flex-start" }}>
                <button type="button" style={styles.btn} onClick={() => nav(-1)}>
                  ← Quay lại
                </button>
              </div>
            </main>
          </div>

          <div style={styles.footerBar}>
            <div>Cập nhật lần cuối: {m?.updatedAt ? fmtText(m.updatedAt) : "—"}</div>
            <div style={styles.footerLinks}>
              <a href="#" onClick={(e) => e.preventDefault()} style={styles.footerLink}>
                Lịch sử
              </a>
              <a href="#" onClick={(e) => e.preventDefault()} style={styles.footerLink}>
                Thông tin nhà cung cấp
              </a>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
