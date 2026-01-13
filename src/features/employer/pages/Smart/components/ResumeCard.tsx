import { FileText } from "lucide-react";
import { ApplicatonCard } from "./ApplicatonCard";
import type { ResumeProps } from "../../../../../type/application";



export const ResumeCard = ({ fileName, fileUrl }: ResumeProps) => (
  <ApplicatonCard title="Resume / CV">
    <div className="flex items-center gap-3 bg-red-50 p-4 rounded-lg border border-red-200">
      <FileText size={20} className="text-red-700" />
      <a
        href={`${fileUrl}`}
        target="_blank"
        className="text-black font-medium hover:underline break-all"
      >
        {fileName}
      </a>
    </div>
  </ApplicatonCard>
);
