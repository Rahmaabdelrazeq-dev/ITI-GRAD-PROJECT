import { useFilterOptions } from "../../../candidate/hooks/job/useFilterOptions";
import type { UseFormRegister } from "react-hook-form";
import type { JobFormData } from "../../../../lib/schemas/jobSchema";

interface Props {
  register: UseFormRegister<JobFormData>;
}

export const WorkInfoSection = ({ register }: Props) => {
  const { data: opts } = useFilterOptions();

  if (!opts) return null;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {/* Work Type */}
      <div>
        <label className="block text-base font-medium text-gray-700 mb-2">
          Work Type
        </label>
        <select
          {...register("work_type")}
          className="w-full h-10 px-3 border-2 border-gray-800 rounded-lg 
                     focus:border-red-800 focus:ring-4 focus:ring-red-800/20 
                     outline-none transition-all"
        >
          <option value="">Select work type</option>

          {opts.types.map((t) => (
            <option key={t.value} value={t.value}>
              {t.name}
            </option>
          ))}
        </select>
      </div>

      {/* Workplace Type */}
      <div>
        <label className="block text-base font-medium text-gray-700 mb-2">
          Workplace Type
        </label>
        <select
          {...register("work_place")}
          className="w-full h-10 px-3 border-2 border-gray-800 rounded-lg 
                     focus:border-red-800 focus:ring-4 focus:ring-red-800/20 
                     outline-none transition-all"
        >
          <option value="">Select workplace</option>

          {opts.work_places.map((w) => (
            <option key={w.value} value={w.value}>
              {w.name}
            </option>
          ))}
        </select>
      </div>

      {/* Experience Level */}
      <div>
        <label className="block text-base font-medium text-gray-700 mb-2">
          Experience Level
        </label>
        <select
          {...register("experience")}
          className="w-full h-10 px-3 border-2 border-gray-800 rounded-lg 
                     focus:border-red-800 focus:ring-4 focus:ring-red-800/20 
                     outline-none transition-all"
        >
          <option value="">Select experience</option>

          {opts.experience_levels.map((e) => (
            <option key={e.value} value={e.value}>
              {e.name}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
};
