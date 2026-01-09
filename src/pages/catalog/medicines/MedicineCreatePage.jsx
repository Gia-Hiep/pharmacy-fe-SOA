import React, { useEffect, useState } from "react";
import { catalogApi } from "../../../api/catalogApi";
import { Link, useNavigate } from "react-router-dom";
import "../../../assets/styles/catalog.css";

export default function MedicineCreatePage() {
  const nav = useNavigate();
  const [cats, setCats] = useState([]);
  const [form, setForm] = useState({
    code: "",
    name: "",
    genericName: "",
    unit: "vien",
    rx: false,
    manufacturer: "",
    categoryId: "",
    defaultSupplierId: "",
    salePrice: 0,
    barcode: "",
    imageUrl: "",
    description: "",
    usageInstructions: "",
    sideEffects: "",
    status: "ACTIVE",
  });
  const [err, setErr] = useState("");

  useEffect(() => {
    catalogApi
      .listCategories()
      .then((d) => setCats(Array.isArray(d) ? d : []))
      .catch(() => setCats([]));
  }, []);

  const submit = async (e) => {
    e.preventDefault();
    setErr("");
    try {
      if (!form.code?.trim()) throw new Error("Mã thuốc là bắt buộc");
      if (!form.name?.trim()) throw new Error("Tên thuốc là bắt buộc");
      if (!form.unit?.trim()) throw new Error("Đơn vị tính là bắt buộc");

      const payload = {
        code: form.code.trim(),
        name: form.name.trim(),
        genericName: form.genericName?.trim() || null,
        unit: form.unit.trim(),
        rx: !!form.rx,
        manufacturer: form.manufacturer?.trim() || null,
        categoryId: form.categoryId ? Number(form.categoryId) : null,
        defaultSupplierId: form.defaultSupplierId
          ? Number(form.defaultSupplierId)
          : null,
        salePrice: Number(form.salePrice || 0),
        barcode: form.barcode?.trim() || null,
        imageUrl: form.imageUrl?.trim() || null,
        description: form.description?.trim() || null,
        usageInstructions: form.usageInstructions?.trim() || null,
        sideEffects: form.sideEffects?.trim() || null,
        status: form.status || "ACTIVE",
      };

      const created = await catalogApi.createMedicine(payload);
      nav(`/catalog/medicines/${created.id}`);
    } catch (e) {
      setErr(e?.response?.data?.message || e?.message || "Tạo thất bại");
    }
  };

  return (
    <div className="med-cp-page">
      <nav className="cm-breadcrumb" aria-label="Breadcrumb">
        <Link to="/dashboard" className="cm-crumb-link">
          <span aria-hidden="true" className="cat-inline-flex">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path
                d="M3 10.5 12 3l9 7.5V21a1 1 0 0 1-1 1h-6v-7H10v7H4a1 1 0 0 1-1-1V10.5Z"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinejoin="round"
              />
            </svg>
          </span>
          Trang chủ
        </Link>
        <span className="cm-crumb-sep">›</span>
        <Link
          to="/catalog/medicines"
          className="cm-crumb-link cm-crumb-inactive"
        >
          Thuốc
        </Link>
        <span className="cm-crumb-sep">›</span>
        <span className="cm-crumb-active">Tạo mới</span>
      </nav>

      <div className="med-cp-header-row">
        <div>
          <h1 className="med-cp-title">Tạo thuốc</h1>
          <p className="med-cp-subtitle">Thêm thuốc mới vào hệ thống quản lý danh mục.</p>
        </div>
      </div>

      {err && <div className="med-cp-err">{err}</div>}

      <form onSubmit={submit}>
        <div className="med-cp-card">
          {/* ===== Thông tin cơ bản ===== */}
          <section className="med-cp-section cat-border-t-0">
            <div className="med-cp-section-header">
              <div className="med-cp-section-icon" aria-hidden="true">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M12 5v14M5 12h14"
                    stroke="currentColor"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
              <h2 className="med-cp-section-title">Thông tin cơ bản</h2>
            </div>

            <div className="med-cp-grid2">
              <div className="med-cp-field">
                <label className="med-cp-label">
                  Mã thuốc<span className="med-cp-req">*</span>
                </label>
                <input
                  placeholder="Ví dụ: MED-001"
                  value={form.code}
                  onChange={(e) => setForm({ ...form, code: e.target.value })}
                  className="med-cp-input"
                />
                <div className="med-cp-hint">Mã duy nhất để tra cứu nhanh trong hệ thống.</div>
              </div>

              <div className="med-cp-field">
                <label className="med-cp-label">
                  Tên thuốc<span className="med-cp-req">*</span>
                </label>
                <input
                  placeholder="Ví dụ: Amoxicillin"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="med-cp-input"
                />
                <div className="med-cp-hint">Tên thương mại/hiển thị khi bán hàng.</div>
              </div>
            </div>

            <div className="cat-h-12" />

            <div className="med-cp-grid3">
              <div className="med-cp-field">
                <label className="med-cp-label">Tên gốc (Generic)</label>
                <input
                  placeholder="Ví dụ: Amoxicillin Trihydrate"
                  value={form.genericName}
                  onChange={(e) => setForm({ ...form, genericName: e.target.value })}
                  className="med-cp-input"
                />
              </div>

              <div className="med-cp-field">
                <label className="med-cp-label">
                  Đơn vị<span className="med-cp-req">*</span>
                </label>
                <select
                  value={form.unit}
                  onChange={(e) => setForm({ ...form, unit: e.target.value })}
                  className="med-cp-select"
                >
                  {/* giữ nguyên value backend; chỉ đổi label UI */}
                  <option value="vien">Viên</option>
                  <option value="hop">Hộp</option>
                  <option value="chai">Chai</option>
                  <option value="goi">Gói</option>
                  <option value="ong">Ống</option>
                </select>
              </div>

              <div className="med-cp-field">
                <label className="med-cp-label">&nbsp;</label>
                <div className="med-cp-checkbox-row">
                  <input
                    type="checkbox"
                    checked={form.rx}
                    onChange={(e) => setForm({ ...form, rx: e.target.checked })}
                    className="med-cp-checkbox"
                  />
                  <span className="med-cp-checkbox-label">Cần đơn (Rx)</span>
                </div>
              </div>
            </div>
          </section>

          {/* ===== Giá bán & phân loại ===== */}
          <section className="med-cp-section">
            <div className="med-cp-section-header">
              <div className="med-cp-section-icon" aria-hidden="true">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M3 7h18v10H3V7Zm4 0V5h10v2"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M7 12h4"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
              <h2 className="med-cp-section-title">Giá bán &amp; phân loại</h2>
            </div>

            <div className="med-cp-grid2">
              <div className="med-cp-field">
                <label className="med-cp-label">
                  Giá bán<span className="med-cp-req">*</span>
                </label>
                <input
                  placeholder="0"
                  type="number"
                  value={form.salePrice}
                  onChange={(e) => setForm({ ...form, salePrice: e.target.value })}
                  className="med-cp-input"
                />
                <div className="med-cp-hint">Đơn giá bán lẻ (VNĐ).</div>
              </div>

              <div className="med-cp-field">
                <label className="med-cp-label">
                  Danh mục<span className="med-cp-req">*</span>
                </label>
                <select
                  value={form.categoryId}
                  onChange={(e) => setForm({ ...form, categoryId: e.target.value })}
                  className="med-cp-select"
                >
                  <option value="">Chọn danh mục</option>
                  {cats.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name} {c.code ? `(${c.code})` : ""}
                    </option>
                  ))}
                </select>
                <div className="med-cp-hint">Dùng để lọc & thống kê theo nhóm thuốc.</div>
              </div>
            </div>
          </section>

          {/* ===== Thông tin bổ sung ===== */}
          <section className="med-cp-section">
            <div className="med-cp-section-header">
              <div className="med-cp-section-icon" aria-hidden="true">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M6 2h9l3 3v17H6V2Z"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M9 12h6M9 16h6"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
              <h2 className="med-cp-section-title">Thông tin bổ sung</h2>
            </div>

            <div className="med-cp-grid2">
              <div className="med-cp-field">
                <label className="med-cp-label">Nhà sản xuất</label>
                <input
                  placeholder="Ví dụ: Pfizer"
                  value={form.manufacturer}
                  onChange={(e) => setForm({ ...form, manufacturer: e.target.value })}
                  className="med-cp-input"
                />
              </div>

              <div className="med-cp-field">
                <label className="med-cp-label">Mã vạch</label>
                <div className="med-cp-input-with-icon">
                  <input
                    placeholder="Quét hoặc nhập mã"
                    value={form.barcode}
                    onChange={(e) => setForm({ ...form, barcode: e.target.value })}
                    className="med-cp-input med-cp-input-pr"
                  />
                  <span className="med-cp-right-icon" aria-hidden="true">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                      <path
                        d="M4 7V5h2M18 5h2v2M20 17v2h-2M6 19H4v-2"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                      />
                      <path
                        d="M8 8v8M12 8v8M16 8v8"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                      />
                    </svg>
                  </span>
                </div>
              </div>

              <div className="med-cp-field med-cp-full">
                <label className="med-cp-label">Mô tả</label>
                <textarea
                  placeholder="Nhập mô tả chi tiết về thuốc..."
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  className="med-cp-textarea"
                />
              </div>

              <div className="med-cp-field">
                <label className="med-cp-label">Hướng dẫn sử dụng</label>
                <textarea
                  placeholder="Ví dụ: Uống 1 viên sau ăn..."
                  value={form.usageInstructions}
                  onChange={(e) =>
                    setForm({ ...form, usageInstructions: e.target.value })
                  }
                  className="med-cp-textarea med-cp-textarea-sm"
                />
              </div>

              <div className="med-cp-field">
                <label className="med-cp-label">Tác dụng phụ</label>
                <textarea
                  placeholder="Ví dụ: Buồn ngủ, buồn nôn..."
                  value={form.sideEffects}
                  onChange={(e) => setForm({ ...form, sideEffects: e.target.value })}
                  className="med-cp-textarea med-cp-textarea-sm"
                />
              </div>
            </div>
          </section>

          {/* Footer */}
          <div className="med-cp-footer">
            <button type="button" className="med-cp-btn" onClick={() => nav(-1)}>
              Hủy
            </button>
            <button type="submit" className="med-cp-btn-primary">
              <span aria-hidden="true" className="cat-inline-flex">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M5 12l4 4L19 6"
                    stroke="white"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              Tạo thuốc
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
