import { axiosClient } from "./axiosClient";

const BASE = "http://localhost:8085/sales";

export const salesApi = {
  // CREATE
  createInvoice: async (payload) =>
    (await axiosClient.post(`${BASE}/invoices`, payload)).data,

  // ITEMS
  addItem: async (invoiceId, payload) =>
    (await axiosClient.post(`${BASE}/invoices/${invoiceId}/items`, payload))
      .data,

  // CHECKOUT / PAY
  checkout: async (invoiceId) =>
    (await axiosClient.post(`${BASE}/invoices/${invoiceId}/checkout`, {})).data,

  pay: async (invoiceId, payload) =>
    (await axiosClient.post(`${BASE}/invoices/${invoiceId}/pay`, payload)).data,

  // READ
  listInvoices: async (params = {}) =>
    (await axiosClient.get(`${BASE}/invoices`, { params })).data,

  getInvoice: async (invoiceId) =>
    (await axiosClient.get(`${BASE}/invoices/${invoiceId}`)).data,

  getItems: async (invoiceId) =>
    (await axiosClient.get(`${BASE}/invoices/${invoiceId}/items`)).data,

  getPayments: async (invoiceId) =>
    (await axiosClient.get(`${BASE}/invoices/${invoiceId}/payments`)).data,

  // CANCEL
  cancelInvoice: async (invoiceId, reason) =>
    (
      await axiosClient.post(
        `${BASE}/invoices/${invoiceId}/cancel`,
        reason ? { reason } : {}
      )
    ).data,

  // ATTACH PRESCRIPTION
  attachPrescription: async (invoiceId, prescriptionId) =>
    (
      await axiosClient.post(
        `${BASE}/invoices/${invoiceId}/attach-prescription`,
        { prescriptionId }
      )
    ).data,
    
};
