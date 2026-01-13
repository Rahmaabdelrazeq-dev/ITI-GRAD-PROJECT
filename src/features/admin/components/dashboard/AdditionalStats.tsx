interface AdditionalStatsProps {
  stats: {
    total_companies: number;
    active_employers: number;
    total_applications: number;
    featured_jobs: number;
  };
}

export const AdditionalStats = ({ stats }: AdditionalStatsProps) => {
  return (
    <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      <div className="bg-white p-4 rounded-lg border border-gray-100">
        <p className="text-sm text-gray-500">Total Companies</p>
        <p className="text-xl font-semibold">{stats.total_companies || 0}</p>
      </div>
      <div className="bg-white p-4 rounded-lg border border-gray-100">
        <p className="text-sm text-gray-500">Active Employers</p>
        <p className="text-xl font-semibold">{stats.active_employers || 0}</p>
      </div>
      <div className="bg-white p-4 rounded-lg border border-gray-100">
        <p className="text-sm text-gray-500">Total Applications</p>
        <p className="text-xl font-semibold">{stats.total_applications || 0}</p>
      </div>
      <div className="bg-white p-4 rounded-lg border border-gray-100">
        <p className="text-sm text-gray-500">Featured Jobs</p>
        <p className="text-xl font-semibold">{stats.featured_jobs || 0}</p>
      </div>
    </div>
  );
};
