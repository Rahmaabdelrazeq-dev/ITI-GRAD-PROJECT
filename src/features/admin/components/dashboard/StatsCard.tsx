import { Card } from "../../../../features/common/components/Card";
import CountUp from 'react-countup';
import {
  Users,
  Briefcase,
  FileText,
  Clock,
  Star,
  UserCheck,
  Building2,
  FileCheck,
  FileX,
  MessageSquareMore,
} from 'lucide-react';

const iconMap = {
  total_users: Users,
  total_jobs: Briefcase,
  active_employers: UserCheck,
  pending_jobs: Clock,
  total_applications: FileText,
  approved_jobs: FileCheck,
  featured_jobs: Star,
  total_companies: Building2,
  rejected_jobs: FileX,
  total_messages: MessageSquareMore,
};

const colorMap = {
  total_users: 'bg-blue-100 text-blue-600',
  total_jobs: 'bg-green-100 text-green-600',
  active_employers: 'bg-purple-100 text-purple-600',
  pending_jobs: 'bg-yellow-100 text-yellow-600',
  total_applications: 'bg-indigo-100 text-indigo-600',
  approved_jobs: 'bg-emerald-100 text-emerald-600',
  featured_jobs: 'bg-amber-100 text-amber-600',
  total_companies: 'bg-rose-100 text-rose-600',
  rejected_jobs: 'bg-red-100 text-red-600',
  total_messages: 'bg-cyan-100 text-cyan-600',
};

const titleMap = {
  total_users: 'Total Users',
  total_jobs: 'Total Jobs',
  active_employers: 'Active Employers',
  pending_jobs: 'Pending Jobs',
  total_applications: 'Applications',
  approved_jobs: 'Approved',
  featured_jobs: 'Featured',
  total_companies: 'Companies',
  rejected_jobs: 'Rejected',
  total_messages: 'Messages',
};

interface StatsCardProps {
  statKey: keyof typeof iconMap;
  value: number;
  change?: number;
  label?: string;
  icon?: React.ReactNode;
}

const getColorClasses = (statKey: keyof typeof iconMap) => {
  const color = colorMap[statKey];
  const [bgColor, textColor] = color.split(' ');
  return { bgColor, textColor, borderColor: textColor };
};

export const StatsCard = ({ statKey, value, change = 0, label, icon }: StatsCardProps) => {
  const DefaultIcon = iconMap[statKey];
  const { bgColor, textColor, borderColor } = getColorClasses(statKey);
  const displayIcon = icon || <DefaultIcon className="h-6 w-6" />;
  const title = titleMap[statKey];
  const isPositive = change >= 0;

  return (
    <Card className="p-6 hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
      <div className="flex items-start justify-between">
        <div>
          <h3 className="text-sm font-medium text-gray-500">
            {label || statKey.replace(/_/g, ' ')}
          </h3>
          <div className="flex items-baseline">
            <CountUp
              end={value}
              duration={1.5}
              className="text-2xl font-bold text-gray-800"
              separator=","
            />
          </div>
          {change !== undefined && (
            <div className={`mt-2 flex items-center text-sm ${isPositive ? 'text-green-600' : 'text-red-600'}`}>
              {isPositive ? (
                <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
                </svg>
              ) : (
                <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              )}
              {Math.abs(change)}% from last month
            </div>
          )}
        </div>
        <div className={`p-2 rounded-lg ${bgColor} ${textColor}`}>
          {displayIcon}
        </div>
      </div>
    </Card>
  );
};
