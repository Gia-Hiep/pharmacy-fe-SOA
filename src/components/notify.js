import { toast } from "react-toastify";

export const notifySuccess = (msg) => toast.success(msg || "Thành công");
export const notifyError = (msg) => toast.error(msg || "Lỗi khi tải dữ liệu");
export const notifyInfo = (msg) => toast.info(msg);
export const notifyWarn = (msg) => toast.warn(msg);
export const notifyDefault = (msg) => toast(msg);