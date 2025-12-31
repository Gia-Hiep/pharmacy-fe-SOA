import { axiosClient } from "./axiosClient";

const BASE = "http://localhost:8082/prescriptions";

export const prescriptionApi = {
  // CREATE
  create: async (payload) => (await axiosClient.post(`${BASE}`, payload)).data,

  // LIST + FILTER
  list: async (params = {}) =>
    (await axiosClient.get(`${BASE}`, { params })).data,

  // READ
  get: async (id) => (await axiosClient.get(`${BASE}/${id}`)).data,
  items: async (id) => (await axiosClient.get(`${BASE}/${id}/items`)).data,

  // ITEMS
  addItem: async (id, payload) =>
    (await axiosClient.post(`${BASE}/${id}/items`, payload)).data,

  // STATUS
  updateStatus: async (id, status) =>
    (await axiosClient.post(`${BASE}/${id}/status`, { status })).data,
};
