import { useSavedJobs } from "../../hooks/job/useSavedJobs";
import JobCard from "./JobCard";
import { unsaveJob } from "../../../../lib/jobs";
import { toast } from "react-toastify";
import type { JobCardProps } from "../../../../type/common";

export default function SavedJobsPage() {
  const { data: savedJobs = [], isLoading, refetch } = useSavedJobs();

  const handleUnsave = async (
    savedJobId: number,
    e?: React.MouseEvent<HTMLButtonElement>
  ) => {
    e?.stopPropagation();
    try {
      await unsaveJob(savedJobId);
      toast.success("Removed from saved jobs");
      refetch();
    } catch (error) {
      toast.error("Failed to remove job" + error);
      refetch();
    }
  };

  if (isLoading) {
    return (
      <p className="text-center text-gray-500 text-2xl py-20">
        Loading saved jobs...
      </p>
    );
  }

  if (savedJobs.length === 0) {
    return (
      <div className="text-center py-20">
        <p className="text-2xl text-gray-500">No saved jobs yet</p>
        <p className="text-gray-400 mt-4">Jobs you save will appear here</p>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
        {savedJobs.map((saved: JobCardProps) => {
          const job = saved.job;

          return (
            <JobCard
              key={job.id}
              job={job}
              onSaveClick={(e) => {
                if (saved.id != undefined) {
                  handleUnsave(saved.id, e);
                }
              }}
              initialSaved={true}
            />
          );
        })}
      </div>
    </div>
  );
}
