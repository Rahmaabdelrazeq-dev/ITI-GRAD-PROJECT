import { CheckCircle, Calendar } from "lucide-react";
import { ApplicatonCard } from "./ApplicatonCard";
import type { StatusProps } from "../../../../../type/application";

export const StatusActions = ({ status, appliedAt, onStatusChange }: StatusProps) => (
  <>
    <ApplicatonCard title="Status & Applied Date">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-gray-700">
        <div className="flex items-center gap-2">
          <CheckCircle size={20} className="text-red-700 mt-1" />
          <b>Status:</b>
          <span
            className={`px-4 py-1 rounded-full text-sm text-white shadow ${
              status === "accepted"
                ? "bg-green-700"
                : status === "rejected"
                ? "bg-red-900"
                : "bg-gray-600"
            }`}
          >
            {status}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <Calendar size={18} className="text-red-700" />
          <b>Applied At:</b> {new Date(appliedAt).toLocaleString()}
        </div>
      </div>
    </ApplicatonCard>

    <ApplicatonCard title="Actions" className="border-red-200">
      <div className="flex gap-3">
        <button
          onClick={() => onStatusChange("rejected")}
          className="bg-red-700 text-white px-5 py-2 rounded-md hover:bg-red-900 transition shadow"
        >
          Reject
        </button>
        <button
          onClick={() => onStatusChange("accepted")}
          className="bg-green-700 text-white px-5 py-2 rounded-md hover:bg-green-900 transition shadow"
        >
          Accept
        </button>
      </div>
    </ApplicatonCard>
  </>
);
