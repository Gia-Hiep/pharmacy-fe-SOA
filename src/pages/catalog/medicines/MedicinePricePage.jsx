import React, { useEffect, useMemo, useState } from "react";
import { catalogApi } from "../../../api/catalogApi";
import { useNavigate, useParams } from "react-router-dom";

export default function MedicinePricePage() {
  const nav = useNavigate();
  const { id } = useParams();
  const [m, setM] = useState(null);
  const [newPrice, setNewPrice] = useState("");
  const [err, setErr] = useState("");
  const [msg, setMsg] = useState("");

  useEffect(() => {
    (async () => {
      setErr("");
      try {
        const data = await catalogApi.getMedicine(id);
        setM(data);
        setNewPrice(String(data.salePrice ?? ""));
      } catch (e) {
        setErr(e?.response?.data?.message || e?.message || "Tải dữ liệu thất bại");
      }
    })();
  }, [id]);

  const submit = async (e) => {
    e.preventDefault();
    setErr("");
    setMsg("");
    try {
      const p = Number(newPrice);
      if (Number.isNaN(p) || p < 0) throw new Error("newPrice invalid");
      await catalogApi.updatePrice(id, p);
      setMsg("Cập nhật giá thành công");
      nav(`/catalog/medicines/${id}`);
    } catch (e) {
      setErr(e?.response?.data?.message || e?.message || "Cập nhật giá thất bại");
    }
  };

  const styles = useMemo(
    () => ({
      page: {
        maxWidth: 980,
        margin: "0 auto",
        padding: "28px 18px 70px",
        fontFamily:
          "system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif",
        color: "#0F172A",
      },

      breadcrumb: {
        display: "flex",
        alignItems: "center",
        gap: 10,
        fontSize: 14,
        fontWeight: 900,
        color: "#64748B",
        marginBottom: 18,
      },
      crumbSep: { color: "#CBD5E1" },
      crumbLink: { color: "#64748B", textDecoration: "none" },
      crumbActive: { color: "#0B1220", textDecoration: "none", fontWeight: 950 },

      header: { marginBottom: 18 },
      title: {
        margin: 0,
        fontSize: 42,
        fontWeight: 950,
        letterSpacing: "-0.03em",
        color: "#0B1220",
      },
      subtitle: {
        margin: "6px 0 0",
        fontSize: 16,
        fontWeight: 800,
        color: "#64748B",
      },

      alertErr: {
        padding: "10px 12px",
        borderRadius: 10,
        background: "rgba(239, 68, 68, 0.10)",
        border: "1px solid rgba(239, 68, 68, 0.22)",
        color: "#B91C1C",
        fontWeight: 850,
        fontSize: 14,
        marginBottom: 12,
      },
      alertOk: {
        padding: "10px 12px",
        borderRadius: 10,
        background: "rgba(34, 197, 94, 0.10)",
        border: "1px solid rgba(34, 197, 94, 0.20)",
        color: "#166534",
        fontWeight: 850,
        fontSize: 14,
        marginBottom: 12,
      },

      card: {
        background: "#FFFFFF",
        border: "1px solid #E6EDF7",
        borderRadius: 14,
        boxShadow: "0 14px 30px rgba(15, 23, 42, 0.06)",
        overflow: "hidden",
      },

      cardHeader: {
        padding: "18px 22px",
        borderBottom: "1px solid #EEF2F7",
      },
      cardHeaderLabel: {
        fontSize: 12,
        fontWeight: 950,
        letterSpacing: "0.08em",
        color: "#1D4ED8",
        margin: 0,
      },

      detailsGrid: {
        marginTop: 14,
        display: "grid",
        gridTemplateColumns: "1fr 1fr 1fr",
        gap: 16,
      },
      detailLabel: { fontSize: 14, fontWeight: 900, color: "#334155" },
      detailValue: { marginTop: 6, fontSize: 18, fontWeight: 950, color: "#0B1220" },

      priceRow: { display: "flex", alignItems: "center", gap: 10 },
      priceValue: { fontSize: 18, fontWeight: 950, color: "#0B1220" },
      statusPill: {
        display: "inline-flex",
        alignItems: "center",
        padding: "5px 10px",
        borderRadius: 999,
        background: "rgba(34, 197, 94, 0.14)",
        border: "1px solid rgba(34, 197, 94, 0.22)",
        color: "#166534",
        fontWeight: 950,
        fontSize: 12.5,
      },

      body: { padding: "18px 22px 10px" },

      formRow: {
        display: "grid",
        gridTemplateColumns: "1.15fr 1fr",
        gap: 18,
        alignItems: "start",
      },

      field: { display: "flex", flexDirection: "column", gap: 8 },
      label: { fontSize: 14, fontWeight: 950, color: "#0F172A" },
      help: { fontSize: 13, fontWeight: 800, color: "#1D4ED8" },

      moneyInputWrap: {
        border: "1px solid #CFE0FF",
        background: "#FFFFFF",
        borderRadius: 12,
        padding: 12,
        display: "flex",
        alignItems: "center",
        gap: 12,
        boxShadow: "0 0 0 4px rgba(22, 93, 236, 0.08)",
      },
      moneySign: {
        fontSize: 18,
        fontWeight: 950,
        color: "#165DEC",
        paddingLeft: 4,
      },
      moneyInput: {
        flex: 1,
        height: 42,
        border: "none",
        outline: "none",
        fontSize: 28,
        fontWeight: 950,
        color: "#0B1220",
        background: "transparent",
      },
      moneySuffix: {
        fontSize: 14,
        fontWeight: 950,
        color: "#1D4ED8",
        padding: "8px 10px",
        borderRadius: 10,
        background: "#F1F6FF",
        border: "1px solid #E2ECFF",
      },

      changeBox: {
        border: "1px dashed #C7D2FE",
        background: "#F8FAFF",
        borderRadius: 12,
        padding: 14,
        minHeight: 78,
        display: "flex",
        justifyContent: "space-between",
        gap: 12,
        alignItems: "center",
      },
      changeLabel: {
        fontSize: 12,
        fontWeight: 950,
        letterSpacing: "0.07em",
        color: "#334155",
      },
      changeValue: { marginTop: 6, fontSize: 18, fontWeight: 950, color: "#64748B" },
      arrow: { color: "#CBD5E1", fontSize: 28, fontWeight: 900, lineHeight: 1 },

      reasonRow: { marginTop: 18 },
      select: {
        height: 46,
        borderRadius: 12,
        border: "1px solid #E6EDF7",
        background: "#FFFFFF",
        padding: "0 12px",
        outline: "none",
        fontSize: 14,
        fontWeight: 850,
        color: "#0F172A",
      },
      optional: { fontWeight: 850, color: "#1D4ED8" },

      footer: {
        padding: "16px 22px",
        borderTop: "1px solid #EEF2F7",
        display: "flex",
        justifyContent: "flex-end",
        gap: 12,
        background: "#FFFFFF",
      },
      btn: {
        height: 40,
        padding: "0 18px",
        borderRadius: 10,
        border: "1px solid #D7E2F2",
        background: "#FFFFFF",
        fontWeight: 950,
        cursor: "pointer",
        color: "#0F172A",
      },
      btnPrimary: {
        height: 40,
        padding: "0 18px",
        borderRadius: 10,
        border: "1px solid rgba(22, 93, 236, 0.20)",
        background: "#165DEC",
        color: "#FFFFFF",
        fontWeight: 950,
        cursor: "pointer",
        boxShadow: "0 14px 30px rgba(22, 93, 236, 0.18)",
        display: "inline-flex",
        alignItems: "center",
        gap: 10,
      },

      infoBar: {
        display: "flex",
        alignItems: "center",
        gap: 10,
        marginTop: 14,
        color: "#64748B",
        fontWeight: 800,
        fontSize: 14,
      },
      infoDot: {
        width: 18,
        height: 18,
        borderRadius: 999,
        background: "#EEF2FF",
        border: "1px solid #E0E7FF",
        display: "grid",
        placeItems: "center",
        color: "#4338CA",
        fontWeight: 950,
        fontSize: 12,
      },
      link: { color: "#1D4ED8", textDecoration: "none", fontWeight: 900 },

      responsive: `
        @media (max-width: 980px){
          .__detailsGrid { grid-template-columns: 1fr; }
          .__formRow { grid-template-columns: 1fr; }
        }
      `,
    }),
    []
  );

  const current = Number(m?.salePrice ?? 0);
  const next = Number(newPrice || 0);
  const diffValid = !Number.isNaN(next) && !Number.isNaN(current);
  const diff = diffValid ? next - current : null;

  return (
    <div style={styles.page}>
      <style>{styles.responsive}</style>

      <nav style={styles.breadcrumb} aria-label="Breadcrumb">
        <a
          href="#"
          style={styles.crumbLink}
          onClick={(e) => {
            e.preventDefault();
            nav("/catalog/medicines");
          }}
        >
          Kho
        </a>
        <span style={styles.crumbSep}>/</span>
        <a
          href="#"
          style={styles.crumbLink}
          onClick={(e) => {
            e.preventDefault();
            nav("/catalog/medicines");
          }}
        >
          Thuốc
        </a>
        <span style={styles.crumbSep}>/</span>
        <span style={styles.crumbActive}>Cập nhật giá</span>
      </nav>

      <header style={styles.header}>
        <h1 style={styles.title}>Cập nhật giá</h1>
        <p style={styles.subtitle}>
          Điều chỉnh giá bán cho từng sản phẩm thuốc.
        </p>
      </header>

      {err && <div style={styles.alertErr}>{err}</div>}
      {msg && <div style={styles.alertOk}>{msg}</div>}

      <div style={styles.card}>
        <div style={styles.cardHeader}>
          <p style={styles.cardHeaderLabel}>THÔNG TIN SẢN PHẨM HIỆN TẠI</p>

          <div style={styles.detailsGrid} className="__detailsGrid">
            <div>
              <div style={styles.detailLabel}>Tên thuốc</div>
              <div style={styles.detailValue}>{m?.name || "—"}</div>
            </div>

            <div>
              <div style={styles.detailLabel}>Mã SKU</div>
              <div style={styles.detailValue}>{m?.code || "—"}</div>
            </div>

            <div>
              <div style={styles.detailLabel}>Giá hiện tại</div>
              <div style={styles.priceRow}>
                <div style={styles.priceValue}>
                  {m ? `${Number(m.salePrice ?? 0).toLocaleString("vi-VN")} ₫` : "—"}
                </div>
                <span style={styles.statusPill}>Đang hoạt động</span>
              </div>
            </div>
          </div>
        </div>

        <form onSubmit={submit}>
          <div style={styles.body}>
            <div style={styles.formRow} className="__formRow">
              <div style={styles.field}>
                <label style={styles.label}>Giá mới</label>

                <div style={styles.moneyInputWrap}>
                  <span style={styles.moneySign} aria-hidden="true">
                    ₫
                  </span>
                  <input
                    type="number"
                    inputMode="decimal"
                    placeholder="0"
                    value={newPrice}
                    onChange={(e) => setNewPrice(e.target.value)}
                    style={styles.moneyInput}
                  />
                  <span style={styles.moneySuffix}>VND</span>
                </div>

                <div style={styles.help}>
                  Nhập giá bán lẻ mới (đã bao gồm thuế).
                </div>
              </div>

              <div style={styles.field}>
                <div style={{ height: 22 }} />
                <div style={styles.changeBox} aria-label="Thay đổi giá">
                  <div>
                    <div style={styles.changeLabel}>THAY ĐỔI GIÁ</div>
                    <div style={styles.changeValue}>
                      {m && diffValid ? (
                        <>
                          {diff === 0
                            ? "—"
                            : `${diff > 0 ? "+" : ""}${diff.toLocaleString("vi-VN")} ₫`}
                        </>
                      ) : (
                        "--"
                      )}
                    </div>
                  </div>
                  <div style={styles.arrow} aria-hidden="true">
                    →
                  </div>
                </div>
              </div>
            </div>

            <div style={styles.reasonRow}>
              <label style={styles.label}>
                Lý do cập nhật{" "}
                <span style={styles.optional}>(Không bắt buộc)</span>
              </label>
              {/* purely UI: options are placeholders, no logic/state changes required */}
              <select style={styles.select} defaultValue="">
                <option value="" disabled>
                  Chọn lý do...
                </option>
                <option value="supplier">Thay đổi giá từ nhà cung cấp</option>
                <option value="promotion">Khuyến mãi / giảm giá</option>
                <option value="correction">Điều chỉnh dữ liệu sai</option>
                <option value="other">Khác</option>
              </select>
            </div>
          </div>

          <div style={styles.footer}>
            <button type="button" style={styles.btn} onClick={() => nav(-1)}>
              Hủy
            </button>
            <button type="submit" style={styles.btnPrimary}>
              <span aria-hidden="true" style={{ display: "inline-flex" }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M5 7h11l3 3v9a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V7Z"
                    stroke="white"
                    strokeWidth="2.2"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M7 7V4h10v6"
                    stroke="white"
                    strokeWidth="2.2"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M8 20v-6h8v6"
                    stroke="white"
                    strokeWidth="2.2"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              Lưu thay đổi
            </button>
          </div>
        </form>
      </div>

      <div style={styles.infoBar}>
        <span style={styles.infoDot} aria-hidden="true">
          i
        </span>
        <span>
          Cập nhật sẽ được áp dụng ngay lập tức trên hệ thống POS.{" "}
          <a
            href="#"
            style={styles.link}
            onClick={(e) => {
              e.preventDefault();
            }}
          >
            Xem lịch sử giá
          </a>
          .
        </span>
      </div>
    </div>
  );
}
