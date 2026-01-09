import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { salesApi } from "../../api/salesApi";
import CustomerBox from "../../components/sales/CustomerBox";
import "../../assets/styles/sale.css";

export default function SalesInvoiceCreatePage() {
  const nav = useNavigate();
  const [form, setForm] = useState(() => ({
    code: `inv_${Date.now()}`,
    customerPhone: "",
    customerName: "",
  }));

  const [err, setErr] = useState("");
  const [msg, setMsg] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    setErr("");
    setMsg("");
    try {
      const created = await salesApi.createInvoice(form);
      setMsg("Tạo invoice thành công");
      nav(`/sales/invoices/${created.id}`);
    } catch (e) {
      setErr(e?.response?.data?.message || e?.message || "Tạo hóa đơn thất bại");
    }
  };

  const clearForm = () => {
    setErr("");
    setMsg("");
    setForm({
      ...form,
      customerPhone: "",
      customerName: "",
    });
  };

  return (
    <div style={{
      minHeight: "calc(100vh - 40px)",
      padding: "28px 16px 48px",
      fontFamily: "system-ui",
      background: "radial-gradient(1100px 500px at 50% 30%, #E9F0FF 0%, #F6F8FC 42%, #F7F7F9 100%)",
    }}>
      <div style={{ maxWidth: 760, margin: "0 auto" }}>
        {msg && (
          <div className="sales-alert sales-alert-success" role="status" aria-live="polite">
            <div className="sales-flex sales-gap-10" style={{ alignItems: "center" }}>
              <span
                aria-hidden="true"
                style={{
                  width: 22,
                  height: 22,
                  borderRadius: 999,
                  display: "grid",
                  placeItems: "center",
                  background: "#22C55E",
                  color: "#fff",
                  fontWeight: 950,
                  fontSize: 13,
                }}
              >
                ✓
              </span>
              <span>{msg}</span>
            </div>
            <button
              type="button"
              onClick={() => setMsg("")}
              aria-label="Close"
              style={{
                border: "none",
                background: "transparent",
                cursor: "pointer",
                color: "#166534",
                fontSize: 18,
                fontWeight: 900,
                lineHeight: 1,
              }}
            >
              ×
            </button>
          </div>
        )}

        {err && (
          <div className="sales-alert sales-alert-error" role="alert">
            <div className="sales-flex sales-gap-10" style={{ alignItems: "center" }}>
              <span
                aria-hidden="true"
                style={{
                  width: 22,
                  height: 22,
                  borderRadius: 999,
                  display: "grid",
                  placeItems: "center",
                  background: "#EF4444",
                  color: "#fff",
                  fontWeight: 950,
                  fontSize: 13,
                }}
              >
                !
              </span>
              <span>{err}</span>
            </div>
            <button
              type="button"
              onClick={() => setErr("")}
              aria-label="Close"
              style={{
                border: "none",
                background: "transparent",
                cursor: "pointer",
                color: "#991B1B",
                fontSize: 18,
                fontWeight: 900,
                lineHeight: 1,
              }}
            >
              ×
            </button>
          </div>
        )}

        <section className="sales-card" aria-label="Create invoice card">
          <header style={{
            padding: "22px 22px 18px",
            display: "flex",
            alignItems: "flex-start",
            justifyContent: "space-between",
            gap: 18,
          }}>
            <div>
              <h1 style={{
                margin: 0,
                fontSize: 26,
                fontWeight: 950,
                letterSpacing: "-0.02em",
                color: "#0F172A",
                lineHeight: 1.15,
              }}>Tạo hóa đơn (POS)</h1>
              <p style={{
                margin: "6px 0 0",
                color: "#64748B",
                fontSize: 14,
                fontWeight: 650,
              }}>Tạo nhanh hóa đơn bán hàng mới</p>
            </div>

            <div style={{
              width: 44,
              height: 44,
              borderRadius: 12,
              background: "#E9F0FF",
              border: "1px solid #DCE7FF",
              display: "grid",
              placeItems: "center",
              flex: "0 0 auto",
            }} aria-hidden="true" title="Invoice">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                <path
                  d="M7 3h10l2 2v16l-2-1-2 1-2-1-2 1-2-1-2 1-2-1-2 1V5l2-2Z"
                  stroke="#2563EB"
                  strokeWidth="1.6"
                  strokeLinejoin="round"
                />
                <path
                  d="M8 8h8M8 12h8M8 16h6"
                  stroke="#2563EB"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
              </svg>
            </div>
          </header>

          <div className="sales-divider" />

          <form onSubmit={submit}>
            <div style={{ padding: 22 }}>
              <div className="sales-field" style={{ marginBottom: 18 }}>
                <div className="sales-flex-between">
                  <span className="sales-label">Mã hóa đơn</span>
                  <span style={{ fontSize: 12, fontWeight: 800, color: "#94A3B8" }}>
                    (Tự động tạo)
                  </span>
                </div>

                <div style={{
                  position: "relative",
                  border: "1px solid #E2E8F0",
                  background: "#F8FAFC",
                  borderRadius: 12,
                  padding: "0 12px",
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  height: 48,
                }}>
                  <span style={{
                    width: 22,
                    height: 22,
                    borderRadius: 8,
                    display: "grid",
                    placeItems: "center",
                    color: "#64748B",
                  }} aria-hidden="true">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                      <path
                        d="M4 7h16M4 12h10M4 17h16"
                        stroke="#64748B"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                      />
                    </svg>
                  </span>

                  <input
                    placeholder="mã hóa đơn"
                    value={form.code}
                    onChange={(e) => setForm({ ...form, code: e.target.value })}
                    style={{
                      border: "none",
                      outline: "none",
                      background: "transparent",
                      width: "100%",
                      height: "100%",
                      fontSize: 15,
                      fontWeight: 800,
                      color: "#0F172A",
                      fontFamily: "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
                    }}
                    aria-label="Mã hóa đơn"
                  />

                  <button
                    type="button"
                    style={{
                      border: "none",
                      background: "transparent",
                      color: "#2563EB",
                      fontWeight: 900,
                      cursor: "pointer",
                      padding: "6px 8px",
                      borderRadius: 10,
                    }}
                    onClick={() => {}}
                  >
                    Sửa
                  </button>
                </div>
              </div>

              <div style={{ marginTop: 6 }}>
                <CustomerBox form={form} setForm={setForm} />
              </div>

              <div style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 14,
                paddingTop: 6,
              }}>
                <div style={{ color: "#64748B", fontWeight: 750, fontSize: 14 }}>
                  Tổng số mục: 0
                </div>
                <div style={{ textAlign: "right" }}>
                  <div style={{ color: "#64748B", fontWeight: 750, fontSize: 14 }}>
                    Tạm tính
                  </div>
                  <div style={{
                    marginTop: 2,
                    fontSize: 30,
                    fontWeight: 950,
                    color: "#0F172A",
                    letterSpacing: "-0.02em",
                  }}>0 đ</div>
                </div>
              </div>
            </div>

            <footer style={{
              padding: "16px 22px",
              background: "#F8FAFC",
              borderTop: "1px solid #EEF2F6",
              display: "flex",
              justifyContent: "flex-end",
              gap: 12,
              flexWrap: "wrap",
            }}>
              <button type="button" className="sales-btn-ghost" onClick={clearForm}>
                Xóa biểu mẫu
              </button>

              <button className="sales-btn-primary">
                <span
                  aria-hidden="true"
                  style={{
                    width: 22,
                    height: 22,
                    borderRadius: 999,
                    background: "rgba(255,255,255,0.18)",
                    display: "grid",
                    placeItems: "center",
                    fontWeight: 950,
                  }}
                >
                  +
                </span>
                Tạo hóa đơn
              </button>
            </footer>
          </form>
        </section>

        <div style={{
          marginTop: 14,
          color: "#94A3B8",
          textAlign: "center",
          fontWeight: 700,
          fontSize: 13,
        }}>
          Nhấn <span style={{
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            minWidth: 32,
            height: 22,
            padding: "0 8px",
            borderRadius: 7,
            border: "1px solid #E2E8F0",
            background: "#F8FAFC",
            color: "#64748B",
            fontWeight: 900,
            margin: "0 6px",
            fontSize: 12,
          }}>Enter</span> để tạo ngay.
          Nhấn <span style={{
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            minWidth: 32,
            height: 22,
            padding: "0 8px",
            borderRadius: 7,
            border: "1px solid #E2E8F0",
            background: "#F8FAFC",
            color: "#64748B",
            fontWeight: 900,
            margin: "0 6px",
            fontSize: 12,
          }}>Esc</span> để xóa.
        </div>
      </div>
    </div>
  );
}
