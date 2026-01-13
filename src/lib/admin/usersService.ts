import api from "../axios";
import type {
  CreateUserPayload,
  UpdateUserPayload,
} from "../../type/admin/User";

export const getUsersService = async () => {
  const res = await api.get("/dashboard/users");
  console.log(res)
  return res.data;
};


export const createUserService = async (
  payload: CreateUserPayload
) => {
  const res = await api.post("/dashboard/users", payload);
  return res.data;
};


export const updateUserService = async (
  userId: string | number,
  payload: UpdateUserPayload
) => {
  const res = await api.put(`/dashboard/users/${userId}`, payload);
  return res.data;
};


export const deleteUserService = async (
  userId: string | number
) => {
  const res = await api.delete(`/dashboard/users/${userId}`);
  return res.data;
};

export const getTrashedUsersService = async () => {
  const res = await api.get("/dashboard/users/trashed");
  return res.data;
};

export const restoreUserService = async (
  userId: string | number
) => {
  const res = await api.post(`/dashboard/users/${userId}/restore`);
  return res.data;
};


export const forceDeleteUserService = async (
  userId: string | number
) => {
  const res = await api.delete(
    `/dashboard/users/${userId}/force-delete`
  );
  return res.data;
};


export const approveUserService = async (
  userId: string | number
) => {
  const res = await api.post(`/dashboard/users/${userId}/approve`);
  console.log(res)
  return res.data;
};

export const rejectUserService = async (
  userId: string | number,
  reason: string
) => {
    console.log("API call rejectUserService:", userId, reason);

  const res = await api.post(`/dashboard/users/${userId}/reject`, {
    reason,
  });
  return res.data;
};

export const banUserService = async (
  userId: string | number,
  reason: string
) => {
      console.log("API call banUserService:", userId, reason);

  const res = await api.post(`/dashboard/users/${userId}/ban`, { reason });
  return res.data;
};

export const unbanUserService = async (
  userId: string | number
) => {

  const res = await api.post(`/dashboard/users/${userId}/unban`);
  return res.data;
};


export const getRejectedUsersService = async () => {
  const res = await api.get("/dashboard/users/rejected");
  return res.data;
};

export const getUserRejectionHistoryService = async (
  email: string
) => {
  const res = await api.get(
    `/dashboard/users/rejection-history/${email}`
  );
  
  console.log("search",res)
  return res.data;
};


export const getEmployersService = async (
  perPage = 10,
  search = "employer"
) => {
  const res = await api.get(
    `/dashboard/users?per_page=${perPage}&search=${search}`
  );
  return res.data;
};