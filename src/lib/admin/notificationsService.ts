import api from "../axios";
import type { GetNotificationsResponse } from "../../type/admin/Notification";

export const getNotificationsService =
  async (): Promise<GetNotificationsResponse> => {
    const res = await api.get("/dashboard/notifications");
    return res.data;
  };

export const getUnreadNotificationsService = async () => {
  const res = await api.get("/dashboard/notifications/unread");
  return res.data;
};

export const markNotificationAsReadService = async (id: string) => {
  const res = await api.post(`/dashboard/notifications/${id}/read`);
  return res.data;
};

export const markAllNotificationsAsReadService = async () => {
  const res = await api.post("/dashboard/notifications/read-all");
  return res.data;
};

export const deleteNotificationService = async (id: string) => {
  const res = await api.delete(`/dashboard/notifications/${id}`);
  return res.data;
};

export const clearNotificationsService = async () => {
  const res = await api.delete("/dashboard/notifications");
  return res.data;
};
