import {
  User,
  MapPin,
  AlignLeft,
  Award,
  DollarSign,
  Briefcase,
} from "lucide-react";
import { ApplicatonCard } from "./ApplicatonCard";
import type { JobProps } from "../../../../../type/application";

export const JobInfo = ({
  title,
  location,
  description,
  qualification,
  salary,
  experience,
}: JobProps) => (
  <ApplicatonCard title="Job Information" className="border-grey-200">
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-gray-700">
      <p className="flex items-center gap-2">
        <User size={18} className="text-red-700" />
        <b>Job Title:</b> {title ?? "No Job title available"}
      </p>
      <p className="flex items-center gap-2">
        <MapPin size={18} className="text-red-700" />
        <b>Location:</b> {location ?? "No location available"}
      </p>
      <p className="flex items-start gap-3">
        <AlignLeft size={20} className="text-red-700 mt-1" />
        <span>
          <b>Description:</b> {description ?? "No Description available"}
        </span>
      </p>
      <p className="flex items-start gap-3">
        <Award size={20} className="text-red-700 mt-1" />
        <span>
          <b>Qualification:</b> {qualification ?? "No Qualification available"}
        </span>
      </p>
      <p className="flex items-start gap-3">
        <DollarSign size={20} className="text-red-700 mt-1" />
        <span>
          <b>Salary:</b> {salary ?? "No Salary available"}
        </span>
      </p>
      <p className="flex items-start gap-3">
        <Briefcase size={20} className="text-red-700 mt-1" />
        <span>
          <b>Experience:</b> {experience ?? "No Experience available"}
        </span>
      </p>
    </div>
  </ApplicatonCard>
);
