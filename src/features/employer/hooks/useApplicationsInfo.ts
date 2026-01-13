import { useQuery } from "@tanstack/react-query";
import { getApplicationDetails } from "../../../lib/employer/applications";

const useApplicationInfo = (id: number | null) => {
  return useQuery({
    queryKey: ["candidate-info", id],
    queryFn: () => getApplicationDetails(id as number),
    enabled: Boolean(id),
  });
};
export default useApplicationInfo;
