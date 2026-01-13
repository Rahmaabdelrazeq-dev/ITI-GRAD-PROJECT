import { useState } from "react";
import { Eye, Loader2 } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { AppModal } from "../../../common/components/AppModal";
import { getJobByIdService } from "../../../../lib/admin/jobs";
import { JobDetails } from "../../../employer/pages/Job/JobDetailsViewForm";
import type { SingleJob } from "../../../../type/job";

interface AdminViewJobModalProps {
  jobId: string | number;
}

export const AdminViewJobModal = ({ jobId }: AdminViewJobModalProps) => {
  const [open, setOpen] = useState(false);

  const { data: jobData, isLoading } = useQuery({
    queryKey: ["admin", "job", jobId],
    queryFn: () => getJobByIdService(jobId),
    enabled: open,
  });

  const job = jobData?.data as SingleJob;

  // Replicating the logic from ViewJobForm to pass to JobDetails
  const formatSalary = () => {
    if (!job) return "Not specified";
    if (!job.salary_min && !job.salary_max) return "Not specified";
    if (job.salary_min && job.salary_max)
      return `${job.salary_min} – ${job.salary_max} EGP / month`;
    if (job.salary_min) return `${job.salary_min} EGP / month (min)`;
    return `${job.salary_max} EGP / month (max)`;
  };

  return (
    <>
      <button onClick={() => setOpen(true)} title="View Details">
        <Eye className="w-4 h-4 text-blue-600 cursor-pointer" />
      </button>

      <AppModal
        open={open}
        onClose={() => setOpen(false)}
        title="Job Details"
        renderBody={() => (
          <div className="max-h-[75vh] overflow-y-auto pr-4 -mr-2 custom-scrollbar pb-8 min-w-[300px] md:min-w-[450px]">
            <style>{`
              .custom-scrollbar::-webkit-scrollbar {
                width: 6px;
              }
              .custom-scrollbar::-webkit-scrollbar-track {
                background: #f1f1f1;
                border-radius: 10px;
              }
              .custom-scrollbar::-webkit-scrollbar-thumb {
                background: #d1d5db;
                border-radius: 10px;
              }
              .custom-scrollbar::-webkit-scrollbar-thumb:hover {
                background: #9ca3af;
              }
            `}</style>
            {isLoading ? (
              <div className="flex justify-center py-10">
                <Loader2 className="w-8 h-8 animate-spin text-primary" />
              </div>
            ) : job ? (
              <JobDetails
                job={job}
                values={{
                  title: job.title,
                  experience: job.experience,
                  description: job.description,
                  salary_min: Number(job.salary_min),
                  salary_max: Number(job.salary_max),
                  work_type: job.work_type,
                  work_place: job.work_place,
                  country_id: job.location?.country_id,
                  city_id: job.location?.city_id,
                  category_id: job.category_id,
                  address: job.location?.address || "",
                  responsibilities: job.responsibilities || "",
                  qualification: job.qualification || "",
                  benefits: job.benefits || "",
                  deadline: job.deadline,
                  is_active: Boolean(job.is_active),
                } as any}
                getCityName={(_id) => (job.location as any)?.city?.name || "—"}
                getCountryName={(_id) => (job.location as any)?.country?.name || "—"}
                getCategoryName={(_id) => (job as any)?.category?.name || "—"}
                formatSalary={formatSalary}
              />
            ) : (
              <p className="text-center py-10 text-gray-500">Failed to load job details.</p>
            )}
          </div>
        )}
      />
    </>
  );
};
