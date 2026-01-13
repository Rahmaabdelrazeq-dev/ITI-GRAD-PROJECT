import type { BaseJob } from "../type/common";
import type { AppliedJobPost } from "../type/appliedJobs";

const mapEmploymentType = (
  type: string | null
): BaseJob["work_type"] => {
  switch (type) {
    case "full_time":
    case "full-time":
      return "full-time";

    case "part_time":
    case "part-time":
      return "part-time";

    case "freelance":
      return "freelance";

    case "internship":
      return "internship";

    case "contract":
      return "contract";

    default:
      return "full-time"; 
  }
};

const mapWorkPlace = (
  location: AppliedJobPost["location"]
): BaseJob["work_place"] => {
  if (location.address?.toLowerCase().includes("remote")) {
    return "remote";
  }
  return "onsite";
};

export const mapAppliedJobToBaseJob = (
  job: AppliedJobPost
): BaseJob => ({
  id: job.id,
  title: job.title,
  company: job.employer.name,

  city_id: job.location.city_id,
  country_id: job.location.country_id,

  work_type: mapEmploymentType(job.employment_type),
  work_place: mapWorkPlace(job.location),
  experience: job.experience_level,
  deadline: job.deadline,
  views: 0,
  description: job.description,
});
