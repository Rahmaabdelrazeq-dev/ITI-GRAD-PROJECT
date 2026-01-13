import type { EditUserResponse, User } from "./users";

export interface UsersActionsProps {
  onSearch?: (value: string) => void;
  onUserAdded?: () => void;
}

export interface UsersTableProps {
  users: User[];
  loading: boolean;
}

export interface AddUserModalProps {
  open: boolean;
  onClose: () => void;
  onSuccess?: () => void;
}

export interface EditUserModalProps {
  open: boolean;
  onClose: () => void;
  user: {
    id: number;
    name: string;
    email: string;
    type: "candidate" | "employer" | "admin";
  };
  onSuccess?: () => void;
}

export interface UsersColumnsProps {
  onEdit: (user: User) => void;
  onDelete: (userId: number) => void;
  onViewProfile: (user: User) => void;
}

export interface UseEditUserOptions {
  onSuccess?: (data: EditUserResponse) => void;
  onError?: (error: unknown) => void;
}
export interface UsersHeaderProps extends UsersActionsProps {
  showTrashed: boolean;
  search: string;
  setSearch: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onToggleTrashed: () => void;
  onFilterChange?: (value: string | null) => void;
}
export interface TrashedUsersColumnsProps {
  onRestore: (id: number) => void;
  onForceDelete: (id: number) => void;
}
