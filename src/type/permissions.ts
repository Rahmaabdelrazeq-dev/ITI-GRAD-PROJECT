export interface Permission {
  id: number;
  name: string;
  guard_name: string;
  created_at: string;
  updated_at: string;
}

export interface AllPermission{
  status: boolean;
  data: Permission[];
  meta: {
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
  }
}


export interface CreateModalProps {
  createFn: (name: string) => void;
}

export interface UpdateModalProps {
  currentName: string;
  updateFn: (name: string) => void;
}
