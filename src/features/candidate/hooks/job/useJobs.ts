// src/hooks/useJobs.ts
import { useInfiniteQuery } from "@tanstack/react-query";
import type { ActiveFilters } from "../../../../type/component/filter";
import api from "../../../../lib/axios";
import { mapRawToJob } from "../../../../constants/job.mapper";
import type { MappedPage } from "../../../../type/job";

export const useJobs = (
  filters: ActiveFilters,
  isAiVibes?: boolean,
  skillIds?: number[]
) => {
  return useInfiniteQuery<MappedPage>({
    queryKey: ["jobs", filters, isAiVibes, skillIds],

    queryFn: async ({ pageParam = 1 }) => {
      if (isAiVibes && skillIds && skillIds.length > 0) {
        const res = await api.post("dashboard/jobs/search-by-skills", {
          skill_ids: skillIds,
        });

        const jobsArray = Array.isArray(res.data.data) ? res.data.data : [];

        return {
          data: jobsArray.map(mapRawToJob),
          current_page: 1,
          last_page: 1,
          per_page: jobsArray.length,
          total: jobsArray.length,
        };
      }

      const cleanParams = Object.fromEntries(
        Object.entries({
          page: pageParam,
          search: filters.search,
          city: filters.city,
          experience: filters.experience,
          work_type: filters.type,
          work_place: filters.work_place,
          not_seen: filters.not_seen,
        }).filter(
          ([_, value]) => value !== undefined && value !== null && value !== ""
        )
      );

      const res = await api.get("/jobs", { params: cleanParams });

      return {
        data: res.data.data.data.map(mapRawToJob),
        current_page: res.data.data.current_page,
        last_page: res.data.data.last_page,
        per_page: res.data.data.per_page,
        total: res.data.data.total,
      };
    },

    getNextPageParam: (lastPage) =>
      lastPage.current_page < lastPage.last_page
        ? lastPage.current_page + 1
        : undefined,

    initialPageParam: 1,
  });
};
