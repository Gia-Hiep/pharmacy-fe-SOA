import { salesApi } from "./salesApi";

function startOfDayISO() {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  return d.toISOString(); // đủ dùng cho query nếu BE parse ISO được
}
function endOfDayISO() {
  const d = new Date();
  d.setHours(23, 59, 59, 999);
  return d.toISOString();
}

export const dashboardCashierApi = {
  loadTodayInvoices: async ({ cashierId } = {}) => {
    const list = await salesApi.listInvoices({
      cashierId,
      dateFrom: startOfDayISO(),
      dateTo: endOfDayISO(),
    });

    const invoices = Array.isArray(list) ? list : [];
    const paid = invoices.filter((x) => String(x?.paymentStatus || "").toUpperCase() === "PAID");
    const unpaid = invoices.filter((x) => String(x?.paymentStatus || "").toUpperCase() !== "PAID");

    const revenue = paid.reduce((sum, x) => sum + Number(x?.total || 0), 0);

    // recent: sort by updatedAt/createdAt desc if exists
    const recent = [...invoices].sort((a, b) => {
      const ta = new Date(a?.updatedAt || a?.createdAt || 0).getTime();
      const tb = new Date(b?.updatedAt || b?.createdAt || 0).getTime();
      return tb - ta;
    });

    // checkout pending = WAIT_PAYMENT hoặc UNPAID
    const checkoutPending = invoices.filter(
      (x) => String(x?.status || "").toUpperCase() === "WAIT_PAYMENT"
    );

    return {
      invoices,
      invoicesToday: invoices.length,
      revenueToday: revenue,
      unpaidCount: unpaid.length,
      checkoutPendingCount: checkoutPending.length,
      recent: recent.slice(0, 10),
    };
  },
};
