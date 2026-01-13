import type { StautsType } from "../enums/status";
export interface Stats {
  my_jobs: number;
  active_applications: number;
  hired_candidates: number;
  pending_reviews: number;
  total_views: number;
  response_rate: number;
}

export interface StatusDistribution {
  pending: number;
  accepted: number;
  rejected: number;
}

export interface Charts {
  monthly_labels: string[];
  monthly_data: number[];
  status_distribution: StatusDistribution;
}

export interface Candidate {
  id: number;
  name: string;
  email: string;
}

export interface Job {
  id: number;
  title: string;
}

export interface RecentApplication {
  id: number;
  candidate: Candidate;
  job: Job;
  status: StautsType;
  applied_at: string;
}

export interface RecentActivity {
  type: string;
  description: string;
  time: string;
}

export interface TopJob extends Job {
  applications_count: number;
  views: number;
}

export interface AnalyticsData {
  stats: Stats;
  charts: Charts;
  recent_applications: RecentApplication[];
  recent_activities: RecentActivity[];
  top_jobs: TopJob[];
}

export interface StatsCardProps {
  title: string;
  value: number | string;
  icon: React.ReactNode;
  color: string;
}

export interface StatsCardsProps {
  stats: Stats;
}

export interface RecentApplicationsProps {
  applications: RecentApplication[];
}

export interface RecentActivityItemProps {
  activity: {
    type: string;
    description: string;
    time: string;
  };
}

export interface RecentActivityItemProps {
  activity: RecentActivity;
}

export interface RecentActivityProps {
  activities: RecentActivity[];
}

export interface LineChartProps {
  labels: string[];
  data: number[];
  title: string;
}

export interface DonutChartProps {
  labels: string[];
  data: number[];
  title: string;
}

export interface ChartsContainerProps {
  monthlyLabels: string[];
  monthlyData: number[];
  statusDistribution: StatusDistribution;
}
