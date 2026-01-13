import { useQuery } from "@tanstack/react-query";
import api from "../../../lib/axios";
import { toast } from "react-toastify";
import type { RolesResponse } from "../../../type/admin/roles";

const fetchRoles = async (): Promise<RolesResponse> => {
  try {
    const response = await api.get("dashboard/roles");
    return {
      roles: response.data.data,
      total: response.data.meta?.total,
    };
  } catch (error) {
    toast.error("Failed to load roles. Please try again.");
    throw error;
  }
};

export const useRoles = () => {
  return useQuery({
    queryKey: ["roles"],
    queryFn: fetchRoles,
    staleTime: 1000 * 60 * 5,
    gcTime: 1000 * 60 * 30,
  });
};
