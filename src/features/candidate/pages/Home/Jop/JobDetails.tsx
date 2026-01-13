import type { BaseJob } from "../../../../../type/common";
import { useNavigate } from "react-router-dom";
import { useApplicationStore } from "../../../hooks/applyTojob/useApplicationStore";
import { Button } from "../../../../common/components/Button";
import { useCandidateInfo } from "../../../hooks/useCandidate/useCandidateInfo";
import { AlertCircle } from "lucide-react";

export default function JobDetails({ job }: { job: BaseJob | null }) {
  const navigate = useNavigate();
  const { setCurrentJob } = useApplicationStore();
  const { data: candidateInfo } = useCandidateInfo();

  if (!job) {
    return (
      <div className="bg-white rounded-lg shadow-lg p-8">
        No job data available
      </div>
    );
  }

  // Match Calculation
  const candidateSkillNames = new Set(
    (candidateInfo?.skills_details || []).map(s => s.name?.toLowerCase().trim()).filter(Boolean)
  );
  const jobSkills = job.skills || [];
  const matchCount = jobSkills.filter(s => candidateSkillNames.has(s.name.toLowerCase().trim())).length;
  const matchPercentage = jobSkills.length > 0 ? Math.round((matchCount / jobSkills.length) * 100) : 0;
  const isLowMatch = jobSkills.length > 0 && matchPercentage < 70;

  const handleApplyClick = () => {
    if (!job.id) {
      console.error("Job ID is missing");
      return;
    }
    navigate(`/app/applysteps?job=${job.id}`);
    setCurrentJob(job);
  };
  return (
    <div className="bg-white rounded-lg shadow-lg p-8">
      <div className="flex justify-between items-start">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <h1 className="text-2xl font-bold text-gray-900">{job.title}</h1>
          </div>
          <p className="text-lg text-red-800 mt-2">{job.company}</p>
          <p className=" text-gray-600">
            {job.city}, {job.country} • {job.work_place}
          </p>
          
          {isLowMatch && (
            <div className="mt-4 p-3 bg-amber-50 border border-amber-200 rounded-xl flex items-center gap-3 text-amber-800 shadow-sm animate-in fade-in slide-in-from-top-2">
              <AlertCircle className="w-5 h-5 flex-shrink-0" />
              <p className="text-sm font-medium">
                Your chance to be seen for this job is low based on your current skills. 
                Consider updating your profile if you have relevant experience.
              </p>
            </div>
          )}
        </div>
        <Button
          text="Apply Now"
          onClick={handleApplyClick}
          disabled={!job.id}
          className="h-10 px-10 text-white font-bold rounded-2xl bg-linear-to-r hover:bg-red-900 active:bg-red-950 whitespace-nowrap shadow-xl hover:shadow-2xl ml-2"
        />
      </div>

      <div className="mt-8 grid grid-cols-3 gap-6 text-center">
        <div>
          <p className="text-gray-500">Salary</p>
          <p className="text-lg font-semibold">
            {Math.floor(Number(job.salary_min) / 1000)} -{" "}
            {Math.floor(Number(job.salary_max) / 1000)} K EGP
          </p>
        </div>
        <div>
          <p className="text-gray-500">Type</p>
          <p className="text-xl font-semibold capitalize">
            {job.work_type.replace("-", " ")}
          </p>
        </div>
        <div>
          <p className="text-gray-500">Experience</p>
          <p className="text-xl font-semibold">{job.experience}</p>
        </div>
      </div>

      <div className="mt-10 space-y-8">
        <section>
          <h2 className="text-2xl font-bold mb-4">Description</h2>
          <p className="text-gray-700 leading-relaxed">
            {job.description || "No description..."}
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4">Responsibilities</h2>
          <ul className="list-disc list-inside space-y-2 text-gray-700">
            {job.responsibilities?.split("\n").map((item, i) => (
              <li key={i}>{item || "• Responsibility"}</li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
