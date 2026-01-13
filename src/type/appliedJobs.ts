// Job Post 
export interface AppliedJobPost {
  id: number;
  title: string;
  description: string;
  location: {
    id: number;
    country_id: number;
    city_id: number;
    address: string;};
  salary: number | null;
  deadline: string;
  employment_type: string | null;
  experience_level: string;
  employer: {
    id: number;
    name: string;
    email: string;
    company: string | null;};
  category: {
    id: number;
    name: string;};
  skills: [];
}

// Application
export interface AppliedJob {
  id: number;
  candidate: {
    id: number;
    name: string;
    email: string;};
  job_post: AppliedJobPost;
  cover_letter: string | null;
  resume_url: string;
  resume_filename: string;
  status: "pending" | "accepted" | "rejected";
  applied_date: string;
  updated_at: string;
  human_readable_applied_date: string;
}

// Meta
export interface PaginationMeta {
  current_page: number;
  last_page: number;
  per_page: number;
  total: number;
  from: number;
  to: number;
}

// Full response
export interface AppliedJobsResponse {
  success: boolean;
  data: AppliedJob[];
  meta: PaginationMeta;
  message: string;
}
