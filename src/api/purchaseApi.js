import { axiosClient } from "./axiosClient";

const BASE = "http://localhost:8083/purchase/purchases";

export const purchaseApi = {
  create: async (payload) => (await axiosClient.post(BASE, payload)).data,

  list: async ({ status, supplierId, dateFrom, dateTo } = {}) => {
    const params = {};
    if (status) params.status = status;
    if (supplierId) params.supplierId = supplierId;
    if (dateFrom) params.dateFrom = dateFrom; // ISO string
    if (dateTo) params.dateTo = dateTo;
    return (await axiosClient.get(BASE, { params })).data;
  },

  get: async (id) => (await axiosClient.get(`${BASE}/${id}`)).data,

  update: async (id, payload) =>
    (await axiosClient.put(`${BASE}/${id}`, payload)).data,

  cancel: async (id, reason) =>
    (await axiosClient.post(`${BASE}/${id}/cancel`, reason ? { reason } : null))
      .data,

  items: async (id) => (await axiosClient.get(`${BASE}/${id}/items`)).data,

  addItem: async (id, payload) =>
    (await axiosClient.post(`${BASE}/${id}/items`, payload)).data,

  updateItem: async (id, itemId, payload) =>
    (await axiosClient.put(`${BASE}/${id}/items/${itemId}`, payload)).data,

  deleteItem: async (id, itemId) =>
    (await axiosClient.delete(`${BASE}/${id}/items/${itemId}`)).data,

  receive: async (id) => (await axiosClient.post(`${BASE}/${id}/receive`)).data,
};
