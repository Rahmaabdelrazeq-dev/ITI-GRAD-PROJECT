import type { BaseJob } from "../type/common";
import type { RawJobFromApi } from "../type/job-api-response";

export const mapRawToJob = (raw: RawJobFromApi): BaseJob => ({
  id: raw.id,
  title: raw.title ?? "Untitled Job",
  company: raw.employer?.name ?? "Company not specified",
  city: raw.locationable?.city?.name ?? "Location not specified",
  country: raw.locationable?.country?.name ?? "Location not specified",
  work_type: (raw.work_type ?? "full-time") as BaseJob["work_type"],
  work_place: (raw.work_place ?? "onsite") as BaseJob["work_place"],
  experience: raw.experience ?? "Not specified",
  salary_min: raw.salary_min ?? undefined,
  salary_max: raw.salary_max ?? undefined,
  deadline: raw.deadline
    ? new Date(raw.deadline.replace(" ", "T")).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      })
    : "No deadline",
  views: raw.views,
  description: raw.description ?? "No description available",
  responsibilities: raw.responsibilities ?? "",
  qualification: raw.qualification ?? "",
  benefits: raw.benefits ?? "",
  skills: raw.skills,
});
