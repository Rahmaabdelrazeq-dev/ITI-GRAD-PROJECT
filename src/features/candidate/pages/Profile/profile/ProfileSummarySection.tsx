import type { EditField } from "../../../../../type/profile";

type Props = {
  bio: string;
  onEdit: (field: EditField) => void;
};

const ProfileSummarySection = ({ bio, onEdit }: Props) => (
  <div className="rounded-3xl border border-gray-200 bg-white px-6 py-5">
    <div className="mb-3 flex items-center justify-between">
      <h2 className="text-sm font-semibold text-gray-900">Summary</h2>
      <button
        type="button"
        onClick={() => onEdit("bio")}
        className="text-xs font-medium text-white px-3 py-1 rounded-full"
        style={{ backgroundColor: "#991b1b" }}
      >
        Edit
      </button>
    </div>
    <p className="text-sm leading-relaxed text-gray-700">{bio}</p>
  </div>
);

export default ProfileSummarySection;
