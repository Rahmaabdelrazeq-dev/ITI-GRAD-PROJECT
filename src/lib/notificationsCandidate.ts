import api from "./axios";
import type {GetNotificationsResponse}from"../type/notifyCandidate"



export const getCandidateNotificationsService = async (): Promise<GetNotificationsResponse> => {
  const res = await api.get("notifications");
  console.log(res)
  return res.data;
};

export const markCandidateNotificationAsReadService = async (id: string) => {
  const res = await api.post(`notifications/${id}/read`);
  return res.data;
};

export const getCandidateUnreadNotificationsService = async () => {
  const res = await api.get("/notifications/unread");
  return res.data;
};
export const markCandidateAllNotificationsAsReadService = async () => {
  const res = await api.post("/notifications/read-all");
  return res.data;
};

export const deleteCandidateNotificationService = async (id: string) => {
  const res = await api.delete(`/notifications/${id}`);
  return res.data;
};

export const clearCandidateNotificationsService = async () => {
  const res = await api.delete("/notifications");
  return res.data;
};
