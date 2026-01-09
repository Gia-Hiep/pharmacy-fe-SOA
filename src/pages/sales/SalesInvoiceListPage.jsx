import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { salesApi } from "../../api/salesApi";
import InvoiceFilters from "../../components/sales/InvoiceFilters";
import "../../assets/styles/sale.css";

export default function SalesInvoiceListPage() {
  const [rows, setRows] = useState([]);
  const [params, setParams] = useState({});
  const [err, setErr] = useState("");

  const load = async (p = {}) => {
    setErr("");
    try {
      const data = await salesApi.listInvoices(p);
      setRows(Array.isArray(data) ? data : []);
      setParams(p);
    } catch (e) {
      setErr(e?.response?.data?.message || e?.message || "Tải danh sách thất bại");
    }
  };

  useEffect(() => {
    (async () => {
      await load();
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const statusTone = (s) => {
    const v = String(s || "").toUpperCase();
    if (v === "PAID" || v.includes("FINAL") || v.includes("COMPLETE"))
      return "success";
    if (v.includes("WAIT") || v.includes("PENDING") || v.includes("PROCESS"))
      return "warning";
    if (v.includes("CANCEL") || v.includes("VOID") || v.includes("FAIL"))
      return "danger";
    if (v === "DRAFT") return "neutral";
    return "neutral";
  };

  const paymentTone = (p) => {
    const v = String(p || "").toUpperCase();
    if (v === "PAID") return "success";
    if (v.includes("UNPAID") || v.includes("WAIT") || v.includes("PENDING"))
      return "warning";
    if (v.includes("REFUND") || v.includes("FAILED")) return "danger";
    return "neutral";
  };

  const getPillClass = (tone) => {
    if (tone === "success") return "sales-status-pill sales-status-completed";
    if (tone === "warning") return "sales-status-pill sales-status-pending";
    if (tone === "danger") return "sales-status-pill sales-status-cancelled";
    return "sales-status-pill";
  };

  const getDotColor = (tone) => {
    if (tone === "success") return "#22C55E";
    if (tone === "warning") return "#F59E0B";
    if (tone === "danger") return "#EF4444";
    return "#94A3B8";
  };

  return (
    <div style={{
      maxWidth: 1040,
      margin: "26px auto 40px",
      padding: "0 16px",
      fontFamily: "system-ui",
    }}>
      <div className="sales-flex-between sales-mb-14" style={{ alignItems: "flex-start", gap: 16 }}>
        <div className="sales-grid" style={{ gap: 6 }}>
          <h1 style={{
            margin: 0,
            fontSize: 34,
            fontWeight: 950,
            letterSpacing: "-0.02em",
            color: "#0F172A",
            lineHeight: 1.1,
          }}>Bán hàng - Hóa đơn</h1>
          <p style={{
            margin: 0,
            fontSize: 15,
            color: "#64748B",
            fontWeight: 600,
          }}>Quản lý và xem tất cả giao dịch bán hàng.</p>
        </div>

        <Link to="/sales/invoices/new" className="sales-btn-primary">
          <span aria-hidden="true">＋</span>
          Tạo hóa đơn
        </Link>
      </div>

      {err && (
        <div style={{
          margin: "10px 0 14px",
          border: "1px solid #FECACA",
          background: "#FEF2F2",
          color: "#991B1B",
          padding: "10px 12px",
          borderRadius: 12,
          fontWeight: 700,
        }}>{err}</div>
      )}

      {/* Filters card */}
      <section className="sales-card sales-mb-16">
        <div style={{ padding: 14 }}>
          <InvoiceFilters initial={params} onSearch={load} />
        </div>
      </section>

      {/* Table card */}
      <section className="sales-card" aria-label="Invoices table">
        <div className="sales-w-full" style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "separate", borderSpacing: 0 }}>
            <thead>
              <tr className="invoice-items-thead-row">
                <th className="invoice-items-th" style={{ width: 110 }}>ID</th>
                <th className="invoice-items-th">Mã hóa đơn</th>
                <th className="invoice-items-th" style={{ width: 160 }}>Trạng thái</th>
                <th className="invoice-items-th" style={{ width: 160 }}>Thanh toán</th>
                <th className="invoice-items-th" style={{ width: 140 }}>Tổng tiền</th>
                <th className="invoice-items-th" style={{ width: 240 }}>Ngày tạo</th>
                <th className="invoice-items-th sales-text-right" style={{ width: 140 }}>
                  Thao tác
                </th>
              </tr>
            </thead>

            <tbody>
              {rows.map((r) => {
                const st = statusTone(r.status);
                const pt = paymentTone(r.paymentStatus);

                return (
                  <tr key={r.id}>
                    <td className="invoice-items-td">
                      <span style={{ color: "#334155", fontWeight: 900 }}>
                        #{r.id}
                      </span>
                    </td>

                    <td className="invoice-items-td sales-mono">{r.code}</td>

                    <td className="invoice-items-td">
                      <span className={getPillClass(st)}>
                        <span
                          style={{
                            width: 7,
                            height: 7,
                            borderRadius: 999,
                            background: getDotColor(st),
                            boxShadow: "0 0 0 3px rgba(0,0,0,0.04)",
                          }}
                          aria-hidden="true"
                        />
                        {r.status}
                      </span>
                    </td>

                    <td className="invoice-items-td">
                      <span className={getPillClass(pt)}>
                        <span
                          style={{
                            width: 7,
                            height: 7,
                            borderRadius: 999,
                            background: getDotColor(pt),
                            boxShadow: "0 0 0 3px rgba(0,0,0,0.04)",
                          }}
                          aria-hidden="true"
                        />
                        {r.paymentStatus}
                      </span>
                    </td>

                    <td className="invoice-items-td sales-money-bold">{r.total}</td>

                    <td
                      className="invoice-items-td"
                      style={{
                        color: "#475569",
                        fontWeight: 650,
                      }}
                    >
                      {r.createdAt}
                    </td>

                    <td className="invoice-items-td sales-text-right">
                      <Link
                        to={`/sales/invoices/${r.id}`}
                        style={{
                          color: "#2563EB",
                          fontWeight: 900,
                          textDecoration: "none",
                          display: "inline-flex",
                          alignItems: "center",
                          gap: 8,
                          whiteSpace: "nowrap",
                        }}
                      >
                        Mở <span aria-hidden="true">→</span>
                      </Link>
                    </td>
                  </tr>
                );
              })}

              {rows.length === 0 && (
                <tr>
                  <td colSpan={7} className="invoice-items-td sales-muted">
                    Không có hóa đơn nào
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="payments-footer">
          <div>
            Hiển thị {rows.length ? `1 đến ${Math.min(rows.length, 5)}` : "0"} trong{" "}
            {rows.length || 0} kết quả
          </div>

          {/* UI-only footer buttons */}
          <div className="sales-flex sales-gap-10" style={{ alignItems: "center" }}>
            <button
              type="button"
              style={{
                padding: "10px 14px",
                borderRadius: 10,
                border: "1px solid #E2E8F0",
                background: "#F8FAFC",
                color: "#94A3B8",
                cursor: "not-allowed",
                fontWeight: 800,
              }}
              disabled
            >
              Trước
            </button>
            <button
              type="button"
              style={{
                padding: "10px 14px",
                borderRadius: 10,
                border: "1px solid #E2E8F0",
                background: "#FFFFFF",
                color: "#0F172A",
                cursor: "default",
                fontWeight: 800,
              }}
            >
              Sau
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
