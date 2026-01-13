export interface User {
  id: number;
  name: string;
  email: string;
  email_verified_at: string | null;
  type: "candidate" | "employer" | "admin";
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
  linkedin_id: string | null;
  avatar: string | null;
}

export interface UsersMeta {
  current_page: number;
  last_page: number;
  per_page: number;
  total: number;
}

export interface GetUsersResponse {
  status: boolean;
  data: User[];
  meta: UsersMeta;
}

export interface UsersQueryData {
  users: User[];
  meta: UsersMeta;
}

export interface EditUserVariables {
  userId: number;
  data: EditUserPayload;
}

export interface UseDeleteUserResult {
  deleteUser: (userId: number) => void;
  loading: boolean;
  error: string | null;
  success: boolean;
}

export interface UseUsersResult {
  users: User[];
  meta: UsersMeta | null;
  loading: boolean;
  page: number;
  setPage: (page: number) => void;
  refetch: () => Promise<void>;
}

export interface EditUserPayload {
  name: string;
  email: string;
  type: "candidate" | "employer" | "admin";
}

// made to avoid using any in permission 
export interface Permission {
  id: number;
  name: string;
  guard_name: string;
}

export interface EditUserResponse {
  status: boolean;
  data: {
    id: number;
    name: string;
    email: string;
    email_verified_at: string | null;
    type: "candidate" | "employer" | "admin";
    created_at: string;
    updated_at: string;
    deleted_at: string | null;
    linkedin_id: string | null;
    avatar: string | null;
    roles: Array<{
      id: number;
      name: string;
      guard_name: string;
      created_at: string;
      updated_at: string;
      pivot: { model_type: string; model_id: number; role_id: number };
    }>;
    permissions:  Permission[];     // avoid any[]
  };
}

export type DeleteUserResponse = {
  status: boolean;
  message: string;
};