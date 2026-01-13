import { useQuery } from "@tanstack/react-query";
import type { AnalyticsData } from "../../../type/analytics";
import { fetchAnalytics } from "../../../lib/employer/analytics";

export const useAnalytics = () => {
  return useQuery<AnalyticsData, Error>({
    queryKey: ["analytics"],
    queryFn: fetchAnalytics,
    retry: 1,
  });
};

export default useAnalytics;
