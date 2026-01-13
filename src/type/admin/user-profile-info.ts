export interface Role {
  id: number;
  name: string;
  guard_name: string;
  created_at: string;
  updated_at: string;
  pivot: {
    model_type: string;
    model_id: number;
    role_id: number;
  };
}

export interface CandidateInfo {
  id: number;
  user_id: number;
  job_title: string | null;
  gender: string | null;
  date_of_birth: string | null;
  phone: string | null;
  resume: string | null;
  education: string | null;
  experience: string | null;
  bio: string | null;
  created_at: string;
  updated_at: string;
  category_id: number | null;
}

export interface EmployerInfo {
  id: number;
  user_id: number;
  company_name?: string | null;
  created_at: string;
  updated_at: string;
}

export interface User {
  id: number;
  name: string;
  email: string;
  email_verified_at: string | null;
  type: "candidate" | "employer" | "admin";
  status: string;
  approved_by: number | null;
  approved_at: string | null;
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
  linkedin_id: string | null;
  google_id: string | null;
  avatar: string | null;
  avatar_url: string;
  roles: Role[];
  permissions: string[];
  candidate_info: CandidateInfo | null;
  employer_info: EmployerInfo | null;
}

export interface GetUserResponse {
  status: true;
  data: User;
}

export interface UseUserInfoOptions {
  onSuccess?: (data: User) => void;
  onError?: (error: Error) => void;
}
