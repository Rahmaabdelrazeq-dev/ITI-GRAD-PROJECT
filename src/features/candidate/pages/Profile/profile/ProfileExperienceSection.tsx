import type { EditField } from "../../../../../type/profile";

type Props = {
  experience: string;
  onEdit: (field: EditField) => void;
};

const ProfileExperienceSection = ({ experience, onEdit }: Props) => (
  <div className="rounded-3xl border border-gray-200 bg-white px-6 py-5">
    <div className="mb-3 flex items-center justify-between">
      <h2 className="text-sm font-semibold text-gray-900">Work experience</h2>
      <button
        type="button"
        onClick={() => onEdit("experience")}
        className="text-xs font-medium text-white px-3 py-1 rounded-full"
        style={{ backgroundColor: "#991b1b" }}
      >
        {experience ? "Edit" : "Add"}
      </button>
    </div>
    {experience ? (
      <p className="text-sm text-gray-700 whitespace-pre-line leading-relaxed">
        {experience}
      </p>
    ) : (
      <p className="text-sm text-gray-500 italic">
        Add your work history so employers can see your background.
      </p>
    )}
  </div>
);

export default ProfileExperienceSection;
