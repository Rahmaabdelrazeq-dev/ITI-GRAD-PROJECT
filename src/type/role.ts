export interface Role {
  created_at: Date;
  guard_name: string;
  id: number;
  name: string;
  updated_at: Date;
}

export interface UpdateRolePermissionProps {
  role_id: string;
  permissions: string[];
}

export interface Permission {
  created_at: Date;
  guard_name: string;
  id: number;
  name: string;
  updated_at: Date;
}

export interface User {
  id: number;
  name: string;
  email: string;
}

export interface UpdateUserAccess {
  user_id: string;
  permissions: string[];
  roles: string[];
}
