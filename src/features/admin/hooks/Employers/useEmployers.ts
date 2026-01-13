import { useQuery } from "@tanstack/react-query";
import { getEmployersService } from "../../../../lib/admin/usersService";

export const useEmployers = () => {
  const employersQuery = useQuery({
    queryKey: ["users", "employers"],
    queryFn: () => getEmployersService(),
    retry: false,
  });

  return {
    employers: employersQuery.data,
    employersLoading: employersQuery.isLoading,
  };
};
