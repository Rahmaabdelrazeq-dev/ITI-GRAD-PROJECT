import type { EditField } from "../../../../../type/profile";

type Props = {
  name: string;
  email: string;
  avatar?: string;
  jobTitle: string;
  location: string;
  phone: string;
  resumeUrl?: string;
  onEdit: (field: EditField) => void;
  onUploadResume: () => void;
};

const ProfileCard = ({
  name,
  email,
  avatar,
  jobTitle,
  location,
  phone,
  onEdit,
  onUploadResume,
}: Props) => {
  const initials = name ? name.charAt(0).toUpperCase() : "U";
  const hasPhone = phone && phone !== "Add your phone number";
  const hasLocation = location && location !== "";
  console.log("avatar", avatar);

  return (
    <div className="rounded-3xl border border-gray-200 bg-white px-4 sm:px-6 py-4 sm:py-5 shadow-[0_6px_16px_rgba(15,23,42,0.06)]">
      <div className="flex flex-col sm:flex-row items-start justify-between gap-4">
        <div className="flex items-start gap-4 flex-1">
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
              onClick={() => onEdit("job_title")}
              className="mt-1 text-sm text-gray-700 text-left transition-colors block"
              style={{ color: "#374151" }}
            >
              {jobTitle}
            </button>

            <button
              type="button"
              onClick={() => onEdit("location")}
              className="mt-1 text-sm text-gray-500 flex items-center gap-1 transition-colors"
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
              {hasLocation ? location : "Add your location"}
            </button>

            <div className="mt-2 flex flex-wrap gap-3 text-xs text-gray-600">
              <span className="flex items-center gap-1">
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

              <span className="h-3 w-px bg-gray-300" />

              <button
                type="button"
                onClick={() => onEdit("phone")}
                className="flex items-center gap-1 transition-colors"
              >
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
                    d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                  />
                </svg>
                {hasPhone ? phone : "Add your phone number"}
              </button>
            </div>
          </div>
        </div>

        <div className="flex flex-row sm:flex-col items-end gap-2 flex-shrink-0">
          <button
            type="button"
            onClick={onUploadResume}
            className="rounded-full border border-gray-200 px-4 py-1.5 text-xs font-medium text-gray-800 hover:bg-gray-50 transition-colors"
          >
            Upload resume
          </button>
          <button
            type="button"
            onClick={() => onEdit("job_title")}
            className="rounded-full px-4 py-1.5 text-xs font-semibold text-white transition-colors"
            style={{ backgroundColor: "#991b1b" }}
          >
            Edit profile
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProfileCard;
