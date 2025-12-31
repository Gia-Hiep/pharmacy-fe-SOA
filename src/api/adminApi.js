import { axiosClient } from "./axiosClient";

const BASE = "http://localhost:8081/auth";

export const adminApi = {
  listRoles: async () => (await axiosClient.get(`${BASE}/roles`)).data,

  listUsers: async ({ q, role } = {}) => {
    const params = {};
    if (q) params.q = q;
    if (role) params.role = role;
    return (await axiosClient.get(`${BASE}/users`, { params })).data;
  },

  getUser: async (id) => (await axiosClient.get(`${BASE}/users/${id}`)).data,

  createUser: async (payload) =>
    (await axiosClient.post(`${BASE}/users`, payload)).data,

  updateUser: async (id, payload) =>
    (await axiosClient.put(`${BASE}/users/${id}`, payload)).data,

  changePassword: async (id, newPassword) =>
    (await axiosClient.put(`${BASE}/users/${id}/password`, { newPassword })).data,

  setRoles: async (id, roles) =>
    (await axiosClient.put(`${BASE}/users/${id}/roles`, { roles })).data,

  setStatus: async (id, active) =>
    (await axiosClient.put(`${BASE}/users/${id}/status`, { active })).data,
};
