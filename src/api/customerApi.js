import { axiosClient } from "./axiosClient";

const BASE = "http://localhost:8086/customers";

export const customerApi = {
  list() {
    return axiosClient.get(BASE).then((r) => r.data);
  },
  get(id) {
    return axiosClient.get(`${BASE}/${id}`).then((r) => r.data);
  },
  getByPhone(phone) {
    return axiosClient.get(`${BASE}/phone/${phone}`).then((r) => r.data);
  },
  create(data) {
    return axiosClient.post(BASE, data).then((r) => r.data);
  },
  update(id, data) {
    return axiosClient.put(`${BASE}/${id}`, data).then((r) => r.data);
  },
};
