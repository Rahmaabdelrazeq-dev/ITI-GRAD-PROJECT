export interface CandidateUser {
  id: number;
  name: string;
  email: string;
  avatar: string | null;
}

export interface SkillDetail {
  id?: number;
  name: string;
  level?: string | number;
  [key: string]: unknown;
}

export interface Application {
  id?: number;
  job_id?: number;
  status?: string;
  applied_at?: string | null;
  [key: string]: unknown;
}

export interface CandidateInfo {
  id: number;
  user_id: number;
  job_title: string | null;
  phone: string | null;
  education: string | null;
  experience: string | null;
  bio: string | null;
  gender: string | null;
  date_of_birth: string | null;
  resume_url: string | null;
  resume_html?: string | null;
  created_at: string;
  updated_at: string;
  category_id: number | null;
  location:
    | {
        country_id: number | null;
        city_id: number | null;
        address: string | null;
        country: string | null;
        city: string | null;
      }
    | string
    | null;
  user: CandidateUser;
  skills: string[];
  skills_details: SkillDetail[];
  applications: Application[];
  applications_count: number;
}

export interface CandidateInfoResponse {
  success: boolean;
  data: CandidateInfo | null;
  message: string;
}

export interface UpdateCandidatePayload {
  job_title?: string | null;
  phone?: string | null;
  education?: string | null;
  experience?: string | null;
  bio?: string | null;
  gender?: string | null;
  date_of_birth?: string | null;
  resume_url?: string | null;
  resume_html?: string | null;
  category_id?: number | null;
  address?: string | null;
  city_id?: number | null;
  country_id?: number | null;
  skills?: string[];
  skills_details?: { name: string; level?: string | number }[];
}
