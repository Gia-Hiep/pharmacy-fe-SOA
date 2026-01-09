import React, { useEffect, useState } from "react";
import { inventoryApi } from "../../api/inventoryApi";
import "../../assets/styles/inventory.css";

export default function InventoryTransactionsPage() {
  const [err, setErr] = useState("");
  const [rows, setRows] = useState([]);

  const [filters, setFilters] = useState({
    refType: "",
    refId: "",
    medicineId: "",
    type: "",
    dateFrom: "",
    dateTo: "",
  });

  const load = async () => {
    setErr("");
    try {
      const data = await inventoryApi.searchTransactions({
        refType: filters.refType || undefined,
        refId: filters.refId || undefined,
        medicineId: filters.medicineId ? Number(filters.medicineId) : undefined,
        type: filters.type || undefined,
        dateFrom: filters.dateFrom || undefined,
        dateTo: filters.dateTo || undefined,
      });
      setRows(Array.isArray(data) ? data : []);
    } catch (e) {
      setErr(
        e?.response?.data?.message || e?.message || "Tải giao dịch thất bại"
      );
    }
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const typeTone = (t) => {
    const raw = String(t || "").toLowerCase();
    if (raw.includes("in")) return "in";
    if (raw.includes("out")) return "out";
    if (raw.includes("adj")) return "adj";
    return "gray";
  };

  const fmtQty = (q) => {
    const n = Number(q);
    if (Number.isNaN(n)) return String(q ?? "");
    const sign = n > 0 ? "+" : "";
    return `${sign}${n.toLocaleString()}`;
  };

  const initials = (name) => {
    const s = String(name || "").trim();
    if (!s) return "U";
    const parts = s.split(/\s+/).slice(0, 2);
    return parts.map((p) => p[0]?.toUpperCase()).join("");
  };

  return (
    <div className="inv-page">
      {/* Title + Reload */}
      <div className="inv-topbar">
        <h1 className="inv-page-h1">Giao dịch kho hàng</h1>
        <button onClick={load} className="inv-reload-btn" type="button">
          <span aria-hidden="true" style={{ display: "inline-flex" }}>
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none">
              <path
                d="M20 12a8 8 0 1 1-2.34-5.66"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
              <path
                d="M20 4v6h-6"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
          Tải lại
        </button>
      </div>

      {err && <div className="inv-error-box">{err}</div>}

      {/* Filters */}
      <section className="inv-filter-card" aria-label="Filter Transactions">
        <div className="inv-filter-header">
          <span aria-hidden="true" style={{ display: "inline-flex" }}>
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none">
              <path
                d="M4 5h16l-6.5 7.2V19l-3 1v-7.8L4 5Z"
                fill="#165DEC"
                opacity="0.18"
              />
              <path
                d="M4 5h16l-6.5 7.2V19l-3 1v-7.8L4 5Z"
                stroke="#165DEC"
                strokeWidth="2"
                strokeLinejoin="round"
              />
            </svg>
          </span>
          <div>Lọc giao dịch</div>
        </div>

        <div className="inv-filter-grid-base inv-filter-grid-6">
          {/* REF TYPE */}
          <div className="inv-flex-col inv-gap-8">
            <div className="inv-filter-label-sm">Loại tham chiếu</div>
            <select
              value={filters.refType}
              onChange={(e) => setFilters({ ...filters, refType: e.target.value })}
              className="inv-control"
            >
              <option value="">Tất cả</option>
              <option value="PO">PO</option>
              <option value="RX">RX</option>
              <option value="RET">RET</option>
              <option value="ADJ">ADJ</option>
            </select>
          </div>

          {/* REF ID */}
          <div className="inv-flex-col inv-gap-8">
            <div className="inv-filter-label-sm">ID tham chiếu</div>
            <input
              placeholder="vd: PO-2938"
              value={filters.refId}
              onChange={(e) => setFilters({ ...filters, refId: e.target.value })}
              className="inv-control"
            >
            </input>
          </div>

          {/* MEDICINE */}
          <div className="inv-flex-col inv-gap-8">
            <div className="inv-filter-label-sm">Tên thuốc/ID</div>
            <input
              placeholder="vd: Amoxicillin"
              value={filters.medicineId}
              onChange={(e) =>
                setFilters({ ...filters, medicineId: e.target.value })
              }
              className="inv-control"
            />
          </div>

          {/* TRANS TYPE */}
          <div className="inv-flex-col inv-gap-8">
            <div className="inv-filter-label-sm">Loại giao dịch</div>
            <select
              value={filters.type}
              onChange={(e) => setFilters({ ...filters, type: e.target.value })}
              className="inv-control"
            >
              <option value="">Bất kỳ</option>
              <option value="IN">IN</option>
              <option value="OUT">OUT</option>
              <option value="ADJ">ADJ</option>
            </select>
          </div>

          {/* DATE FROM */}
          <div className="inv-flex-col inv-gap-8">
            <div className="inv-filter-label-sm">Từ ngày</div>
            <input
              type="date"
              value={filters.dateFrom}
              onChange={(e) =>
                setFilters({ ...filters, dateFrom: e.target.value })
              }
              className="inv-control"
            />
          </div>

          {/* DATE TO */}
          <div className="inv-flex-col inv-gap-8">
            <div className="inv-filter-label-sm">Đến ngày</div>
            <input
              type="date"
              value={filters.dateTo}
              onChange={(e) => setFilters({ ...filters, dateTo: e.target.value })}
              className="inv-control"
            />
          </div>
        </div>

        <div className="inv-apply-wrap">
          <button onClick={load} className="inv-apply-btn" type="button">
            <span aria-hidden="true" style={{ display: "inline-flex" }}>
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none">
                <path
                  d="M10.5 18a7.5 7.5 0 1 1 5.3-12.8A7.5 7.5 0 0 1 10.5 18Z"
                  stroke="currentColor"
                  strokeWidth="2.2"
                />
                <path
                  d="M16.8 16.8 21 21"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
              </svg>
            </span>
            Áp dụng bộ lọc
          </button>
        </div>
      </section>

      {/* Table */}
      <section className="inv-card" aria-label="Giao dịch">
        <table className="inv-table">
          <thead style={{ background: "#FBFCFE" }}>
            <tr>
              <th className="inv-th">Thời gian</th>
              <th className="inv-th">Loại</th>
              <th className="inv-th">Tham chiếu</th>
              <th className="inv-th">ID Thuốc</th>
              <th className="inv-th">ID Lô</th>
              <th className="inv-th">Số lượng</th>
              <th className="inv-th">Thực hiện bởi</th>
              <th className="inv-th">Ghi chú</th>
            </tr>
          </thead>

          <tbody>
            {rows.map((x) => {
              const tone = typeTone(x.type);
              const qtyClass = Number(x.qty) > 0 ? 'inv-qty-pos' : Number(x.qty) < 0 ? 'inv-qty-neg' : 'inv-qty-neutral';
              
              // Helper to generate a stable HSL color based on string
              const h = (String(x.performedBy || "U").split("").reduce((acc, char) => (acc * 31 + char.charCodeAt(0)) % 360, 0));
              const avatarStyle = {
                background: `hsl(${h} 80% 92%)`,
                color: `hsl(${h} 55% 35%)`,
              }

              return (
                <tr key={x.id}>
                  <td className="inv-td">{x.createdAt}</td>

                  <td className="inv-td">
                    <span className={`inv-pill inv-pill-${tone}`}>
                      <span className={`inv-dot inv-dot-${tone}`} />
                      {String(x.type || "").toUpperCase() || "—"}
                    </span>
                  </td>

                  <td className="inv-td">
                    <span className="inv-ref-text">
                      {x.refType}:{x.refId}
                    </span>
                  </td>

                  <td className="inv-td">
                    <div style={{ display: "grid", gap: 4 }}>
                      <div style={{ fontWeight: 950 }}>
                        {x.medicineName || x.medicineId}
                      </div>
                      <div className="inv-muted">{x.medicineId}</div>
                    </div>
                  </td>

                  <td className="inv-td">{x.lotId}</td>

                  <td className={`inv-td inv-qty ${qtyClass}`}>
                    {fmtQty(x.qty)}
                  </td>

                  <td className="inv-td">
                    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      <div className="inv-avatar" style={avatarStyle}>
                        {initials(x.performedBy)}
                      </div>
                      <div style={{ fontWeight: 950 }}>{x.performedBy}</div>
                    </div>
                  </td>

                  <td className="inv-td">
                    <span style={{ color: "#334155", fontWeight: 850 }}>
                      {x.note || ""}
                    </span>
                  </td>
                </tr>
              );
            })}

            {rows.length === 0 && (
              <tr>
                <td colSpan={8} className="inv-td inv-muted">
                  Không có dữ liệu
                </td>
              </tr>
            )}
          </tbody>
        </table>

        <div className="inv-table-footer">
          <div>
            Hiển thị <b>1</b> đến <b>{Math.min(rows.length || 0, 5) || 0}</b> trong{" "}
            <b>{rows.length.toLocaleString()}</b> giao dịch
          </div>

          <div className="inv-pager">
            <button type="button" className="inv-pager-btn inv-pager-btn-disabled" disabled>
              Trước
            </button>
            <button type="button" className="inv-pager-btn">
              Tiếp
            </button>
          </div>
        </div>
      </section>

      <div style={{ display: "none" }} className="tx-filter-grid" />
    </div>
  );
}
