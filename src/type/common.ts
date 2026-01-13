import type { MouseEvent } from "react";

export interface BaseJob {
  id: number;
  title: string;
  company: string;
  city_id?: number;
  country_id?: number;
  city?: string;
  country?: string;
  work_type:
    | "full-time"
    | "part-time"
    | "freelance"
    | "internship"
    | "contract";
  work_place: "remote" | "onsite" | "hybrid";
  experience: string;
  salary_min?: number | string;
  salary_max?: number | string;
  deadline: string;
  views: number;
  description?: string;
  responsibilities?: string;
  qualification?: string;
  benefits?: string;
  skills?: {
    id: number;
    name: string;
  }[];
}
export interface JobCardProps {
  candidate_id?: number;
  created_at?: string;
  id?: number;
  job: BaseJob;
  isSelected?: boolean;
  job_post_id?: number;
  updated_at?: string;
  onClick?: () => void;
  initialSaved?: boolean;
  isSaved?: boolean;
  onSaveClick?: (e?: MouseEvent<HTMLButtonElement>) => void;
  onHideClick?: (e?: MouseEvent<HTMLButtonElement>) => void;
  onCardClick?: () => void;
}
