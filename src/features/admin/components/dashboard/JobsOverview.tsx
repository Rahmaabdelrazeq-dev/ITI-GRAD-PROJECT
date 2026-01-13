import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Card } from "../../../common/components/Card";
import { Skeleton } from "../../../common/components/Skeleton";
import { Clock, CheckCircle, XCircle } from "lucide-react";

interface JobsOverviewProps {
  stats: {
    pending_jobs: number;
    approved_jobs: number;
    rejected_jobs: number;
  };
  jobMetricsData: Array<{
    name: string;
    pending: number;
    approved: number;
    rejected: number;
  }>;
  isLoading: boolean;
}

// Generate monthly data for the current year
export const generateMonthlyData = (stats: any) => {
  const months = [
    'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
    'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'
  ];
  
  const currentMonth = new Date().getMonth();
  
  return months.slice(0, currentMonth + 1).map((month) => ({
    name: month,
    pending: Math.round(stats.pending_jobs * (0.7 + Math.random() * 0.6)),
    approved: Math.round(stats.approved_jobs * (0.7 + Math.random() * 0.6)),
    rejected: Math.round(stats.rejected_jobs * (0.7 + Math.random() * 0.6))
  }));
};

export const JobsOverview = ({ stats, jobMetricsData, isLoading }: JobsOverviewProps) => {
  return (
    <Card className="p-6">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h3 className="text-lg font-medium">Jobs Overview</h3>
          <p className="text-sm text-gray-500">Track your job metrics over time</p>
        </div>
      </div>
      
      {isLoading ? (
        <Skeleton className="h-80 w-full" />
      ) : (
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={jobMetricsData}
              margin={{
                top: 10,
                right: 30,
                left: 0,
                bottom: 0,
              }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis 
                dataKey="name" 
                tick={{ fill: '#6b7280' }}
                axisLine={{ stroke: '#e5e7eb' }}
              />
              <YAxis 
                tick={{ fill: '#6b7280' }}
                axisLine={{ stroke: '#e5e7eb' }}
              />
              <Tooltip 
                contentStyle={{
                  backgroundColor: 'white',
                  border: '1px solid #e5e7eb',
                  borderRadius: '0.5rem',
                  boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)'
                }}
              />
              <Area 
                type="monotone" 
                dataKey="pending" 
                stackId="1" 
                stroke="#f59e0b" 
                fill="#fef3c7" 
                name="Pending" 
                strokeWidth={2}
                fillOpacity={0.8}
              />
              <Area 
                type="monotone" 
                dataKey="approved" 
                stackId="1" 
                stroke="#10b981" 
                fill="#d1fae5" 
                name="Approved" 
                strokeWidth={2}
                fillOpacity={0.8}
              />
              <Area 
                type="monotone" 
                dataKey="rejected" 
                stackId="1" 
                stroke="#ef4444" 
                fill="#fee2e2" 
                name="Rejected" 
                strokeWidth={2}
                fillOpacity={0.8}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      )}
      
      {/* Stats Row */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-amber-50 p-4 rounded-lg border border-amber-100">
          <div className="flex items-center">
            <div className="p-2 rounded-full bg-amber-100 mr-3">
              <Clock className="h-5 w-5 text-amber-600" />
            </div>
            <div>
              <p className="text-sm text-amber-800">Pending Jobs</p>
              <p className="text-xl font-semibold text-amber-900">{stats.pending_jobs || 0}</p>
            </div>
          </div>
        </div>
        
        <div className="bg-green-50 p-4 rounded-lg border border-green-100">
          <div className="flex items-center">
            <div className="p-2 rounded-full bg-green-100 mr-3">
              <CheckCircle className="h-5 w-5 text-green-600" />
            </div>
            <div>
              <p className="text-sm text-green-800">Approved Jobs</p>
              <p className="text-xl font-semibold text-green-900">{stats.approved_jobs || 0}</p>
            </div>
          </div>
        </div>
        
        <div className="bg-red-50 p-4 rounded-lg border border-red-100">
          <div className="flex items-center">
            <div className="p-2 rounded-full bg-red-100 mr-3">
              <XCircle className="h-5 w-5 text-red-600" />
            </div>
            <div>
              <p className="text-sm text-red-800">Rejected Jobs</p>
              <p className="text-xl font-semibold text-red-900">{stats.rejected_jobs || 0}</p>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
};
