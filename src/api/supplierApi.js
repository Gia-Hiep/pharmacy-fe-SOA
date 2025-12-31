import { axiosClient } from "./axiosClient";

const BASE = "http://localhost:8083/purchase/suppliers";

export const supplierApi = {
  list: async () => (await axiosClient.get(BASE)).data,

  create: async (payload) => (await axiosClient.post(BASE, payload)).data,
};
