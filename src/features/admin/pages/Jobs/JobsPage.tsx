import { useState } from "react";

import { JobsHeader } from "../../components/Jobs/JobsHeader";
import { JobsTable } from "../../components/Jobs/JobsTable/JobsTable";
import { TrashedJobsTable } from "../../components/Jobs/TrashedJobsTable/TrashedJobsTable";

import { useJobs } from "../../hooks/Jobs/useJobs";
import { useTrashedJobs } from "../../hooks/Jobs/useTrashedJobs";
import Title from "../../../common/components/Title";

export const JobsPage = () => {
  const [showTrashed, setShowTrashed] = useState(false);
  const [searchValue, setSearchValue] = useState("");
  const [statusFilter, setStatusFilter] = useState<string | null>(null);

  const { jobs, isLoading, approveJob, rejectJob, deleteJob } = useJobs();

  const { jobs: trashedJobs, isLoading: trashedLoading, restoreJob, forceDeleteJob } = useTrashedJobs();

  const filteredJobs = jobs.filter((job) => {
    const matchesSearch = job.title.toLowerCase().includes(searchValue.toLowerCase());
    const matchesStatus = statusFilter ? job.status === statusFilter : true;
    return matchesSearch && matchesStatus;
  });

  return (
    <div>
      {/* Header */}
      <Title title="Jobs"/>
      <JobsHeader
        showTrashed={showTrashed}
        onToggleTrashed={() => setShowTrashed((prev) => !prev)}
        onSearchChange={setSearchValue}
        onFilterChange={setStatusFilter}
      />

      {/* Tables */}
      {!showTrashed ? (
        <JobsTable
          data={filteredJobs}
           showTrashed={false} 
          loading={isLoading}
          onApprove={(id: string | number) => approveJob(String(id))}
          onReject={(id: string | number, reason: string) =>
            rejectJob({ jobId: String(id), payload: { reason } })
          }
          onDelete={(id: string | number) => deleteJob(String(id))}
        />
      ) : (
        <TrashedJobsTable
          data={trashedJobs}
           showTrashed={true} 
          loading={trashedLoading}
          onRestore={(id: string | number) => restoreJob(String(id))}
          onForceDelete={(id: string | number) => forceDeleteJob(String(id))}
        />
      )}
    </div>
  );
};
