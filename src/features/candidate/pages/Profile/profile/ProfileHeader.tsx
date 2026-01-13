import { useNavigate } from "react-router-dom";

type Props = {
  avatar?: string;
  name: string;
  onUploadResume: () => void;
};

const ProfileHeader = ({ avatar, name, onUploadResume }: Props) => {
  const navigate = useNavigate();
  const initials = name ? name.charAt(0).toUpperCase() : "U";

  return (
    <header className="border-b border-gray-200 bg-white sticky top-0 z-10">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3">
        <div className="flex items-center gap-2">
          {avatar ? (
            <img
              src={avatar}
              alt={name}
              className="h-8 w-8 rounded-full object-cover"
            />
          ) : (
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-991b1b text-sm font-bold text-white">
              {initials}
            </div>
          )}
          <span className="text-lg font-semibold tracking-tight">JobBoard</span>
        </div>

        <nav className="flex items-center gap-4 text-sm">
          <button
            onClick={() => navigate("/jobs")}
            className="text-gray-700 hover:text-991b1b transition-colors"
          >
            Jobs
          </button>
          <button
            onClick={() => navigate("/messages")}
            className="text-gray-700 hover:text-991b1b transition-colors"
          >
            Messages
          </button>
          <button className="text-991b1b font-medium">Profile</button>
          <button
            onClick={onUploadResume}
            className="rounded-full px-4 py-1.5 text-sm font-semibold text-white transition-colors"
            style={{ backgroundColor: "#991b1b" }}
          >
            Upload CV
          </button>
        </nav>
      </div>
    </header>
  );
};

export default ProfileHeader;
