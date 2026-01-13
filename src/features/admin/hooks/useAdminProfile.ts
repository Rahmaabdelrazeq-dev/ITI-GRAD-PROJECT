import { useQuery } from "@tanstack/react-query";
import { getAdminProfile } from "../../../lib/admin/profile";
import type { AdminProfileData } from "../../../type/employerprofile"; 

export const useAdminProfile = () => {
  return useQuery<AdminProfileData>({
    queryKey: ["adminProfile"],
    queryFn: getAdminProfile,
  });
};