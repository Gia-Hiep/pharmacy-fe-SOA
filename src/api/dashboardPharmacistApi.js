import { axiosClient } from "./axiosClient";
import { prescriptionApi } from "./prescriptionApi";

const INVENTORY = "http://localhost:8084/inventory";

export const dashboardPharmacistApi = {
    // Prescriptions
    listPrescriptions: prescriptionApi.list,

    // Inventory alerts (pharmacist quan tâm)
    lowStock: async () => (await axiosClient.get(`${INVENTORY}/alerts/low-stock`)).data,
    expiring: async (before) =>
        (await axiosClient.get(`${INVENTORY}/alerts/expiry`, { params: { before } })).data,
};
