import { AppModal } from "../../../common/components/AppModal";
import { useSearchCandidatesBySkills } from "../../hooks/useSearchCandidates";
import { Loader2, User, Phone, Mail, ExternalLink } from "lucide-react";
import type { SingleJob } from "../../../../type/job";

interface Props {
  job: SingleJob | null;
  open: boolean;
  onClose: () => void;
}

export default function CandidatesSearchModal({ job, open, onClose }: Props) {
  const skillIds = job?.skills?.map((s) => s.id) || [];
  const { data, isLoading, isError } = useSearchCandidatesBySkills(skillIds);

  const candidates = data?.data || [];

  return (
    <AppModal
      open={open}
      onClose={onClose}
      title={`Matched Candidates for: ${job?.title || "Job"}`}
      renderBody={() => (
        <div className="max-h-[70vh] overflow-y-auto pr-2 -mr-2">
          {isLoading ? (
            <div className="flex justify-center py-20">
              <Loader2 className="w-10 h-10 animate-spin text-red-800" />
            </div>
          ) : isError ? (
            <p className="text-center py-10 text-red-600">Failed to load candidates</p>
          ) : candidates.length === 0 ? (
            <p className="text-center py-10 text-gray-500">No matching candidates found for these skills.</p>
          ) : (
            <div className="space-y-4">
              {candidates.map((candidate: any) => (
                <div
                  key={candidate.id}
                  className="p-4 bg-white border border-gray-100 rounded-xl shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center overflow-hidden">
                        {candidate.user?.avatar ? (
                          <img
                            src={candidate.user.avatar}
                            alt={candidate.user.name}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <User className="text-gray-400 w-6 h-6" />
                        )}
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900">{candidate.user?.name}</h4>
                        <p className="text-sm text-gray-500">{candidate.job_title || "No Title"}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <span
                        className={`inline-block px-3 py-1 rounded-full text-xs font-bold text-white ${
                            candidate.relevance_label === "Great Match" 
                            ? "bg-green-700" 
                            : candidate.relevance_label === "Good Match"
                            ? "bg-blue-600"
                            : "bg-orange-500"
                        }`}
                      >
                        {candidate.relevance_label}
                      </span>
                      <p className="text-[10px] text-gray-400 mt-1 uppercase font-bold tracking-wider">
                        {candidate.relevance_percentage}% Match
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 grid grid-cols-2 gap-3 text-xs text-gray-600">
                    <div className="flex items-center gap-2">
                      <Phone className="w-3 h-3 text-gray-400" />
                      <span>{candidate.phone || "N/A"}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Mail className="w-3 h-3 text-gray-400 text-truncate max-w-[150px]" />
                      <span className="truncate">{candidate.user?.email || "N/A"}</span>
                    </div>
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t pt-4">
                    <div className="flex flex-wrap gap-1.5 flex-1">
                      {candidate.skills?.map((skill: any) => (
                        <span
                          key={skill.id}
                          className={`px-2 py-0.5 rounded text-[10px] font-medium ${
                            skill.is_matching
                              ? "bg-green-100 text-green-700"
                              : "bg-gray-100 text-gray-500"
                          }`}
                        >
                          {skill.name}
                        </span>
                      ))}
                    </div>

                    {candidate.resume && (
                      <a
                        href={`https://dashboard.alsabaa.org/storage/${candidate.resume}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5 px-3 py-1.5 bg-red-50 text-red-700 rounded-lg text-xs font-semibold hover:bg-red-100 transition-colors"
                      >
                        <ExternalLink size={14} />
                        View CV
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    />
  );
}
