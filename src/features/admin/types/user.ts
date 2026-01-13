export type DashboardUser = {
  id: number;
  name: string;
  email: string;
  joined: string;
};

export type DashboardActivity = {
  id: number;
  action: string;
  description: string | { message: string };
  created_at: string;
  user?: {
    id: number;
    name: string;
    email?: string;
  };
};

export type AdminDashboardResponse = {
  latest_users: DashboardUser[];
  recent_activities: DashboardActivity[];
};
