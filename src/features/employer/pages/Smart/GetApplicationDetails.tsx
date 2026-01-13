import { useState } from "react";
import type { GetApplicationDetailsProps } from "../../../../type/application";
import { useUpdateStatus } from "../../hooks/useApplications";
import { ApplicationHeader } from "./components/ApplicationHeader";
import { CandidateInfo } from "./components/CandidateInfo";
import { CoverLetter } from "./components/CoverLetter";
import { JobInfo } from "./components/JobInfo";
import { ResumeCard } from "./components/ResumeCard";
import { StatusActions } from "./components/StatusActions";

export const GetApplicationDetails = ({
  data,
  isLoading,
  onBack,
}: GetApplicationDetailsProps) => {
  const { updateItem } = useUpdateStatus();
  const [currentStatus, setCurrentStatus] = useState<string | undefined>(
    undefined
  );

  const displayedStatus = currentStatus ?? data?.status ?? "--";

  if (isLoading) return <div className="p-6">Loading...</div>;
  if (!data) return null;

 const fileName = data.resume_filename ?? "No resume uploaded";
const fileUrl = data.resume_url ?? "#";


  const handleStatusChange = (status: string) => {
    setCurrentStatus(status);

    if (data.id && data.candidate?.id && data.job_post?.id) {
      updateItem({
        id: data.id,
        status,
        candidate_id: data.candidate.id,
        job_post_id: data.job_post.id,
      });
    }
  };

  return (
    <div className="p-6 w-full mx-auto bg-white rounded-xl border shadow-lg shadow-gray-500 border-gray-300 space-y-6">
      <ApplicationHeader applicationId={data.id} onBack={onBack} />
      <CandidateInfo
        name={data.candidate?.name}
        email={data.candidate?.email}
      />
      <JobInfo
        title={data.job_post?.title}
        location={data.job_post?.work_place}
        description={data.job_post?.description}
        qualification={data.job_post?.qualification}
        salary={data.job_post?.salary}
        experience={data.job_post?.experience_level}
      />
      <CoverLetter text={data.cover_letter} />
      <ResumeCard fileName={fileName} fileUrl={fileUrl} />
      <StatusActions
        status={displayedStatus}
        appliedAt={data.applied_date}
        onStatusChange={handleStatusChange}
      />
    </div>
  );
};
