// src/components/profile/ProfileEducationSection.tsx
import type { EditField } from "../../../../../type/profile";

type Props = {
  education: string;
  onEdit: (field: EditField) => void;
};

const ProfileEducationSection = ({ education, onEdit }: Props) => (
  <div className="rounded-3xl border border-gray-200 bg-white px-6 py-5">
    <div className="mb-3 flex items-center justify-between">
      <h2 className="text-sm font-semibold text-gray-900">Education</h2>
      <button
        type="button"
        onClick={() => onEdit("education")}
        className="text-xs font-medium text-white px-3 py-1 rounded-full"
        style={{ backgroundColor: "#991b1b" }}
      >
        Edit
      </button>
    </div>
    {education ? (
      <p className="text-sm text-gray-700 whitespace-pre-line leading-relaxed">
        {education}
      </p>
    ) : (
      <p className="text-sm text-gray-500 italic">
        Add your education to complete your profile.
      </p>
    )}
  </div>
);

export default ProfileEducationSection;
