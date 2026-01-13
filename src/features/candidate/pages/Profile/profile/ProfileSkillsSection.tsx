// src/components/profile/ProfileSkillsSection.tsx

type Props = {
  skills: string[];
};

const ProfileSkillsSection = ({ skills }: Props) => (
  <div className="rounded-3xl border border-gray-200 bg-white px-6 py-5">
    <div className="mb-3 flex items-center justify-between">
      <h2 className="text-sm font-semibold text-gray-900">Skills</h2>
      
    </div>
    {skills.length ? (
      <div className="flex flex-wrap gap-2">
        {skills.map((skill, i) => (
          <span
            key={i}
            className="rounded-full border border-gray-200 bg-gray-50 px-3 py-1 text-xs text-gray-800"
          >
            {skill}
          </span>
        ))}
      </div>
    ) : (
      <p className="text-sm text-gray-500 italic">
        Add your key skills so recruiters can find you more easily.
      </p>
    )}
  </div>
);

export default ProfileSkillsSection;
