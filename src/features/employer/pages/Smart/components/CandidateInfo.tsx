import { User, Mail } from "lucide-react";
import { ApplicatonCard } from "./ApplicatonCard";
import type { Props } from "../../../../../type/application";



export const CandidateInfo = ({ name, email }: Props) => (
  <ApplicatonCard title="Candidate Information">
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-gray-700">
      <p className="flex items-center gap-2">
        <User size={18} className="text-red-700" />
        <b>Name:</b> {name ?? "No Name available"}
      </p>
      <p className="flex items-center gap-2">
        <Mail size={18} className="text-red-700" />
        <b>Email:</b> {email ?? "No email available"}
      </p>
    </div>
  </ApplicatonCard>
);
