import React from "react";
import type { RecentActivityItemProps } from "../../../../../type/analytics";

export const RecentActivityItem: React.FC<RecentActivityItemProps> = ({
  activity,
}) => (
  <div className="flex items-start py-3 border-b border-gray-100 last:border-0">
    <div className="shrink-0 w-2 h-2 mt-2 rounded-full bg-blue-500"></div>
    <div className="ml-3">
      <p className="text-sm text-gray-800">{activity.description}</p>
      <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
    </div>
  </div>
);

export default RecentActivityItem;
