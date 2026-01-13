import { useAdminDashboard } from "../../hooks/useAdminDashboard";
import { Skeleton } from "../../../common/components/Skeleton";
import { LatestUsers } from "../../components/dashboard/LatestUsers";
import { RecentActivities } from "../../components/dashboard/RecentActivities";
import { DashboardStats } from "../../components/dashboard/DashboardStats";
import {
  JobsOverview,
  generateMonthlyData,
} from "../../components/dashboard/JobsOverview";
import { AdditionalStats } from "../../components/dashboard/AdditionalStats";
import Title from "../../../common/components/Title";

export const Logs = () => {
  const { data, isLoading } = useAdminDashboard();

  // Generate graph data based on stats
  const jobMetricsData = data?.stats ? generateMonthlyData(data.stats) : [];

  if (isLoading || !data) {
    return (
      <div className="space-y-6">
        {/* Stats Grid Skeleton */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[...Array(4)].map((_, i) => (
            <div
              key={i}
              className="bg-white p-6 rounded-lg border border-gray-100"
            >
              <Skeleton className="h-24 w-full" />
            </div>
          ))}
        </div>

        {/* Graph Section Skeleton */}
        <div className="bg-white p-6 rounded-lg border border-gray-100">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h3 className="text-lg font-medium">Overview</h3>
              <p className="text-sm text-gray-500">Track your metrics</p>
            </div>
          </div>
          <Skeleton className="h-80 w-full" />
        </div>

        {/* Users and Activities Skeleton */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-lg border border-gray-100">
            <Skeleton className="h-8 w-32 mb-4" />
            <Skeleton className="h-64 w-full" />
          </div>
          <div className="bg-white p-6 rounded-lg border border-gray-100">
            <Skeleton className="h-8 w-40 mb-4" />
            <Skeleton className="h-64 w-full" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <Title title="Dashboard & Logs" />
      {/* Stats Grid */}
      <DashboardStats
        stats={{
          total_users: data.stats.total_users,
          total_jobs: data.stats.total_jobs,
          pending_jobs: data.stats.pending_jobs,
          total_messages: data.stats.total_messages,
        }}
        isLoading={isLoading}
      />

      {/* Jobs Overview with Graph */}
      <JobsOverview
        stats={{
          pending_jobs: data.stats.pending_jobs,
          approved_jobs: data.stats.approved_jobs,
          rejected_jobs: data.stats.rejected_jobs,
        }}
        jobMetricsData={jobMetricsData}
        isLoading={isLoading}
      />

      {/* Additional Stats */}
      <AdditionalStats
        stats={{
          total_companies: data.stats.total_companies,
          active_employers: data.stats.active_employers,
          total_applications: data.stats.total_applications,
          featured_jobs: data.stats.featured_jobs,
        }}
      />

      {/* Users and Activities */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <LatestUsers />
        <RecentActivities />
      </div>
    </div>
  );
};
