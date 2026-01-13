export interface DashboardStats {
  total_users: number;
  total_jobs: number;
  active_employers: number;
  pending_jobs: number;
  total_applications: number;
  approved_jobs: number;
  featured_jobs: number;
  total_companies: number;
  rejected_jobs: number;
  total_messages: number;
}

export interface LatestUser {
  id: number;
  name: string;
  email: string;
  role: string;
  joined: string;
}

export interface RecentActivity {
  id: number;
  action: string;
  model_type: string;
  model_id: number;
  description: string | { message: string; User: string };
  user: {
    id: number;
    name: string;
  };
  created_at: string;
}

export interface AdminDashboardData {
  stats: DashboardStats;
  latest_users: LatestUser[];
  recent_activities: RecentActivity[];
}
