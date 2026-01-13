import { type ProfileFormData } from "../lib/schemas/emp-profile-schema";

export interface BaseUser {
  id: number;
  name: string;
  email: string;
  email_verified_at: string | null;
  type: "employer" | "admin" | string;
  created_at: string;
  updated_at: string;
  avatar: string | null;
}

export interface EmployerUser extends BaseUser {
  roles: Array<{
    id: number;
    name: string;
    guard_name: string;
    pivot: { model_type: string; model_id: number; role_id: number };
  }>;
  permissions: string[];
}

export interface Location {
  id: number;
  locationable_type?: string | null;
  locationable_id?: number | null;
  country_id?: number | null;
  city_id?: number | null;
  address: string;
  country?: { id: number; name: string; code?: string | null };
  city?: { id: number; name: string; country_id?: number | null };
}

export interface EmployerProfileData {
  user: EmployerUser;
  roles: string[];
  permissions: string[];
  id?: number;
  user_id?: number;
  company_name?: string;
  industry?: string;
  about?: string | null;
  website?: string | null;
  avatar?: string | null;
  location?: Location | null;
}

export interface AdminProfileData {
  user: BaseUser;
  roles: string[];
  permissions: string[];
}

export interface EmployerProfileApiResponse {
  status: boolean;
  data: EmployerProfileData;
}

export interface AdminProfileApiResponse {
  status: boolean;
  data: AdminProfileData;
}

type ProfileSummary = Partial<Pick<EmployerProfileData, 
  'id' | 'user_id' | 'company_name' | 'industry' | 'about' | 'website' | 'location'>>;

export interface DetailsCardProps {
    profile :ProfileSummary;
}

export interface MainCardProps {
  profile?: ProfileSummary;
  onEdit: () => void;
}

export interface EditProfileModalProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (data: ProfileFormData) => void;
  defaultValues: ProfileFormData;
  isUpdating: boolean;
}