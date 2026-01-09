import React, { useEffect, useState } from "react";
import { catalogApi } from "../../../api/catalogApi";
import { useNavigate, useParams, Link } from "react-router-dom";
import "../../../assets/styles/catalog.css";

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
      if (Number.isNaN(p) || p < 0) throw new Error("Giá mới không hợp lệ");
      await catalogApi.updatePrice(id, p);
      setMsg("Cập nhật giá thành công");
      nav(`/catalog/medicines/${id}`);
    } catch (e) {
      setErr(e?.response?.data?.message || e?.message || "Cập nhật giá thất bại");
    }
  };

  const current = Number(m?.salePrice ?? 0);
  const next = Number(newPrice || 0);
  const diffValid = !Number.isNaN(next) && !Number.isNaN(current);
  const diff = diffValid ? next - current : null;

  if (!m && !err) {
      return (
          <div className="cm-page">
              <div className="cat-loading-text">Đang tải...</div>
          </div>
      );
  }

  return (
    <div className="cm-page cat-max-w-980">
      <nav className="cm-breadcrumb" aria-label="Breadcrumb">
        <Link to="/catalog/medicines" className="cm-crumb-link">
          Kho
        </Link>
        <span className="cm-crumb-sep">/</span>
        <Link to="/catalog/medicines" className="cm-crumb-link">
          Thuốc
        </Link>
        <span className="cm-crumb-sep">/</span>
        <span className="cm-crumb-active cat-font-black">Cập nhật giá</span>
      </nav>

      <header className="cat-mb-18">
        <h1 className="med-pp-title">Cập nhật giá</h1>
        <p className="med-cp-subtitle">
          Điều chỉnh giá bán cho từng sản phẩm thuốc.
        </p>
      </header>

      {err && <div className="med-cp-err">{err}</div>}
      {msg && <div className="cat-cp-ok">{msg}</div>}

      <div className="med-cp-card">
        <div className="med-pp-card-header">
          <p className="med-pp-card-header-label">THÔNG TIN SẢN PHẨM HIỆN TẠI</p>

          <div className="med-pp-details-grid">
            <div>
              <div className="med-pp-detail-label">Tên thuốc</div>
              <div className="med-pp-detail-value">{m?.name || "—"}</div>
            </div>

            <div>
              <div className="med-pp-detail-label">Mã SKU</div>
              <div className="med-pp-detail-value">{m?.code || "—"}</div>
            </div>

            <div>
              <div className="med-pp-detail-label">Giá hiện tại</div>
              <div className="med-pp-price-row">
                <div className="med-pp-price-value">
                  {m ? `${Number(m.salePrice ?? 0).toLocaleString("vi-VN")} ₫` : "—"}
                </div>
                <span className="med-pp-status-pill">Đang hoạt động</span>
              </div>
            </div>
          </div>
        </div>

        <form onSubmit={submit}>
          <div className="med-pp-form-padding">
            <div className="med-pp-form-row">
              <div className="med-cp-field">
                <label className="med-cp-label">Giá mới</label>

                <div className="med-pp-money-input-wrap">
                  <span className="med-pp-money-sign" aria-hidden="true">
                    ₫
                  </span>
                  <input
                    type="number"
                    inputMode="decimal"
                    placeholder="0"
                    value={newPrice}
                    onChange={(e) => setNewPrice(e.target.value)}
                    className="med-pp-money-input"
                  />
                  <span className="med-pp-money-suffix">VND</span>
                </div>

                <div className="med-cp-help">
                  Nhập giá bán lẻ mới (đã bao gồm thuế).
                </div>
              </div>

              <div className="med-cp-field">
                 <div className="cat-h-22" />
                <div className="med-pp-change-box" aria-label="Thay đổi giá">
                  <div>
                    <div className="med-pp-change-label">THAY ĐỔI GIÁ</div>
                    <div className="med-pp-change-value">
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
                  <div className="med-pp-arrow" aria-hidden="true">
                    →
                  </div>
                </div>
              </div>
            </div>

            <div className="med-pp-reason-row">
              <label className="med-cp-label">
                Lý do cập nhật{" "}
                <span className="cat-cp-optional">(Không bắt buộc)</span>
              </label>
              <select className="med-cp-select" defaultValue="">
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

          <div className="med-cp-footer">
            <button type="button" className="med-cp-btn" onClick={() => nav(-1)}>
              Hủy
            </button>
            <button type="submit" className="med-cp-btn-primary">
              <span aria-hidden="true">💾</span>
              Lưu thay đổi
            </button>
          </div>
        </form>
      </div>

      <div className="med-pp-info-bar">
        <span className="med-pp-info-dot" aria-hidden="true">
          i
        </span>
        <span>
          Cập nhật sẽ được áp dụng ngay lập tức trên hệ thống POS.{" "}
            <a
              href="#"
              className="med-pp-link"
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