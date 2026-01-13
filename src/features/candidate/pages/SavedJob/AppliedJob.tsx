import { useQuery } from "@tanstack/react-query";
import { useAppliedJobs } from "../../hooks/job/useAppliedJobs";
import JobCard from "./JobCard";
import { mapAppliedJobToBaseJob } from "../../../../mapper/job.mapper";
import api from "../../../../lib/axios";

import type { City, Country } from "../../../../type/baseinfo";

export default function AppliedJobsPage() {
  const { data: response, isLoading, isError } = useAppliedJobs();

  const { data: cities } = useQuery<City[]>({
    queryKey: ["cities"],
    queryFn: async () =>
      (await api.get<{ data: City[] }>("locations/cities")).data.data,
  });

  const { data: countries } = useQuery<Country[]>({
    queryKey: ["countries"],
    queryFn: async () =>
      (await api.get<{ data: Country[] }>("locations/countries")).data.data,
  });

  const getCityName = (id?: number) =>
    cities?.find((c) => c.id === id)?.name ?? "—";

  const getCountryName = (id?: number) =>
    countries?.find((c) => c.id === id)?.name ?? "—";

  /* ========= Jobs ========= */
  const applications = response?.data ?? [];
  const appliedJobs = applications.map((app) => app.job_post);
  const baseJobs = appliedJobs.map(mapAppliedJobToBaseJob);

  if (isLoading) {
    return (
      <div className="text-center py-20">
        <p className="text-2xl text-gray-500">Loading applied jobs...</p>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="text-center py-20">
        <p className="text-2xl text-red-500">Failed to load applied jobs</p>
      </div>
    );
  }

  if (applications.length === 0) {
    return (
      <div className="text-center py-20">
        <p className="text-2xl text-gray-500">No applied jobs yet</p>
        <p className="text-gray-400 mt-4">
          When you apply to jobs, they'll appear here
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
        {baseJobs.map((job) => (
          <JobCard
            key={job.id}
            job={{
              ...job,
              city: getCityName(job.city_id),
              country: getCountryName(job.country_id),
            }}
          />
        ))}
      </div>
    </div>
  );
}
