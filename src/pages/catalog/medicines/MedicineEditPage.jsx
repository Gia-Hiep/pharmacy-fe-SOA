import React, { useEffect, useState } from "react";
import { catalogApi } from "../../../api/catalogApi";
import { useNavigate, useParams, Link } from "react-router-dom";
import "../../../assets/styles/catalog.css";

export default function MedicineEditPage() {
  const nav = useNavigate();
  const { id } = useParams();
  const [cats, setCats] = useState([]);
  const [form, setForm] = useState(null);
  const [err, setErr] = useState("");
  const [msg, setMsg] = useState("");

  useEffect(() => {
    catalogApi
      .listCategories()
      .then((d) => setCats(Array.isArray(d) ? d : []))
      .catch(() => setCats([]));
  }, []);

  useEffect(() => {
    (async () => {
      setErr("");
      try {
        const m = await catalogApi.getMedicine(id);
        setForm({
          code: m.code || "",
          name: m.name || "",
          genericName: m.genericName || "",
          unit: m.unit || "",
          rx: !!m.rx,
          manufacturer: m.manufacturer || "",
          categoryId: m.categoryId ?? "",
          defaultSupplierId: m.defaultSupplierId ?? "",
          barcode: m.barcode || "",
          imageUrl: m.imageUrl || "",
          description: m.description || "",
          usageInstructions: m.usageInstructions || "",
          sideEffects: m.sideEffects || "",
          status: m.status || "ACTIVE",
        });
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
      const payload = {
        code: form.code.trim(),
        name: form.name.trim(),
        genericName: form.genericName?.trim() || null,
        unit: form.unit.trim(),
        rx: !!form.rx,
        manufacturer: form.manufacturer?.trim() || null,
        categoryId: form.categoryId === "" ? null : Number(form.categoryId),
        defaultSupplierId:
          form.defaultSupplierId === "" ? null : Number(form.defaultSupplierId),
        barcode: form.barcode?.trim() || null,
        imageUrl: form.imageUrl?.trim() || null,
        description: form.description?.trim() || null,
        usageInstructions: form.usageInstructions?.trim() || null,
        sideEffects: form.sideEffects?.trim() || null,
        status: form.status || "ACTIVE",
      };

      await catalogApi.updateMedicine(id, payload);
      setMsg("Cập nhật thành công");
      nav(`/catalog/medicines/${id}`);
    } catch (e) {
      setErr(e?.response?.data?.message || e?.message || "Cập nhật thất bại");
    }
  };

  if (!form && !err) {
    return (
      <div className="cm-page">
        <div className="cat-loading-text">Đang tải...</div>
      </div>
    );
  }

  return (
    <div className="cm-page">
      <nav className="cm-breadcrumb" aria-label="Breadcrumb">
        <Link to="/dashboard" className="cm-crumb-link">
          <span aria-hidden="true">🏠</span>
        </Link>
        <span className="cm-crumb-sep">›</span>
        <Link to="/catalog/medicines" className="cm-crumb-link">
          Kho
        </Link>
        <span className="cm-crumb-sep">›</span>
        <span className="cm-crumb-highlight">Sửa thuốc</span>
      </nav>

      <div className="med-cp-header-row">
        <div>
          <h1 className="med-cp-title">Chỉnh sửa thông tin thuốc</h1>
          <p className="med-cp-subtitle">Cập nhật thông tin chi tiết về sản phẩm.</p>
        </div>

        <div className="med-ep-status-pill" aria-label="Status">
          <span className="med-ep-status-dot" aria-hidden="true" />
          Đang hoạt động trong kho
        </div>
      </div>

      {err && <div className="med-cp-err">{err}</div>}
      {msg && <div className="cat-cp-ok">{msg}</div>}

      {form && (
        <form onSubmit={submit} className="med-cp-card">
          {/* BASIC INFORMATION */}
          <div className="med-ep-section-title-row">
            <div className="med-cp-section-icon">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Z" stroke="currentColor" strokeWidth="2.2" />
                  <path d="M12 10v7" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
                  <path d="M12 7.2h.01" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" />
              </svg>
            </div>
            <h2 className="med-cp-section-title">Thông tin cơ bản</h2>
          </div>
          <div className="med-ep-divider" />

          <div className="med-ep-card-body">
            <div className="med-cp-grid3">
              {/* code (disabled) */}
              <div className="med-cp-field">
                <label className="med-cp-label">Mã thuốc</label>
                <input
                  value={form.code}
                  onChange={(e) => setForm({ ...form, code: e.target.value })}
                  className="med-cp-input med-ep-input-disabled"
                  disabled
                />
                <div className="med-cp-hint">Mã định danh không thể thay đổi.</div>
              </div>

              {/* name (required) */}
              <div className="med-cp-field">
                <label className="med-cp-label">
                  Tên thương mại<span className="med-cp-req">*</span>
                </label>
                <input
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="med-cp-input"
                  placeholder="Ví dụ: Amoxicillin 500mg"
                />
              </div>

              {/* generic */}
              <div className="med-cp-field">
                <label className="med-cp-label">Tên gốc (Hoạt chất)</label>
                <input
                  value={form.genericName}
                  onChange={(e) =>
                    setForm({ ...form, genericName: e.target.value })
                  }
                  className="med-cp-input"
                  placeholder="Ví dụ: Amoxicillin"
                />
              </div>
            </div>

            <div className="cat-h-14" />

            <div className="med-cp-grid2">
              {/* barcode */}
              <div className="med-cp-field">
                <label className="med-cp-label">Mã vạch (UPC/EAN)</label>
                <input
                  value={form.barcode}
                  onChange={(e) => setForm({ ...form, barcode: e.target.value })}
                  className="med-cp-input"
                  placeholder="Quét hoặc nhập mã vạch"
                />
              </div>

              {/* manufacturer */}
              <div className="med-cp-field">
                <label className="med-cp-label">Nhà sản xuất</label>
                <input
                  value={form.manufacturer}
                  onChange={(e) =>
                    setForm({ ...form, manufacturer: e.target.value })
                  }
                  className="med-cp-input"
                  placeholder="Ví dụ: Pfizer Inc."
                />
              </div>
            </div>
          </div>

          <div className="med-ep-divider" />

          {/* CLASSIFICATION & DETAILS */}
          <div className="med-ep-section-title-row pt-4">
            <div className="med-cp-section-icon">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <path d="M4 10h16M7 4h10l3 6-3 10H7L4 10l3-6Z" stroke="currentColor" strokeWidth="2.1" strokeLinejoin="round" />
                </svg>
            </div>
            <h2 className="med-cp-section-title">Phân loại &amp; Chi tiết</h2>
          </div>
          <div className="med-ep-divider" />

          <div className="med-ep-card-body">
            <div className="med-cp-grid3">
              {/* category (required) */}
              <div className="med-cp-field">
                <label className="med-cp-label">
                  Danh mục<span className="med-cp-req">*</span>
                </label>
                <select
                  value={form.categoryId}
                  onChange={(e) =>
                    setForm({ ...form, categoryId: e.target.value })
                  }
                  className="med-cp-select"
                >
                  <option value="">Chọn danh mục</option>
                  {cats.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name} ({c.code})
                    </option>
                  ))}
                </select>
              </div>

              {/* unit (required) */}
              <div className="med-cp-field">
                <label className="med-cp-label">
                  Đơn vị tính<span className="med-cp-req">*</span>
                </label>
                <input
                  value={form.unit}
                  onChange={(e) => setForm({ ...form, unit: e.target.value })}
                  className="med-cp-input"
                  placeholder="Ví dụ: Viên (Vỉ)"
                />
              </div>

              {/* rx rules box */}
              <div className="med-cp-field">
                <label className="med-cp-label">Quy định kê đơn</label>
                <div className="med-ep-rx-box">
                  <input
                    type="checkbox"
                    checked={form.rx}
                    onChange={(e) => setForm({ ...form, rx: e.target.checked })}
                    className="med-cp-checkbox-accent"
                    aria-label="Rx Required"
                  />
                  <div className="med-ep-rx-text-wrap">
                    <p className="med-ep-rx-title">Yêu cầu đơn thuốc</p>
                    <p className="med-ep-rx-sub">
                      Chỉ bán khi có đơn thuốc hợp lệ
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="cat-h-18" />

            <div className="med-cp-field">
              <label className="med-cp-label">Mô tả / Ghi chú</label>
              <textarea
                value={form.description}
                onChange={(e) =>
                  setForm({ ...form, description: e.target.value })
                }
                className="med-cp-textarea"
                placeholder="Nhập ghi chú hoặc mô tả..."
              />
            </div>
          </div>

          {/* FOOTER ACTIONS */}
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
      )}
    </div>
  );
}
