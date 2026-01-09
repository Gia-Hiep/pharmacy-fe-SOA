import React, { useEffect, useState } from "react";
import { inventoryApi } from "../../api/inventoryApi";
import InventoryFilters from "../../components/inventory/InventoryFilters";
import "../../assets/styles/inventory.css";

export default function InventorySummaryPage() {
  const [rows, setRows] = useState([]);
  const [err, setErr] = useState("");

  const [medicineId, setMedicineId] = useState("");

  const load = async () => {
    setErr("");
    try {
      const data = await inventoryApi.summary({
        medicineId: medicineId ? Number(medicineId) : undefined,
      });
      setRows(Array.isArray(data) ? data : []);
    } catch (e) {
      setErr(e?.response?.data?.message || e?.message || "Tải thông tin tổng quan thất bại");
    }
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const getAvailableTone = (x) => {
    const a = Number(x?.available ?? 0);
    const oh = Number(x?.onHand ?? 0);
    if (Number.isNaN(a) || Number.isNaN(oh)) return "blue";
    if (oh > 0 && a / oh <= 0.25) return "amber";
    if (a <= 50) return "amber";
    return "blue";
  };

  const iconType = (idx) => {
    const t = idx % 6;
    return t;
  };

  const Icon = ({ type }) => {
    switch (type) {
      case 1:
        return (
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none">
            <path
              d="M7 17 17 7"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            <path
              d="M8.5 7.5h4v4h-4v-4Z"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            <path
              d="M11.5 12.5h4v4h-4v-4Z"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
          </svg>
        );
      case 2:
        return (
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none">
            <path
              d="M8 5h8v5H8V5Z"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            <path
              d="M6 10h12v9a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2v-9Z"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            <path
              d="M10 14h4"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
          </svg>
        );
      case 3:
        return (
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none">
            <path
              d="M7 6h10v4H7V6Z"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            <path
              d="M8 10v10M16 10v10"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            <path
              d="M6 20h12"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
          </svg>
        );
      case 4:
        return (
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none">
            <path
              d="M9 3h6v4H9V3Z"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            <path
              d="M7 7h10v14H7V7Z"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            <path
              d="M10 12h4"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
          </svg>
        );
      default:
        return (
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none">
            <path
              d="M8 6h8v4H8V6Z"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            <path
              d="M8 14h8"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            <path
              d="M6 10h12v10a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V10Z"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
          </svg>
        );
    }
  };

  return (
    <div style={{
      maxWidth: 1120,
      margin: "28px auto",
      padding: "0 18px",
      fontFamily: "system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif",
      color: "#0F172A",
    }}>
      <div className="inv-page-header">
        <div className="inv-page-title-wrap">
          <h1 className="inv-page-h1">Tổng quan tồn kho</h1>
          <p className="inv-page-subtitle">Tổng quan thời gian thực về khả năng sẵn có của thuốc</p>
        </div>

        <button onClick={load} className="inv-btn-secondary" type="button">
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

      <div className="inv-filter-card">
        <InventoryFilters
          medicineId={medicineId}
          setMedicineId={setMedicineId}
          expBefore=""
          setExpBefore={() => {}}
          onlyAvailable={false}
          setOnlyAvailable={() => {}}
          onApply={load}
          showExpBefore={false}
          showOnlyAvailable={false}
        />
      </div>

      {err && <div className="inv-error-box">{err}</div>}

      <div className="inv-table-card">
        <table className="inv-table">
          <thead style={{ background: "#FBFCFE" }}>
            <tr style={{ textAlign: "left" }}>
              <th className="inv-th">ID Thuốc</th>
              <th className="inv-th">Tồn kho</th>
              <th className="inv-th">Đã đặt</th>
              <th className="inv-th" style={{ color: "#165DEC" }}>Khả dụng</th>
            </tr>
          </thead>

          <tbody>
            {rows.map((x, idx) => (
              <tr key={x.medicineId} style={{ background: "#FFFFFF" }}>
                <td className="inv-td">
                  <div className="inv-cell-id">
                    <div className="inv-icon-box" aria-hidden="true">
                      <Icon type={iconType(idx)} />
                    </div>
                    <span className="inv-font-bold">{x.medicineId}</span>
                  </div>
                </td>

                <td className="inv-td" style={{ color: "#1F2A44" }}>{x.onHand}</td>
                <td className="inv-td" style={{ color: "#1F2A44" }}>{x.reserved}</td>

                <td className="inv-td">
                  <span className={`inv-pill inv-pill-${getAvailableTone(x)}`}>{x.available}</span>
                </td>
              </tr>
            ))}

            {rows.length === 0 && (
              <tr>
                <td colSpan={4} className="inv-td inv-muted">
                  Không có dữ liệu
                </td>
              </tr>
            )}
          </tbody>
        </table>

        <div className="inv-table-footer">
          <div>
            Hiển thị <b style={{ color: "#0F172A" }}>1</b> đến{" "}
            <b style={{ color: "#0F172A" }}>{Math.min(rows.length || 0, 6) || 0}</b>{" "}
            trong <b style={{ color: "#0F172A" }}>{rows.length}</b> kết quả
          </div>

          <div className="inv-pager" aria-hidden="true">
            <button type="button" className="inv-pager-btn">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none">
                <path
                  d="M15 18 9 12l6-6"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
            <button type="button" className="inv-pager-btn">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none">
                <path
                  d="M9 6l6 6-6 6"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
