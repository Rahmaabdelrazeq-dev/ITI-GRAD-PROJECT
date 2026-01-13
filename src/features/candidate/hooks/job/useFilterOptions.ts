import { useQuery } from "@tanstack/react-query";
import api from "../../../../lib/axios";
import type { FilterOptions } from "../../../../type/component/filter";

export const useFilterOptions = () => {
  return useQuery({
    queryKey: ["job-filter-options"],
    queryFn: async (): Promise<FilterOptions> => {
      const res = await api.get("/jobs/filter-options");
      return res.data.data; //   { status: true, data: { ... } }
    },
    staleTime: 1000 * 60 * 30,
  });
};
