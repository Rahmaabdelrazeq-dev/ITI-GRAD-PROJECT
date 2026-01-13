import { ArrowLeft } from "lucide-react";
import type { HeaderProps } from "../../../../../type/application";

export const ApplicationHeader = ({ applicationId, onBack }: HeaderProps) => (
  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
    <div>
      <p className="text-sm text-gray-500 mb-1">
        Dashboard / Job / Application / {applicationId}
      </p>
      <h1 className="text-2xl font-bold text-red-800">Application Details</h1>
    </div>
    <button
      onClick={onBack}
      className="flex items-center gap-2 bg-red-800 text-white px-4 py-2 rounded-lg hover:bg-red-950 transition shadow"
    >
      <ArrowLeft size={18} /> Back to Applications
    </button>
  </div>
);
