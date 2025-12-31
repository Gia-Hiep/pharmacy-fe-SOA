import { axiosClient } from "./axiosClient";

const BASE = "http://localhost:8081/auth";

export const authApi = {
  login: async (username, password) => {
    const res = await axiosClient.post(`${BASE}/login`, { username, password });
    return res.data; // { token, userId, roles }
  },
};
