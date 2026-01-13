import { type FC, useEffect, useState } from "react";
import { Button } from "../../../common/components/Button";
import { ButtonType } from "../../../../enums/button";
import api from "../../../../lib/axios";
import type { BackendSkill } from "../../../../type/skills.d";

interface SkillsReviewStepProps {
  selectedSkillIds: number[];
  onSubmit: (skillIds: number[]) => void;
  onBack: () => void;
}

export const SkillsReviewStep: FC<SkillsReviewStepProps> = ({
  selectedSkillIds,
  onSubmit,
  onBack,
}) => {
  const [allSkills, setAllSkills] = useState<BackendSkill[]>([]);
  const [selectedIds] = useState<number[]>(selectedSkillIds);

  useEffect(() => {
    async function fetchSkills() {
      try {
        const { data } = await api.get("/jobs/filter-options");
        setAllSkills(data.data.skills);
      } catch (error) {
        console.error("Failed to fetch skills:", error);
      }
    }
    fetchSkills();
  }, []);

  const selectedSkills = allSkills.filter((s) => selectedIds.includes(s.id));

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Review Skills</h2>
        <p className="text-gray-600">These skills were extracted from your resume</p>
      </div>

      <div className="space-y-4">
        <div className="flex flex-wrap gap-2 min-h-[50px] p-3 border rounded-lg bg-gray-50">
          {selectedSkills.length > 0 ? (
            selectedSkills.map((skill) => (
              <span
                key={skill.id}
                className="flex items-center gap-1 bg-red-100 text-red-800 px-3 py-1 rounded-full text-sm font-medium"
              >
                {skill.name}
              </span>
            ))
          ) : (
            <span className="text-gray-400 text-sm">No skills found in resume</span>
          )}
        </div>
      </div>

      <div className="flex gap-4 pt-4">
        <Button
          type={ButtonType.BUTTON}
          text="Back"
          onClick={onBack}
          className="flex-1 bg-gray-300 text-gray-800"
        />
        <Button
          type={ButtonType.BUTTON}
          text="Next"
          onClick={() => onSubmit(selectedIds)}
          className="flex-1 bg-red-900 text-white"
        />
      </div>
    </div>
  );
};
