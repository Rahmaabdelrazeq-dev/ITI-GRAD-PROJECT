import api from "../axios";
import type { EmployerProfileData, EmployerProfileApiResponse } from "../../type/employerprofile";

export const getEmployerProfile = async (): Promise<EmployerProfileData> => {
  const res = await api.get<EmployerProfileApiResponse>("/dashboard/employer/profile");
  return res.data.data; 
};

export const updateEmployerProfile = async (data: Partial<{
  company_name: string;
  industry: string;
  about: string;
  website: string;
  email: string;
  country_id: number;
  city_id: number;
  address: string;
}>) => {
  const res = await api.put("/dashboard/employer/profile", data);
  return res.data;
};