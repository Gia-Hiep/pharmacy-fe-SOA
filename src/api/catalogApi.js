import { axiosClient } from "./axiosClient";

const CATALOG_BASE = "http://localhost:8087/catalog";

export const catalogApi = {
  // ===== Categories =====
  listCategories: async () =>
    (await axiosClient.get(`${CATALOG_BASE}/categories`)).data,

  createCategory: async (payload) =>
    (await axiosClient.post(`${CATALOG_BASE}/categories`, payload)).data,

  // ===== Medicines =====
  getMedicine: async (id) =>
    (await axiosClient.get(`${CATALOG_BASE}/medicines/${id}`)).data,

  getMedicineByCode: async (code) =>
    (
      await axiosClient.get(
        `${CATALOG_BASE}/medicines/code/${encodeURIComponent(code)}`
      )
    ).data,

  getMedicineByBarcode: async (barcode) =>
    (
      await axiosClient.get(
        `${CATALOG_BASE}/medicines/barcode/${encodeURIComponent(barcode)}`
      )
    ).data,

  searchMedicines: async (q) =>
    (
      await axiosClient.get(`${CATALOG_BASE}/medicines/search`, {
        params: { q },
      })
    ).data,

  createMedicine: async (payload) =>
    (await axiosClient.post(`${CATALOG_BASE}/medicines`, payload)).data,

  updateMedicine: async (id, payload) =>
    (await axiosClient.put(`${CATALOG_BASE}/medicines/${id}`, payload)).data,

  updatePrice: async (id, newPrice) =>
    (
      await axiosClient.put(`${CATALOG_BASE}/medicines/${id}/price`, {
        newPrice,
      })
    ).data,
};
