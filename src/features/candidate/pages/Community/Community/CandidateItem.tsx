import { FileUser, MessageSquareText, UserRoundPlus } from "lucide-react";
import type { CandidateInfoProps } from "../../../../../type/community";

const CandidateItem = ({
  name,
  jobTitle,
  location,
  allCommunity,
  viewDetails,
}: CandidateInfoProps) => {
  const initials = name ? name.charAt(0).toUpperCase() : "U";

  return (
    <div className="flex items-center gap-4 flex-1 my-4 ms-5">
      <div
        className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full text-2xl font-semibold text-white"
        style={{ backgroundColor: "#991b1b" }}
      >
        {initials}
      </div>
      <div className="flex-1 min-w-0">
        <h1 className="text-xl font-semibold leading-snug text-gray-900">
          {name}
        </h1>
        <button
          type="button"
          className="text-sm text-gray-700 text-left transition-colors block"
          style={{ color: "#374151" }}
        >
          {jobTitle}
        </button>
        <div className="flex flex-wrap gap-3 text-xs text-gray-600">
          {/* <span className="flex items-center gap-1">
            <svg
              className="h-3.5 w-3.5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
              />
            </svg>
            {email}
          </span>

          <span className="h-5 w-px bg-gray-300" /> */}
          <div
            className="text-sm text-gray-500 flex items-center gap-1 transition-colors"
            style={{ color: "#6B7280" }}
          >
            <svg
              className="h-4 w-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
              />
            </svg>
            {location}
          </div>
        </div>
      </div>
      <div className="flex items-end justify-center gap-1">
        {allCommunity ? (
          <button>
            <UserRoundPlus className="cursor-pointer" />
          </button>
        ) : (
          <button>
            <MessageSquareText className="cursor-pointer" />
          </button>
        )}
        <button onClick={() => viewDetails()}>
          <FileUser color="gray" className="cursor-pointer" />
        </button>
      </div>
    </div>
  );
};

export default CandidateItem;
