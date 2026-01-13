import type { JobCardProps } from "../../../../type/common";
import { Bookmark } from "lucide-react";
import { useSaveJob } from "../../hooks/job/useSaveJob";
import { useSavedJobs } from "../../hooks/job/useSavedJobs";
import { toast } from "react-toastify";
import { Button } from "../../../common/components/Button";
import { WhatsappShareButton, WhatsappIcon, TelegramShareButton, TelegramIcon } from "react-share";
import { useCandidateInfo } from "../../hooks/useCandidate/useCandidateInfo";
import { AlertCircle } from "lucide-react";

export default function JobCard({
  job,
  isSelected,
  onClick,
  onSaveClick,
}: JobCardProps & {
  initialSaved?: boolean;
  onSaveClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
}) {
  const { data: savedJobs = [] } = useSavedJobs();
  const { mutate: toggleSave, isPending } = useSaveJob();
  const { data: candidateInfo } = useCandidateInfo();
  const isSaved = savedJobs.some(
    (s: Partial<JobCardProps>) =>
      s.job?.id === job.id || s.job_post_id === job.id
  );

  // Match Calculation
  const candidateSkillNames = new Set(
    (candidateInfo?.skills_details || []).map(s => s.name?.toLowerCase().trim()).filter(Boolean)
  );
  const jobSkills = job.skills || [];
  const matchCount = jobSkills.filter(s => candidateSkillNames.has(s.name.toLowerCase().trim())).length;
  const matchPercentage = jobSkills.length > 0 ? Math.round((matchCount / jobSkills.length) * 100) : 0;
  const isLowMatch = jobSkills.length > 0 && matchPercentage < 70;

  const handleSave = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    if (onSaveClick) {
      onSaveClick(e);
      return;
    }
    const savedJob = savedJobs.find(
      (s: Partial<JobCardProps>) =>
        s.job?.id === job.id || s.job_post_id === job.id
    );
    const savedJobId = savedJob?.id;

    toggleSave(
      {
        jobId: job.id,
        isSaved,
        savedJobId,
      },
      {
        onSuccess: () => {
          toast.success(
            isSaved ? "Removed from saved jobs" : "Job saved successfully!"
          );
        },
        onError: () => {
          toast.error("Failed to update saved status");
        },
      }
    );
  };

  const shareUrl = `${window.location.origin}/app/${job.id}`;
  // const shareTitle = `Job Opening: ${job.title} at ${job.company}`;

  return (
    <div
      onClick={onClick}
      className={`relative p-6 m-4 border rounded-2xl bg-white shadow-sm hover:shadow-lg transition-all duration-300 cursor-pointer group
        ${
          isSelected
            ? "ring-2 ring-red-200 border-4 border-red-800"
            : "border-gray-200"
        }
      `}
    >
      {/* Bookmark Button */}
      <div className="absolute top-4 right-4">
        <Button
          onClick={handleSave}
          disabled={isPending}
          className="p-2 rounded-full transition-all duration-300 hover:bg-red-50 shadow-none"
          aria-label={isSaved ? "Remove from saved" : "Save job"}
        >
          <Bookmark
            className={`w-6 h-6 transition-all duration-300 ${
              isSaved
                ? "fill-red-800 text-red-800"
                : "text-gray-400 group-hover:text-red-800 group-hover:fill-red-600/20"
            }`}
          />
        </Button>
        <div className="flex flex-col items-center">
          <WhatsappShareButton
            url={shareUrl}
            title="Check out this Job!"
            className="my-2"
          >
            <WhatsappIcon size={22} round />
          </WhatsappShareButton>
          <TelegramShareButton
            url={shareUrl}
            title="Check out this Job!"
            className="Demo__some-network__share-button"
          >
            <TelegramIcon size={22} round />
          </TelegramShareButton>
        </div>
      </div>

      <div className="pr-16">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-xl font-bold text-gray-900 leading-tight">{job.title}</h3>
        </div>
        <p className="text-lg font-medium text-gray-800 mt-1">
          {job.company || job.company}
        </p>
        <p className="text-gray-600 text-sm mt-1">
          {job.city}, {job.country}
        </p>

        <div className="flex flex-wrap gap-2 mt-4">
          <span className="px-3 py-1 bg-red-50 text-red-800 text-xs font-medium rounded-full">
            {job.work_place || "Onsite"}
          </span>
          <span className="px-3 py-1 bg-red-50 text-red-800 text-xs font-medium rounded-full">
            {job.work_type || "Full-time"}
          </span>
          <span className="px-3 py-1 bg-red-50 text-red-800 text-xs font-medium rounded-full">
            {job.experience || "Mid"}
          </span>
        </div>

        {job.salary_min && job.salary_max && (
          <p className="mt-4 text-lg font-bold text-gray-900">
            {Math.floor(Number(job.salary_min) / 1000)} k -{" "}
            {Math.floor(Number(job.salary_max) / 1000)} k EGP
          </p>
        )}

      
        <div className="flex justify-between items-center mt-6 text-sm text-gray-500">
          <div className="flex flex-col gap-2">
            {isLowMatch && (
              <div className="flex items-center gap-1.5 text-amber-700 font-medium">
                <AlertCircle className="w-4 h-4" />
                <span>Chance to be seen for this job is low</span>
              </div>
            )}
            <span>{job.views || 0} views</span>
          </div>
          <span>Deadline: {new Date(job.deadline).toLocaleDateString()}</span>
        </div>
      </div>
    </div>
  );
}
