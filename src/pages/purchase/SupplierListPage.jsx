import React, { useEffect, useMemo, useState } from "react";
import { supplierApi } from "../../api/supplierApi";
import { useNavigate } from "react-router-dom";

export default function SupplierListPage() {
  const nav = useNavigate();
  const [rows, setRows] = useState([]);
  const [err, setErr] = useState("");

  const load = async () => {
    setErr("");
    try {
      setRows(await supplierApi.list());
    } catch (e) {
      setErr(
        e?.response?.data?.message || e?.message || "Tải danh sách nhà cung cấp thất bại"
      );
    }
  };

  useEffect(() => {
    (async () => {
      await load();
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const styles = useMemo(
    () => ({
      page: {
        maxWidth: 1120,
        margin: "0 auto",
        padding: "22px 14px 40px",
        fontFamily:
          "system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif",
        color: "#0F172A",
      },

      crumb: {
        color: "#94A3B8",
        fontWeight: 800,
        fontSize: 14,
        display: "flex",
        alignItems: "center",
        gap: 10,
        marginBottom: 8,
      },
      crumbLink: {
        color: "#64748B",
        textDecoration: "none",
        fontWeight: 900,
      },
      crumbActive: { color: "#0F172A", fontWeight: 950 },

      title: {
        margin: "0 0 4px",
        fontSize: 34,
        fontWeight: 950,
        letterSpacing: "-0.02em",
      },
      subTitle: {
        margin: "0 0 16px",
        color: "#64748B",
        fontWeight: 800,
      },

      toolbarCard: {
        border: "1px solid #E6EDF7",
        background: "#FFFFFF",
        borderRadius: 14,
        padding: 16,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 12,
        boxShadow: "0 10px 30px rgba(15, 23, 42, 0.06)",
        marginBottom: 16,
      },

      searchWrap: {
        position: "relative",
        width: "min(520px, 100%)",
      },
      search: {
        width: "100%",
        height: 44,
        borderRadius: 10,
        border: "1px solid #E6EDF7",
        background: "#F8FAFC",
        padding: "0 12px 0 40px",
        outline: "none",
        fontSize: 14.5,
        color: "#0F172A",
      },
      searchIcon: {
        position: "absolute",
        left: 12,
        top: "50%",
        transform: "translateY(-50%)",
        width: 18,
        height: 18,
        color: "#94A3B8",
      },

      toolsRight: {
        display: "flex",
        alignItems: "center",
        gap: 12,
        flexWrap: "wrap",
        justifyContent: "flex-end",
      },

      iconBtn: {
        width: 42,
        height: 42,
        borderRadius: 12,
        border: "1px solid transparent",
        background: "transparent",
        cursor: "pointer",
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        color: "#0F172A",
      },

      primaryBtn: {
        height: 44,
        padding: "0 16px",
        borderRadius: 12,
        border: "1px solid rgba(15, 23, 42, 0.10)",
        background: "#165DEC",
        color: "#fff",
        fontWeight: 950,
        cursor: "pointer",
        display: "inline-flex",
        alignItems: "center",
        gap: 10,
        boxShadow: "0 12px 24px rgba(22, 93, 236, 0.18)",
      },

      error: {
        marginBottom: 12,
        color: "#B91C1C",
        background: "#FEF2F2",
        border: "1px solid #FECACA",
        padding: "10px 12px",
        borderRadius: 12,
        fontWeight: 900,
      },

      tableCard: {
        border: "1px solid #E6EDF7",
        background: "#FFFFFF",
        borderRadius: 14,
        overflow: "hidden",
        boxShadow: "0 10px 30px rgba(15, 23, 42, 0.06)",
      },

      table: { width: "100%", borderCollapse: "separate", borderSpacing: 0 },
      thead: { background: "#F8FAFC" },
      th: {
        textAlign: "left",
        padding: "14px 16px",
        borderBottom: "1px solid #E6EDF7",
        color: "#64748B",
        fontSize: 12.5,
        letterSpacing: "0.08em",
        textTransform: "uppercase",
        fontWeight: 950,
      },
      td: {
        padding: "16px",
        borderBottom: "1px solid #EEF2F7",
        verticalAlign: "middle",
        fontWeight: 800,
        color: "#0F172A",
      },

      nameCell: { display: "grid", gap: 4 },
      supplierName: { fontWeight: 950 },
      supplierMeta: { color: "#64748B", fontWeight: 800, fontSize: 13 },

      codePill: {
        display: "inline-flex",
        alignItems: "center",
        padding: "6px 10px",
        borderRadius: 999,
        border: "1px solid #E6EDF7",
        background: "#F8FAFC",
        fontWeight: 950,
        color: "#0F172A",
        width: "fit-content",
      },

      statusPill: (active) => ({
        display: "inline-flex",
        alignItems: "center",
        padding: "6px 12px",
        borderRadius: 999,
        fontWeight: 950,
        border: "1px solid",
        borderColor: active ? "#BBF7D0" : "#E2E8F0",
        background: active ? "#DCFCE7" : "#F1F5F9",
        color: active ? "#166534" : "#0F172A",
        width: "fit-content",
      }),

      footerRow: {
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "12px 16px",
        background: "#FFFFFF",
        color: "#64748B",
        fontWeight: 800,
      },
      pager: { display: "flex", alignItems: "center", gap: 10 },
      pageBtn: (active) => ({
        width: 34,
        height: 34,
        borderRadius: 8,
        border: "1px solid",
        borderColor: active ? "#165DEC" : "#E2E8F0",
        background: active ? "#165DEC" : "#FFFFFF",
        color: active ? "#FFFFFF" : "#0F172A",
        cursor: "pointer",
        fontWeight: 950,
      }),
      pagerLink: {
        border: "none",
        background: "transparent",
        cursor: "pointer",
        color: "#64748B",
        fontWeight: 900,
      },
    }),
    []
  );

  // UI-only: show a search box like the mock (does NOT filter data to avoid logic changes)
  const [searchUi, setSearchUi] = useState("");

  const total = rows.length;
  const showFrom = total === 0 ? 0 : 1;
  const showTo = Math.min(total, 5); // UI-only pagination display like the mock

  // UI-only helpers (best-effort if API doesn’t have these fields)
  const getStatus = (s) => {
    if (typeof s?.status === "string") return s.status;
    return "Hoạt động";
  };
  const isActive = (s) => {
    const st = String(getStatus(s)).toLowerCase();
    return st.includes("hoat") || st.includes("active") || st === "true";
  };

  const getAddress = (s) => s?.address || s?.addr || s?.location || ""; // show only if you already have it from API

  return (
    <div style={styles.page}>
      {/* Breadcrumb */}
      <div style={styles.crumb}>
        <span style={styles.crumbLink}>Trang chủ</span>
        <span>/</span>
        <span style={styles.crumbLink}>Nhập hàng</span>
        <span>/</span>
        <span style={styles.crumbActive}>Nhà cung cấp</span>
      </div>

      {/* Title */}
      <h1 style={styles.title}>Nhà cung cấp</h1>
      <p style={styles.subTitle}>
        Quản lý danh sách và thông tin liên hệ nhà cung cấp dược phẩm
      </p>

      {/* Toolbar */}
      <div style={styles.toolbarCard}>
        <div style={styles.searchWrap}>
          <span style={styles.searchIcon} aria-hidden="true">
            <SearchIcon />
          </span>
          <input
            placeholder="Tìm kiếm theo tên, mã, SĐT..."
            value={searchUi}
            onChange={(e) => setSearchUi(e.target.value)}
            style={styles.search}
            aria-label="Search suppliers (UI only)"
          />
        </div>

        <div style={styles.toolsRight}>
          <button
            type="button"
            style={styles.iconBtn}
            onClick={load}
            title="Tải lại"
            aria-label="Tải lại"
          >
            <ReloadIcon />
          </button>
          <button
            type="button"
            style={styles.iconBtn}
            title="Bộ lọc"
            aria-label="Bộ lọc (chỉ xem)"
            onClick={() => {
              // UI-only
              // eslint-disable-next-line no-alert
              alert("Giao diện bộ lọc (chỉ xem).");
            }}
          >
            <FilterIcon />
          </button>

          <button
            type="button"
            style={styles.primaryBtn}
            onClick={() => nav("/purchase/suppliers/new")}
          >
            <PlusIcon />
            Thêm NCC
          </button>
        </div>
      </div>

      {err && <div style={styles.error}>{err}</div>}

      {/* Table card */}
      <section style={styles.tableCard} aria-label="Suppliers table">
        <table style={styles.table}>
          <thead style={styles.thead}>
            <tr>
              <th style={styles.th}>#</th>
              <th style={styles.th}>Mã NCC</th>
              <th style={styles.th}>Tên nhà cung cấp</th>
              <th style={styles.th}>Số điện thoại</th>
              <th style={styles.th}>Trạng thái</th>
              <th style={{ ...styles.th, textAlign: "right" }}>Thao tác</th>
            </tr>
          </thead>

          <tbody>
            {rows.map((s, idx) => {
              const st = getStatus(s);
              const active = isActive(s);
              const address = getAddress(s);

              return (
                <tr key={s.id}>
                  <td style={{ ...styles.td, width: 60, color: "#334155" }}>
                    {idx + 1}
                  </td>

                  <td style={{ ...styles.td, width: 140 }}>
                    <span style={styles.codePill}>
                      {s.code || `SUP${s.id}`}
                    </span>
                  </td>

                  <td style={styles.td}>
                    <div style={styles.nameCell}>
                      <div style={styles.supplierName}>{s.name}</div>
                      {!!address && (
                        <div style={styles.supplierMeta}>{address}</div>
                      )}
                    </div>
                  </td>

                  <td style={{ ...styles.td, width: 200, color: "#334155" }}>
                    {s.phone}
                  </td>

                  <td style={{ ...styles.td, width: 160 }}>
                    <span style={styles.statusPill(active)}>{st}</span>
                  </td>

                  <td style={{ ...styles.td, width: 110, textAlign: "right" }}>
                    {/* UI only action placeholder to match layout */}
                    <button
                      type="button"
                      style={{
                        border: "none",
                        background: "transparent",
                        cursor: "pointer",
                        color: "#94A3B8",
                      }}
                      aria-label="Xem (chỉ xem)"
                      title="Xem (chỉ xem)"
                      onClick={() => {
                        // UI-only: don’t change routing/behavior
                        // eslint-disable-next-line no-alert
                        alert("Chưa có trang chi tiết NCC trong page này.");
                      }}
                    >
                      <EyeIcon />
                    </button>
                  </td>
                </tr>
              );
            })}

            {rows.length === 0 && (
              <tr>
                <td colSpan={6} style={{ ...styles.td, color: "#64748B" }}>
                  Chưa có dữ liệu.
                </td>
              </tr>
            )}
          </tbody>
        </table>

        {/* Footer / pagination (UI only) */}
        <div style={styles.footerRow}>
          <div>
            Hiển thị {showFrom}-{showTo} trong tổng số {total} nhà cung cấp
          </div>

          <div style={styles.pager}>
            <button type="button" style={styles.pagerLink} disabled>
              Trước
            </button>
            <button type="button" style={styles.pageBtn(true)}>
              1
            </button>
            <button type="button" style={styles.pageBtn(false)}>
              2
            </button>
            <button type="button" style={styles.pageBtn(false)}>
              3
            </button>
            <span style={{ color: "#94A3B8", fontWeight: 900 }}>…</span>
            <button type="button" style={styles.pagerLink} disabled>
              Sau
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

/* ===== UI-only icons ===== */
function SearchIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M10.5 18a7.5 7.5 0 1 1 0-15 7.5 7.5 0 0 1 0 15Z"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path
        d="M16.5 16.5 21 21"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}
function ReloadIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M20 12a8 8 0 1 1-2.34-5.66"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M20 4v6h-6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
function FilterIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M4 6h16M7 12h10M10 18h4"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  );
}
function PlusIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M12 5v14M5 12h14"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    </svg>
  );
}
function EyeIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M2.5 12s3.5-7 9.5-7 9.5 7 9.5 7-3.5 7-9.5 7-9.5-7-9.5-7Z"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path
        d="M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z"
        stroke="currentColor"
        strokeWidth="2"
      />
    </svg>
  );
}
