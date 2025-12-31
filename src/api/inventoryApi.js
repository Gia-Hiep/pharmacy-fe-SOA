import { axiosClient } from "./axiosClient";

const BASE = "http://localhost:8084/inventory";

export const inventoryApi = {
  // ===== View stock =====
  listLots: async ({ medicineId, expBefore, onlyAvailable } = {}) => {
    const params = {};
    if (medicineId) params.medicineId = medicineId;
    if (expBefore) params.expBefore = expBefore; // YYYY-MM-DD
    if (onlyAvailable !== undefined) params.onlyAvailable = !!onlyAvailable;
    return (await axiosClient.get(`${BASE}/lots`, { params })).data;
  },

  getLot: async (lotId) =>
    (await axiosClient.get(`${BASE}/lots/${lotId}`)).data,

  summary: async ({ medicineId } = {}) => {
    const params = {};
    if (medicineId) params.medicineId = medicineId;
    return (await axiosClient.get(`${BASE}/summary`, { params })).data;
  },

  // ===== Alerts =====
  lowStock: async () =>
    (await axiosClient.get(`${BASE}/alerts/low-stock`)).data,

  expiryAlerts: async ({ before } = {}) => {
    const params = {};
    if (before) params.before = before; // YYYY-MM-DD
    return (await axiosClient.get(`${BASE}/alerts/expiry`, { params })).data;
  },

  // ===== Transactions =====
  searchTransactions: async ({
    refType,
    refId,
    medicineId,
    type,
    dateFrom,
    dateTo,
  } = {}) => {
    const params = {};
    if (refType) params.refType = refType;
    if (refId) params.refId = refId;
    if (medicineId) params.medicineId = medicineId;
    if (type) params.type = type;
    if (dateFrom) params.dateFrom = dateFrom; // ISO LocalDateTime string
    if (dateTo) params.dateTo = dateTo;
    return (await axiosClient.get(`${BASE}/transactions`, { params })).data;
  },

  // ===== Admin actions =====
  adjust: async (payload) =>
    (await axiosClient.post(`${BASE}/adjust`, payload)).data,
  markDamaged: async (payload) =>
    (await axiosClient.post(`${BASE}/mark-damaged`, payload)).data,
  markExpired: async (payload) =>
    (await axiosClient.post(`${BASE}/mark-expired`, payload)).data,

  // ===== POS flow (thường dùng bên sales/purchase, FE admin vẫn test được) =====
  reserve: async (payload) =>
    (await axiosClient.post(`${BASE}/reserve`, payload)).data,
  commit: async (payload) =>
    (await axiosClient.post(`${BASE}/commit`, payload)).data,
  release: async (payload) =>
    (await axiosClient.post(`${BASE}/release`, payload)).data,

  inbound: async (payload) =>
    (await axiosClient.post(`${BASE}/inbound`, payload)).data,
};
