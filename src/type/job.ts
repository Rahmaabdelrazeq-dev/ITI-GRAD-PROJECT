import type { JobFormData } from "../lib/schemas/jobSchema";

export type SingleJob = {
  id: string;
  title: string;
  experience: string;
  description: string;
  salary_min: string | number;
  salary_max: string | number;
  work_type: "full-time" | "part-time" | "contract" | "internship";
  work_place: "hybrid" | "remote" | "on-site";
  location: {
    country_id: number;
    city_id: number;
    address?: string;
  };
    skills?: Skill[];
  category_id: number;
  responsibilities?: string;
  qualification?: string;
  benefits?: string;
  created_at: string;
  deadline: string;
  is_active: boolean | number;
  active: "open" | "closed" | "Pending" | string;

  status: "rejected" | "accepted" | "pending" | string;
};
export type Jobs = {
  id: string;
  title: string;
  created_at: string;
  is_active: boolean | number;
    active: "open" | "closed" | "Pending" | string;

status:"approved"|"pending"|"rejected"|string;
  experience: string;
};

export type JobsResponse = {
  jobs: Jobs[];
  total?: number;
};
export type Skill = {
  id: number;
  name: string;
  slug: string;
  category_id: number;
};
export interface MappedPage {
  data: SingleJob[];
  current_page: number;
  last_page: number;
  per_page: number;
  total: number;
}
export interface Propsedite {
  job: SingleJob | null;
  open: boolean;
  onClose: () => void;
}
export interface EditJobFormProps {
  job: SingleJob;
  onClose: () => void;
}
export interface Propsdetailes {
  job: SingleJob;
  values: JobFormData;
  getCityName: (id?: number) => string;
  getCountryName: (id?: number) => string;
  getCategoryName: (id?: number) => string;
  formatSalary: () => string;
}

export interface Propsview {
  job: SingleJob;
}
export interface Props {
  job: Jobs;
}

export type UpdateJobParams = {
  id: string | number;
  data: JobFormData;
};
