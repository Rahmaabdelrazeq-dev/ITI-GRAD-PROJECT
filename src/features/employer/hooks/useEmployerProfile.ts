import { useQuery } from "@tanstack/react-query";
import { getEmployerProfile } from "../../../lib/employer/profile";
import type { EmployerProfileData } from "../../../type/employerprofile"; 

export const useEmployerProfile = () => {
  return useQuery<EmployerProfileData>({
    queryKey: ["employerProfile"],
    queryFn: getEmployerProfile,
  });
};