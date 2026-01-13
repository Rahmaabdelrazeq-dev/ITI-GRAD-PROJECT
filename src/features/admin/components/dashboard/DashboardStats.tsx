import { StatsCard } from "./StatsCard";
import { Users, Briefcase, FileText, MessageSquare } from "lucide-react";

interface DashboardStatsProps {
  stats: {
    total_users: number;
    total_jobs: number;
    pending_jobs: number;
    total_messages: number;
  };
  isLoading: boolean;
}

export const DashboardStats = ({ stats, isLoading }: DashboardStatsProps) => {
  const keyMetrics = [
    { key: 'total_users', label: 'Total Users', icon: <Users className="h-6 w-6" /> },
    { key: 'total_jobs', label: 'Total Jobs', icon: <Briefcase className="h-6 w-6" /> },
    { key: 'pending_jobs', label: 'Pending Jobs', icon: <FileText className="h-6 w-6" /> },
    { key: 'total_messages', label: 'Messages', icon: <MessageSquare className="h-6 w-6" /> },
  ] as const;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {keyMetrics.map(({ key, label, icon }) => {
        const statKey = key as keyof typeof stats;
        return (
          <StatsCard
            key={key}
            statKey={statKey}
            value={stats[statKey] as number}
            label={label}
            icon={icon}
          />
        );
      })}
    </div>
  );
};
