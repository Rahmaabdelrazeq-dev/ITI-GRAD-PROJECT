import api from "../axios";
import type { AdminProfileData, AdminProfileApiResponse } from "../../type/employerprofile";
import type { GetUserResponse } from "../../type/admin/user-profile-info";

export const getAdminProfile = async (): Promise<AdminProfileData> => {
  const res = await api.get<AdminProfileApiResponse>("/dashboard/profile");
  return res.data.data; 
};

export const getUserInfo = async (id: number) => {
  const res = await api.get<GetUserResponse>(`/dashboard/users/${id}`);
  return res.data;
};
