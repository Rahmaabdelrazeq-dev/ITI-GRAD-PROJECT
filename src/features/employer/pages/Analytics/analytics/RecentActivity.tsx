import React from "react";
import { Card } from "../../../components/Card";
import type {
  RecentActivityItemProps,
  RecentActivityProps,
} from "../../../../../type/analytics";

const RecentActivityItem: React.FC<RecentActivityItemProps> = ({
  activity,
}) => (
  <div className="flex items-start p-3 rounded-lg hover:bg-gray-50 transition-colors">
    <div className="shrink-0 h-10 w-10 rounded-full bg-red-100 flex items-center justify-center">
      <span className="text-red-600">
        {activity.type === "application" ? "📄" : "👤"}
      </span>
    </div>
    <div className="ml-3">
      <p className="text-sm font-medium text-gray-900">
        {activity.description}
      </p>
      <p className="text-xs text-gray-500">{activity.time}</p>
    </div>
  </div>
);

export const RecentActivity: React.FC<RecentActivityProps> = ({
  activities,
}) => (
  <Card className="p-6">
    <div className="flex justify-between items-center mb-4">
      <h3 className="text-lg font-semibold text-gray-800">Recent Activity</h3>
    </div>
    <div className="space-y-2">
      {activities.map((activity, index) => (
        <RecentActivityItem key={index} activity={activity} />
      ))}
    </div>
  </Card>
);

export default RecentActivity;
