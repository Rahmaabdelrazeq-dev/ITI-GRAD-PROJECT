export interface ApplicationsResponse {
  status: boolean;
  data: AcceptedCandidates[];
  meta: PaginationMeta;
}

export interface AcceptedCandidates {
  id: number;
  candidate: Candidate;
  job_post: JobPost;
  cover_letter: string;
  resume_url: string;
  resume_filename: string;
  status: string;
  applied_date: string;
  updated_at: string;
  human_readable_applied_date: string;
}

export interface Candidate {
  id: number;
  name: string;
  email: string;
}

export interface JobPost {
  id: number;
  title: string;
  description: string;
  location: Location;
  salary: number | null;
  deadline: string;
  employment_type: string | null;
  experience_level: string | null;
  employer: Employer;
  category: Category;
  skills:string[];
}

export interface Location {
  id: number;
  locationable_type: string;
  locationable_id: number;
  country_id: number;
  city_id: number;
  address: string;
  created_at: string;
  updated_at: string;
}

export interface Employer {
  id: number;
  name: string;
  company: string | null;
  email: string;
}

export interface Category {
  id: number;
  name: string;
}

export interface PaginationMeta {
  current_page: number;
  last_page: number;
  per_page: number;
  total: number;
}
