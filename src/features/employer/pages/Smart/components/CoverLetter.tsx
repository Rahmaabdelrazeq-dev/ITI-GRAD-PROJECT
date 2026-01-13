import type { CoverProps } from "../../../../../type/application";
import { ApplicatonCard } from "./ApplicatonCard";
export const CoverLetter = ({ text }: CoverProps) => (
  <ApplicatonCard title="Cover Letter">
    <div className="border border-red-200 rounded-lg p-4 bg-red-50 text-gray-700">
      {text ?? "No Cover Letter available"}
    </div>
  </ApplicatonCard>
);
