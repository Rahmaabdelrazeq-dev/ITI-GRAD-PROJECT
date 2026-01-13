export interface CreateUserPayload {
  name: string;
  email: string;
  password: string;
  type: "admin" | "employer" | "candidate";
}

export interface UpdateUserPayload {
  name?: string;
  email?: string;
  password?: string;
  type?: "admin" | "employer" | "candidate";
}
 export interface RejectPayload {
  userId: string | number;
  reason: string;
}

export interface User {
  id: string | number;
  name: string;
  email: string;
  type: "admin" | "employer" | "candidate";
  status: "pending" | "approved" | "rejected"| "banned";
  is_banned: boolean;
  created_at: string;
}
export interface EmployersColumnsProps {
  onApprove: (id: string | number) => void;
  onReject: (id: string | number) => void;
  onDelete: (id: string | number) => void;
   onBan: (user: User) => void;
  onUnban: (id: string | number) => void;
}
export interface EmployersTableProps {
  data: User[];
  loading: boolean;
  onApprove: (id: string | number) => void;
  onReject: (id: string | number) => void;
  onDelete: (id: string | number) => void;
  onBan: (user: User) => void;
  onUnban: (id: string | number) => void;
}

export interface TrashedEmployersColumnsProps {
  onRestore: (id: string | number) => void;
  onForceDelete: (id: string | number) => void;
}

export interface TrashedEmployersTableProps {
  data: User[];
  loading: boolean;
  onRestore: (id: string | number) => void;
  onForceDelete: (id: string | number) => void;
}


export interface EmployersHeaderProps {
  showTrashed: boolean;
  onToggleTrashed: () => void;
  onSearchChange?: (value: string) => void;
}
export interface EmployersDashboardHeaderProps {
  onSearchChange?: (value: string) => void;
  showTrashed: boolean;
  onToggleTrashed: () => void;
}