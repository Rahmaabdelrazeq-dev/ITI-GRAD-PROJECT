import type { StautsType } from "../enums/status";
import type { BaseJob } from "./common";

export interface ApplicationState {
  jobPostId: number | null;
  resumeFile: File | null;
  coverLetter: string;
  currentStep: number;
  candidateName: string;
  jobTitle: string;
  currentJob: BaseJob | null;
}

export interface ApplicationActions {
  setJobPostId: (id: number) => void;
  setResumeFile: (file: File | null) => void;
  setCoverLetter: (text: string) => void;
  setCurrentStep: (step: number) => void;
  setConfirmationData: (name: string, title: string) => void;
  setCurrentJob: (job: BaseJob | null) => void;
  reset: () => void;
}

export interface SubmitApplicationResponse {
  data: {
    candidate: { name: string };
    job_post: { title: string };
  };
}
export type ApplicationStore = ApplicationState & ApplicationActions;

export interface ApplicationsList {
  id: number;
  candidate: {
    id: number;
    name: string;
    email: string;
    phone: string;
    candidate_id: number;
  };
  job_post: {
    id: number;
    title: string;
    views: number;
    deadline: string;
  };
  cover_letter: string | null;
  resume_path: string;
  updated_at: Date;
  status: string;
  relevance_percentage?: number;
  relevance_label?: string;
  skills?: { id: number; name: string; is_matching?: boolean }[];
}

export type GetApplicationDetailsProps = {
  data?: ApplicationDetails;
  isLoading: boolean;
  onBack: () => void;
};

export type Candidate = {
  id: number;
  name: string;
  email: string;
  email_verified_at: string | null;
  type: string;
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
  linkedin_id?: string | null;
  avatar?: string | null;
};

export type JobPost = {
  id: number;
  views: number;
  employer_id: number;
  category_id: number;
  title: string;
  experience_level: string;
  description: string;
  salary: string;
  deadline: string;
  is_active: number;
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
  responsibilities: string;
  qualification: string;
  benefits: string;
  work_type: string;
  work_place: string;
};

export type ApplicationDetails = {
  id: number;
  status: StautsType;
  applied_date: string;
  created_at: string;
  updated_at: string;
  cover_letter: string;
  resume_url: string | null;
  resume_filename: string | null;
  candidate: Candidate;
  job_post: JobPost;
};

export type GetApplicationResponse = {
  status: boolean;
  data: ApplicationDetails;
};

export interface UpdateStatusPayload {
  id: number;
  status: string;
  candidate_id: number;
  job_post_id: number;
}

export type CardProps = {
  title: string;
  children: React.ReactNode;
  className?: string;
};
export type HeaderProps = {
  applicationId: number;
  onBack: () => void;
};

export type Props = {
  name?: string;
  email?: string;
};

export type CoverProps = {
  text?: string;
};

export type JobProps = {
  title?: string;
  location?: string;
  description?: string;
  qualification?: string;
  salary?: string;
  experience?: string;
};

export type ResumeProps = {
  fileName: string;
  fileUrl: string;
};

export type StatusProps = {
  status: string;
  appliedAt: string;
  onStatusChange: (status: string) => void;
};
