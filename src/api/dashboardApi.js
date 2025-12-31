import { axiosClient } from "./axiosClient";

const AUTH = "http://localhost:8081/auth";
const CATALOG = "http://localhost:8087/catalog";
const INVENTORY = "http://localhost:8084/inventory";
const PURCHASE = "http://localhost:8083/purchase";
const SALES = "http://localhost:8085/sales";

export const dashboardApi = {
  // users
  listUsers: async () => (await axiosClient.get(`${AUTH}/users`)).data,

  // catalog
  countMedicines: async () =>
    (await axiosClient.get(`${CATALOG}/medicines/search`, { params: { q: "" } }))
      .data,

  // inventory alerts
  lowStock: async () => (await axiosClient.get(`${INVENTORY}/alerts/low-stock`)).data,
  expiring: async (before) =>
    (await axiosClient.get(`${INVENTORY}/alerts/expiry`, { params: { before } }))
      .data,

  // purchases today
  purchasesToday: async (dateFrom, dateTo) =>
    (await axiosClient.get(`${PURCHASE}/purchases`, { params: { dateFrom, dateTo } }))
      .data,

  // revenue today: lấy invoices PAID trong ngày
  paidInvoicesToday: async (dateFrom, dateTo) =>
    (await axiosClient.get(`${SALES}/invoices`, {
      params: { paymentStatus: "PAID", dateFrom, dateTo },
    })).data,
};
