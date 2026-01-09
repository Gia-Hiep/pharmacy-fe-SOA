import React, { useEffect, useState } from "react";
import { catalogApi } from "../../../api/catalogApi";
import { useNavigate, useParams, Link } from "react-router-dom";
import "../../../assets/styles/catalog.css";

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

  const fmtMoney = (v) => {
    const n = Number(v);
    if (!Number.isFinite(n)) return v ?? "";
    return n.toLocaleString("vi-VN", { style: "currency", currency: "VND" });
  };

  const fmtText = (v) => (v == null ? "" : String(v));

  // Determine stock status logic (same as before)
  const stockQty = m?.stockQty ?? m?.stock ?? m?.quantity ?? null;
  const reorderLevel = m?.reorderLevel ?? m?.reorder ?? null;
  const inStock = stockQty == null ? true : Number(stockQty) > 0;

  const splitBullets = (text) => {
    const t = (text || "").trim();
    if (!t) return [];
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
    <div className="cm-page">
      <nav className="cm-breadcrumb" aria-label="Breadcrumb">
        <Link to="/dashboard" className="cm-crumb-link">
          <span aria-hidden="true">🏠</span>
        </Link>
        <span className="cm-crumb-sep">/</span>
        <Link to="/catalog/medicines" className="cm-crumb-link">
          Kho
        </Link>
        <span className="cm-crumb-sep">/</span>
        <Link to="/catalog/medicines" className="cm-crumb-link">
          Thuốc
        </Link>
        <span className="cm-crumb-sep">/</span>
        <span className="cm-crumb-highlight">
          {m?.name || "Chi tiết"}
        </span>
      </nav>

      <header className="med-dp-header">
        <div className="med-dp-title-wrap">
          <h1 className="med-dp-title">{m?.name || "Thuốc"}</h1>
          <p className="med-dp-subtitle">Thông tin chi tiết và trạng thái tồn kho</p>
        </div>

        <div className="med-dp-header-actions">
          <button
            type="button"
            className="med-dp-btn"
            onClick={() => nav(`/catalog/medicines/${id}/edit`)}
          >
            <span aria-hidden="true">✏️</span>
            Sửa
          </button>

          <button
            type="button"
            className="med-dp-btn-primary"
            onClick={() => nav(`/catalog/medicines/${id}/price`)}
          >
            <span aria-hidden="true">$</span>
            Cập nhật giá
          </button>
        </div>
      </header>

      {err && <div className="cat-lp-err">{err}</div>}
      {!m && !err && <div className="med-dp-loading">Đang tải...</div>}

      {m && (
        <>
          <div className="med-dp-layout">
            {/* LEFT SIDEBAR */}
            <aside className="cat-grid-gap-16">
              <div className="med-cp-card">
                <div className="med-dp-image-area">
                  <div className="med-dp-stock-pill">{inStock ? "Còn hàng" : "Hết hàng"}</div>
                </div>

                <div className="med-dp-left-body">
                  <div className="med-dp-price-label">Giá bán</div>
                  <div className="med-dp-price-row">
                    <div className="med-dp-price">{fmtMoney(m.salePrice)}</div>
                    <div className="med-dp-per-unit">/ đơn vị</div>
                  </div>

                  <div className="med-dp-stats-row">
                    <div className="med-dp-stat-box">
                      <div className="med-dp-stat-label">SỐ LƯỢNG TỒN</div>
                      <div className="med-dp-stat-value">
                        {stockQty == null ? "—" : Number(stockQty).toLocaleString()}
                        <span className="med-dp-stat-unit"> {stockQty == null ? "" : "đơn vị"}</span>
                      </div>
                    </div>

                    <div className="med-dp-stat-box">
                      <div className="med-dp-stat-label">MỨC ĐẶT LẠI</div>
                      <div className={`med-dp-stat-value med-dp-reorder-value`}>
                        {reorderLevel == null ? "—" : Number(reorderLevel).toLocaleString()}{" "}
                        <span className="med-dp-stat-unit">(đơn vị)</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="med-cp-card">
                <div className="med-dp-class-wrap">
                  <h3 className="med-dp-class-title">Phân loại</h3>
                  <div className="med-dp-pill-row">
                    {m.rx && (
                      <span className="med-dp-pill med-dp-pill-rx">
                        <span aria-hidden="true">⛨</span> Rx Required
                      </span>
                    )}
                    <span className="med-dp-pill">Kháng sinh</span>
                    <span className="med-dp-pill">Uống</span>
                    <span className="med-dp-pill med-dp-pill-generic">Generic</span>
                  </div>
                </div>
              </div>
            </aside>

            {/* RIGHT MAIN CONTENT */}
            <main className="cat-grid-gap-16">
              {/* General Info */}
              <section className="med-cp-card">
                <div className="med-cp-section-header med-cp-card-header-sm">
                  <div className="med-cp-section-icon">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                        <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Z" stroke="currentColor" strokeWidth="2.2"/>
                        <path d="M12 10v7" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"/>
                        <path d="M12 7.2h.01" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round"/>
                    </svg>
                  </div>
                  <h2 className="med-cp-section-title">Thông tin chung</h2>
                </div>

                <div className="med-cp-card-body-sm">
                  <div className="med-dp-info-grid">
                    <div className="med-dp-field">
                      <div className="med-dp-field-label">Mã / SKU</div>
                      <div className="med-dp-field-value">{fmtText(m.code)}</div>
                    </div>

                    <div className="med-dp-field">
                      <div className="med-dp-field-label">Tên gốc</div>
                      <div className="med-dp-field-value">
                        {m.genericName ? fmtText(m.genericName) : <span className="med-dp-muted-value">—</span>}
                      </div>
                    </div>

                    <div className="med-dp-field">
                      <div className="med-dp-field-label">Nhà sản xuất</div>
                      <div className="med-dp-field-value">
                        {m.manufacturer ? fmtText(m.manufacturer) : <span className="med-dp-muted-value">—</span>}
                      </div>
                    </div>

                    <div className="med-dp-field">
                      <div className="med-dp-field-label">Danh mục</div>
                      <div className="med-dp-field-value">
                        {m.categoryId != null ? (
                          <span className="med-dp-muted-value">#{m.categoryId}</span>
                        ) : (
                          <span className="med-dp-muted-value">—</span>
                        )}
                      </div>
                    </div>

                    <div className="med-dp-field">
                      <div className="med-dp-field-label">Đơn vị tính</div>
                      <div className="med-dp-field-value">{fmtText(m.unit)}</div>
                    </div>

                    <div className="med-dp-field">
                      <div className="med-dp-field-label">Mã vạch / UPC</div>
                      {m.barcode ? (
                        <span className="med-dp-mini-code">{m.barcode}</span>
                      ) : (
                        <span className="med-dp-muted-value">—</span>
                      )}
                    </div>
                  </div>
                </div>
              </section>

              {/* Clinical Details */}
              <section className="med-cp-card">
                <div className="med-cp-section-header med-cp-card-header-sm">
                   <div className="med-cp-section-icon">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                        <path d="M12 7v10M7 12h10" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"/>
                        <path d="M7 4h10v16H7V4Z" stroke="currentColor" strokeWidth="2.1" strokeLinejoin="round"/>
                      </svg>
                   </div>
                   <h2 className="med-cp-section-title">Thông tin lâm sàng</h2>
                </div>

                <div className="med-cp-card-body-sm">
                   <div className="med-dp-field">
                     <div className="med-dp-field-label">Mô tả</div>
                      <div className="med-dp-desc-text">
                        {m.description ? fmtText(m.description) : "—"}
                      </div>
                   </div>

                   <div className="med-dp-clinical-grid">
                      <div className="med-dp-clinical-box">
                        <div className="med-dp-field-label mb-2">Hướng dẫn sử dụng</div>
                        {usageItems.length > 0 ? (
                          <ul className="med-dp-bullets">
                            {usageItems.map((it, idx) => (
                              <li key={idx}>{it}</li>
                            ))}
                          </ul>
                        ) : <div className="med-dp-muted-value">—</div>}
                      </div>

                      <div className="med-dp-clinical-box">
                        <div className="med-dp-field-label mb-2">Tác dụng phụ</div>
                         {sideItems.length > 0 ? (
                          <ul className="med-dp-bullets">
                            {sideItems.map((it, idx) => (
                              <li key={idx}>{it}</li>
                            ))}
                          </ul>
                        ) : <div className="med-dp-muted-value">—</div>}
                      </div>
                   </div>

                   <div className="med-dp-warn">
                      <div className="med-dp-warn-icon">⚠️</div>
                      <div>
                        <div className="med-dp-warn-title">Cảnh báo tương tác</div>
                        <div className="text-orange-900">
                          Có thể tương tác với thuốc làm loãng máu và một số kháng sinh khác. Luôn kiểm tra lịch sử bệnh nhân.
                        </div>
                      </div>
                   </div>
                </div>
              </section>

              <div className="cat-flex">
                <button type="button" className="med-dp-btn" onClick={() => nav(-1)}>
                  ← Quay lại
                </button>
              </div>
            </main>
          </div>

          <div className="med-dp-footer-bar">
            <div>Cập nhật lần cuối: {m?.updatedAt ? fmtText(m.updatedAt) : "—"}</div>
            <div className="med-dp-footer-links">
               <a href="#" onClick={(e) => e.preventDefault()} className="med-dp-footer-link">Lịch sử</a>
               <a href="#" onClick={(e) => e.preventDefault()} className="med-dp-footer-link">Thông tin nhà cung cấp</a>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
