import React from "react";
import useAnalytics from "../../hooks/useAnalytics";
import StatsCards from "./analytics/StatsCards";
import ChartsContainer from "./analytics/ChartsContainer";
import RecentApplications from "./analytics/RecentApplications";
import RecentActivity from "./analytics/RecentActivity";

const Analytics: React.FC = () => {
  const { data, isLoading, error } = useAnalytics();

  if (isLoading) {
    return (
      <div className="p-6">
        <div className="animate-pulse space-y-4">
          <div className="h-8 bg-gray-200 rounded w-1/4"></div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-6">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="h-32 bg-gray-200 rounded-lg"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-6">
        <div className="bg-red-50 border-l-4 border-red-500 p-4">
          <div className="flex">
            <div className="shrink-0">
              <svg
                className="h-5 w-5 text-red-500"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                  clipRule="evenodd"
                />
              </svg>
            </div>
            <div className="ml-3">
              <p className="text-sm text-red-700">
                {error.message || "Failed to load analytics data"}
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!data) return null;

  const { stats, charts, recent_applications, recent_activities } = data;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">
        Dashboard Overview
      </h1>

      <StatsCards stats={stats} />

      <ChartsContainer
        monthlyLabels={charts.monthly_labels}
        monthlyData={charts.monthly_data}
        statusDistribution={charts.status_distribution}
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <RecentApplications applications={recent_applications} />
        </div>
        <div>
          <RecentActivity activities={recent_activities} />
        </div>
      </div>
    </div>
  );
};

export default Analytics;
