export interface CandidateInfo {
  applications: [];
  applications_count: number;
  bio: string | null;
  category_id: number | null;
  created_at: string;
  date_of_birth: string | null;
  education: string | null;
  experience: string | null;
  gender: string | null;
  id: number;
  job_title: string | null;
  location: {
    address: string;
    city: string | null;
    city_id: number | null;
    country: string | null;
    country_id: number | null;
  };
  phone: string | null;
  resume_url: string | null;
  skills: [];
  skills_details: [];
  updated_at: string;
  user: { id: number; name: string; email: string; avatar: string };
  user_id: number;
}

export interface CandidateInfoProps {
  name: string;
  email: string;
  avatar?: string;
  jobTitle: string | null;
  location: string | null;
  allCommunity: boolean;
  viewDetails: () => void;
}

export interface CandidateDetailsProps {
  name: string;
  education: string;
  experience: string;
  jobTitle: string;
  date_of_birth: string;
  skills_details: [];
}
