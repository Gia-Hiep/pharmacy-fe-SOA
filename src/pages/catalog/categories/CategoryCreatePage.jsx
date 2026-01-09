import React, { useState } from "react";
import { catalogApi } from "../../../api/catalogApi";
import { Link, useNavigate } from "react-router-dom";
import "../../../assets/styles/catalog.css";

export default function CategoryCreatePage() {
  const nav = useNavigate();
  const [form, setForm] = useState({ code: "", name: "", description: "" });
  const [err, setErr] = useState("");
  const [msg, setMsg] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    setErr("");
    setMsg("");

    try {
      if (!form.name?.trim()) throw new Error("Tên danh mục là bắt buộc");
      await catalogApi.createCategory({
        code: form.code?.trim() || null,
        name: form.name.trim(),
        description: form.description?.trim() || null,
      });
      setMsg("Tạo danh mục thành công");
      nav("/catalog/categories");
    } catch (e) {
      setErr(e?.response?.data?.message || e?.message || "Tạo thất bại");
    }
  };

  return (
    <div className="cm-page">
      {/* Breadcrumb */}
      <div className="cm-breadcrumb" aria-label="Breadcrumb">
        <Link to="/dashboard" className="cm-crumb-link">
          <span aria-hidden="true">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path
                d="M3 10.5 12 3l9 7.5V21a1 1 0 0 1-1 1h-6v-7H10v7H4a1 1 0 0 1-1-1V10.5Z"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinejoin="round"
              />
            </svg>
          </span>
          Dashboard
        </Link>
        <span className="cm-crumb-sep">›</span>
        <Link to="/catalog/categories" className="cm-crumb-link cm-crumb-inactive">
          Danh mục
        </Link>
        <span className="cm-crumb-sep">›</span>
        <span className="cm-crumb-active">Tạo mới</span>
      </div>

      <h1 className="cat-cp-title">Tạo danh mục</h1>
      <p className="cat-cp-subtitle">Thêm danh mục thuốc mới vào hệ thống kho &amp; bán hàng.</p>

      <div className="cat-cp-card">
        <div className="cat-cp-card-head">
          <div className="cat-cp-head-icon" aria-hidden="true">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path
                d="M12 5v14M5 12h14"
                stroke="currentColor"
                strokeWidth="2.6"
                strokeLinecap="round"
              />
            </svg>
          </div>

          <div className="cat-cp-head-title-wrap">
            <h2 className="cat-cp-head-title">Thông tin danh mục</h2>
            <p className="cat-cp-head-sub">Vui lòng nhập các thông tin bên dưới.</p>
          </div>
        </div>

        <div className="cat-cp-alerts">
          {err && <div className="cat-cp-err">{err}</div>}
          {msg && <div className="cat-cp-ok">{msg}</div>}
        </div>

        <form onSubmit={submit}>
          <div className="cat-cp-body">
            <div className="cat-cp-grid2">
              {/* Category Name */}
              <div className="cat-cp-field">
                <div className="cat-cp-label-row">
                  <label className="cat-cp-label" htmlFor="catName">
                    Tên danh mục <span className="cat-cp-req">*</span>
                  </label>
                </div>
                <input
                  id="catName"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Ví dụ: Kháng sinh"
                  className="cat-cp-input"
                />
              </div>

              {/* Category Code */}
              <div className="cat-cp-field">
                <div className="cat-cp-label-row">
                  <label className="cat-cp-label" htmlFor="catCode">
                    Mã danh mục
                  </label>
                  <span className="cat-cp-optional">Không bắt buộc</span>
                </div>
                <input
                  id="catCode"
                  value={form.code}
                  onChange={(e) => setForm({ ...form, code: e.target.value })}
                  placeholder="Ví dụ: CAT-ANT-001"
                  className="cat-cp-input"
                />
              </div>
            </div>

            {/* Description */}
            <div className="cat-mt-18">
              <div className="cat-cp-field">
                <div className="cat-cp-label-row">
                  <label className="cat-cp-label" htmlFor="catDesc">
                    Mô tả
                  </label>
                </div>
                <textarea
                  id="catDesc"
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  placeholder="Nhập mô tả ngắn về danh mục này..."
                  className="cat-cp-textarea"
                />
                <div className="cat-cp-help">
                  Gợi ý: mô tả nhóm thuốc, công dụng chung, hoặc phạm vi sử dụng của danh mục.
                </div>
              </div>
            </div>
          </div>

          <div className="cat-cp-footer">
            <button type="button" onClick={() => nav("/catalog/categories")} className="cat-cp-btn-ghost">
              Hủy
            </button>

            <button type="submit" className="cat-cp-btn-primary">
              <span aria-hidden="true">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M20 6 9 17l-5-5"
                    stroke="white"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              Tạo danh mục
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
