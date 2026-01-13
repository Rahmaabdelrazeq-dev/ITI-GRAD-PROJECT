export interface Role {
  id: number;
  name: string;
  guard_name: string;
  created_at: string;
  updated_at: string;
}

export interface RolesResponse {
  roles: Role[];
  total: number;
}

export interface CreateRolePayload {
  name: string;
}

export interface CreateRoleResponse {
  status: boolean;
  data: Role;
}
