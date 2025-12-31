import React, { useMemo, useState } from "react";
import { purchaseApi } from "../../api/purchaseApi";

export default function PurchaseItemsTable({ purchase, items, onRun }) {
  const [form, setForm] = useState({
    medicineId: "",
    lotNumber: "",
    expiryDate: "",
    importPrice: "",
    qty: "",
  });

  const canEdit = purchase.status === "DRAFT";

  const add = async (e) => {
    e.preventDefault();
    await onRun(
      () =>
        purchaseApi.addItem(purchase.id, {
          medicineId: Number(form.medicineId),
          lotNumber: form.lotNumber,
          expiryDate: form.expiryDate, // YYYY-MM-DD
          importPrice: Number(form.importPrice),
          qty: Number(form.qty),
        }),
      "Đã thêm item"
    );

    setForm({
      medicineId: "",
      lotNumber: "",
      expiryDate: "",
      importPrice: "",
      qty: "",
    });
  };

  const update = async (itemId) => {
    const newQty = prompt("Số lượng mới?");
    if (newQty == null) return;
    await onRun(
      () =>
        purchaseApi.updateItem(purchase.id, itemId, { qty: Number(newQty) }),
      "Đã cập nhật item"
    );
  };

  const del = async (itemId) => {
    if (!window.confirm("Xóa item?")) return;
    await onRun(
      () => purchaseApi.deleteItem(purchase.id, itemId),
      "Đã xóa item"
    );
  };

  const styles = useMemo(
    () => ({
      wrap: {
        border: "1px solid #E6EDF7",
        borderRadius: 14,
        overflow: "hidden",
        background: "#FFFFFF",
        boxShadow: "0 18px 40px rgba(15, 23, 42, 0.06)",
        fontFamily:
          "system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif",
      },

      head: {
        padding: "18px 18px 14px",
        borderBottom: "1px solid #EEF2F7",
        display: "flex",
        alignItems: "flex-start",
        justifyContent: "space-between",
        gap: 12,
      },
      titleWrap: { display: "grid", gap: 6 },
      h3: { margin: 0, fontSize: 20, fontWeight: 950, color: "#0F172A" },
      sub: { margin: 0, color: "#64748B", fontWeight: 850 },

      statusPill: {
        height: 28,
        padding: "0 10px",
        borderRadius: 999,
        border: "1px solid #DCE9FF",
        background: "#EEF5FF",
        color: "#165DEC",
        fontWeight: 950,
        display: "inline-flex",
        alignItems: "center",
        gap: 8,
        whiteSpace: "nowrap",
      },
      dot: {
        width: 8,
        height: 8,
        borderRadius: 999,
        background: "#165DEC",
        boxShadow: "0 0 0 3px rgba(22,93,236,0.15)",
      },

      body: { padding: 18 },

      warn: {
        marginBottom: 14,
        borderRadius: 12,
        border: "1px solid #FCD34D",
        background: "#FFF7E6",
        padding: "12px 14px",
        display: "flex",
        alignItems: "flex-start",
        gap: 12,
        color: "#92400E",
      },
      warnIcon: {
        width: 30,
        height: 30,
        borderRadius: 999,
        background: "#F59E0B",
        color: "#FFFFFF",
        display: "grid",
        placeItems: "center",
        flex: "0 0 auto",
      },
      warnTitle: { margin: 0, fontWeight: 950, color: "#92400E" },
      warnText: { margin: "4px 0 0", fontWeight: 850, color: "#92400E" },

      tableCard: {
        border: "1px solid #E6EDF7",
        borderRadius: 12,
        overflow: "hidden",
        background: "#FFFFFF",
      },
      table: { width: "100%", borderCollapse: "separate", borderSpacing: 0 },
      th: {
        textAlign: "left",
        padding: "14px 14px",
        fontSize: 13,
        fontWeight: 950,
        color: "#64748B",
        background: "#F8FAFF",
        borderBottom: "1px solid #EEF2F7",
      },
      td: {
        padding: "16px 14px",
        borderBottom: "1px solid #EEF2F7",
        color: "#0F172A",
        fontWeight: 850,
        verticalAlign: "middle",
      },
      muted: { color: "#64748B", fontWeight: 850 },

      qtyPill: {
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "4px 10px",
        borderRadius: 999,
        background: "#F1F5F9",
        border: "1px solid #E2E8F0",
        fontWeight: 950,
        color: "#0F172A",
        minWidth: 44,
      },

      iconBtn: {
        width: 34,
        height: 34,
        borderRadius: 10,
        border: "1px solid #E6EDF7",
        background: "#FFFFFF",
        cursor: "pointer",
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
      },
      iconBtnBlue: {
        borderColor: "rgba(22,93,236,0.25)",
        color: "#165DEC",
      },
      iconBtnRed: {
        borderColor: "rgba(220,38,38,0.25)",
        color: "#DC2626",
      },

      footerRow: {
        padding: "10px 14px",
        display: "flex",
        justifyContent: "flex-end",
        color: "#64748B",
        fontWeight: 850,
        fontSize: 13,
      },

      addHead: {
        marginTop: 18,
        display: "flex",
        alignItems: "center",
        gap: 10,
        fontWeight: 950,
        fontSize: 18,
        color: "#0F172A",
      },
      plus: {
        width: 22,
        height: 22,
        borderRadius: 999,
        background: "#165DEC",
        color: "#fff",
        display: "grid",
        placeItems: "center",
        boxShadow: "0 10px 20px rgba(22, 93, 236, 0.18)",
        flex: "0 0 auto",
      },

      formCard: {
        marginTop: 10,
        borderRadius: 12,
        border: "1px solid #E6EDF7",
        background: "#F8FAFF",
        padding: 14,
      },

      grid: {
        display: "grid",
        gridTemplateColumns: "1.6fr 1fr 1fr 1fr 0.6fr auto",
        gap: 12,
        alignItems: "end",
      },
      field: { display: "grid", gap: 8 },
      label: {
        fontSize: 13,
        fontWeight: 950,
        color: "#0F172A",
        display: "flex",
        alignItems: "center",
        gap: 6,
      },
      star: { color: "#EF4444" },

      controlWrap: { position: "relative" },
      controlIcon: {
        position: "absolute",
        left: 12,
        top: "50%",
        transform: "translateY(-50%)",
        color: "#94A3B8",
        pointerEvents: "none",
      },
      input: {
        width: "100%",
        height: 42,
        borderRadius: 12,
        border: "1px solid #D7E2F2",
        background: "#FFFFFF",
        padding: "0 12px",
        outline: "none",
        fontWeight: 850,
        color: "#0F172A",
        boxShadow: "0 10px 24px rgba(15, 23, 42, 0.06)",
      },
      inputWithIcon: {
        paddingLeft: 38,
      },

      primaryBtn: {
        height: 42,
        padding: "0 16px",
        borderRadius: 12,
        border: "1px solid rgba(22, 93, 236, 0.25)",
        background: "#165DEC",
        color: "#fff",
        fontWeight: 950,
        cursor: "pointer",
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 10,
        boxShadow: "0 14px 28px rgba(22, 93, 236, 0.18)",
        whiteSpace: "nowrap",
        minWidth: 140,
      },
      disabled: { opacity: 0.55, cursor: "not-allowed" },

      helper: {
        marginTop: 10,
        color: "#92400E",
        fontWeight: 850,
        fontSize: 13,
      },

      // small screens
      responsiveStyle: `
        @media (max-width: 980px) {
          .purchase-items-grid {
            grid-template-columns: 1fr 1fr;
          }
          .purchase-items-grid .btnCol {
            grid-column: 1 / -1;
          }
        }
        @media (max-width: 560px) {
          .purchase-items-grid {
            grid-template-columns: 1fr;
          }
        }
      `,
    }),
    []
  );

  const prettyItemId = (id) => (id != null ? `#${id}` : "");

  return (
    <section style={styles.wrap} aria-label="Danh sách item">
      <style>{styles.responsiveStyle}</style>

      <header style={styles.head}>
        <div style={styles.titleWrap}>
          <h3 style={styles.h3}>Danh sách item</h3>
          <p style={styles.sub}>Quản lý chi tiết phiếu nhập và nhập kho.</p>
        </div>

        <div
          style={styles.statusPill}
          title={`Trạng thái phiếu nhập: ${purchase.status}`}
        >
          <span style={styles.dot} />
          {purchase.status || "—"}
        </div>
      </header>

      <div style={styles.body}>
        {!canEdit && (
          <div style={styles.warn} role="alert">
            <div style={styles.warnIcon} aria-hidden="true">
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none">
                <path
                  d="M12 9v5"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
                <path
                  d="M12 17h.01"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
                <path
                  d="M10.3 4.5a2 2 0 0 1 3.4 0L22 19.2a2 2 0 0 1-1.7 3H3.7a2 2 0 0 1-1.7-3L10.3 4.5Z"
                  fill="currentColor"
                  opacity="0.15"
                />
              </svg>
            </div>
            <div>
              <p style={styles.warnTitle}>Bị giới hạn chỉnh sửa</p>
              <p style={styles.warnText}>
                Chỉ sửa được khi DRAFT (Items can only be edited when status is
                DRAFT).
              </p>
            </div>
          </div>
        )}

        <div style={styles.tableCard}>
          <table style={styles.table}>
            <thead>
              <tr>
                <th style={styles.th}>Mã item</th>
                <th style={styles.th}>Mã thuốc</th>
                <th style={styles.th}>Số lô</th>
                <th style={styles.th}>Ngày hết hạn</th>
                <th style={styles.th}>Giá nhập</th>
                <th style={styles.th}>Số lượng</th>
                <th style={{ ...styles.th, textAlign: "right" }}>Thao tác</th>
              </tr>
            </thead>
            <tbody>
              {items.map((it) => (
                <tr key={it.id}>
                  <td style={{ ...styles.td, color: "#64748B" }}>
                    {prettyItemId(it.id)}
                  </td>

                  <td style={styles.td}>{it.medicineId}</td>

                  <td style={{ ...styles.td, color: "#334155" }}>
                    {it.lotNumber}
                  </td>

                  <td style={styles.td}>
                    <span
                      style={{
                        display: "inline-flex",
                        gap: 10,
                        alignItems: "center",
                      }}
                    >
                      <span aria-hidden="true" style={{ color: "#94A3B8" }}>
                        <svg
                          viewBox="0 0 24 24"
                          width="18"
                          height="18"
                          fill="none"
                        >
                          <path
                            d="M7 3v3M17 3v3"
                            stroke="currentColor"
                            strokeWidth="2.2"
                            strokeLinecap="round"
                          />
                          <path
                            d="M4 7h16"
                            stroke="currentColor"
                            strokeWidth="2.2"
                            strokeLinecap="round"
                          />
                          <path
                            d="M6 21h12a2 2 0 0 0 2-2V7H4v12a2 2 0 0 0 2 2Z"
                            stroke="currentColor"
                            strokeWidth="2.2"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </span>
                      {it.expiryDate || <span style={styles.muted}>—</span>}
                    </span>
                  </td>

                  <td style={styles.td}>
                    {it.importPrice != null
                      ? `$${Number(it.importPrice).toFixed(2)}`
                      : "—"}
                  </td>

                  <td style={styles.td}>
                    <span style={styles.qtyPill}>{it.qty}</span>
                  </td>

                  <td style={{ ...styles.td, textAlign: "right" }}>
                    <span style={{ display: "inline-flex", gap: 10 }}>
                      <button
                        type="button"
                        disabled={!canEdit}
                        onClick={() => update(it.id)}
                        style={{
                          ...styles.iconBtn,
                          ...styles.iconBtnBlue,
                          ...(canEdit ? null : styles.disabled),
                        }}
                        title="Sửa số lượng"
                        aria-label="Sửa số lượng"
                      >
                        <svg
                          viewBox="0 0 24 24"
                          width="18"
                          height="18"
                          fill="none"
                        >
                          <path
                            d="M4 20h4l10.5-10.5a2 2 0 0 0 0-2.8l-1.2-1.2a2 2 0 0 0-2.8 0L4 16v4Z"
                            stroke="currentColor"
                            strokeWidth="2.2"
                            strokeLinejoin="round"
                          />
                          <path
                            d="M13 6l5 5"
                            stroke="currentColor"
                            strokeWidth="2.2"
                            strokeLinecap="round"
                          />
                        </svg>
                      </button>

                      <button
                        type="button"
                        disabled={!canEdit}
                        onClick={() => del(it.id)}
                        style={{
                          ...styles.iconBtn,
                          ...styles.iconBtnRed,
                          ...(canEdit ? null : styles.disabled),
                        }}
                        title="Xóa item"
                        aria-label="Xóa item"
                      >
                        <svg
                          viewBox="0 0 24 24"
                          width="18"
                          height="18"
                          fill="none"
                        >
                          <path
                            d="M9 3h6l1 2h4v3H4V5h4l1-2Z"
                            stroke="currentColor"
                            strokeWidth="2.2"
                            strokeLinejoin="round"
                          />
                          <path
                            d="M6 8h12v13H6z"
                            stroke="currentColor"
                            strokeWidth="2.2"
                            strokeLinejoin="round"
                          />
                          <path
                            d="M10 12v6M14 12v6"
                            stroke="currentColor"
                            strokeWidth="2.2"
                            strokeLinecap="round"
                          />
                        </svg>
                      </button>
                    </span>
                  </td>
                </tr>
              ))}

              {items.length === 0 && (
                <tr>
                  <td colSpan={7} style={{ ...styles.td, ...styles.muted }}>
                    Chưa có item.
                  </td>
                </tr>
              )}
            </tbody>
          </table>

          <div style={styles.footerRow}>Hiển thị {items.length} item</div>
        </div>

        <div style={styles.addHead}>
          <span style={styles.plus} aria-hidden="true">
            <svg viewBox="0 0 24 24" width="14" height="14" fill="none">
              <path
                d="M12 5v14M5 12h14"
                stroke="currentColor"
                strokeWidth="2.6"
                strokeLinecap="round"
              />
            </svg>
          </span>
          Thêm item mới
        </div>

        <form onSubmit={add} style={styles.formCard}>
          <div className="purchase-items-grid" style={styles.grid}>
            <div style={styles.field}>
              <div style={styles.label}>
                Mã thuốc <span style={styles.star}>*</span>
              </div>
              <div style={styles.controlWrap}>
                <span style={styles.controlIcon} aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="none">
                    <path
                      d="m21 21-4.3-4.3"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                    />
                    <path
                      d="M10.5 18a7.5 7.5 0 1 1 0-15 7.5 7.5 0 0 1 0 15Z"
                      stroke="currentColor"
                      strokeWidth="2.2"
                    />
                  </svg>
                </span>
                <input
                  placeholder="Tìm thuốc..."
                  value={form.medicineId}
                  onChange={(e) =>
                    setForm({ ...form, medicineId: e.target.value })
                  }
                  style={{ ...styles.input, ...styles.inputWithIcon }}
                  disabled={!canEdit}
                />
              </div>
            </div>

            <div style={styles.field}>
              <div style={styles.label}>
                Số lô <span style={styles.star}>*</span>
              </div>
              <input
                placeholder="VD: LOT-123"
                value={form.lotNumber}
                onChange={(e) => setForm({ ...form, lotNumber: e.target.value })}
                style={styles.input}
                disabled={!canEdit}
              />
            </div>

            <div style={styles.field}>
              <div style={styles.label}>
                Ngày hết hạn <span style={styles.star}>*</span>
              </div>
              <input
                type="date"
                value={form.expiryDate}
                onChange={(e) => setForm({ ...form, expiryDate: e.target.value })}
                style={styles.input}
                disabled={!canEdit}
              />
            </div>

            <div style={styles.field}>
              <div style={styles.label}>
                Giá nhập <span style={styles.star}>*</span>
              </div>
              <div style={styles.controlWrap}>
                <span style={styles.controlIcon} aria-hidden="true">
                  <span style={{ fontWeight: 950 }}>$</span>
                </span>
                <input
                  type="number"
                  step="0.01"
                  placeholder="0.00"
                  value={form.importPrice}
                  onChange={(e) =>
                    setForm({ ...form, importPrice: e.target.value })
                  }
                  style={{ ...styles.input, ...styles.inputWithIcon }}
                  disabled={!canEdit}
                />
              </div>
            </div>

            <div style={styles.field}>
              <div style={styles.label}>
                Số lượng <span style={styles.star}>*</span>
              </div>
              <input
                type="number"
                placeholder="1"
                value={form.qty}
                onChange={(e) => setForm({ ...form, qty: e.target.value })}
                style={styles.input}
                disabled={!canEdit}
              />
            </div>

            <div className="btnCol" style={{ display: "grid", gap: 8 }}>
              <button
                type="submit"
                style={{
                  ...styles.primaryBtn,
                  ...(canEdit ? null : styles.disabled),
                }}
                disabled={!canEdit}
              >
                <span aria-hidden="true" style={{ display: "inline-flex" }}>
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="none">
                    <path
                      d="M12 5v14M5 12h14"
                      stroke="currentColor"
                      strokeWidth="2.6"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
                Thêm item
              </button>

              {!canEdit && (
                <div style={styles.helper}>
                  Chỉ sửa được khi DRAFT (Items can only be edited when status
                  is DRAFT).
                </div>
              )}
            </div>
          </div>
        </form>
      </div>
    </section>
  );
}
