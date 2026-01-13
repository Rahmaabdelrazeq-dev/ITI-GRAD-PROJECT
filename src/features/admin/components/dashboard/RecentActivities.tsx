import { Card } from "../../../../features/common/components/Card";
import { Activity, ChevronDown } from "lucide-react";
import { Skeleton } from "../../../../features/common/components/Skeleton";
import { formatDistanceToNow, format } from "date-fns";
import { Button } from "../../../../features/common/components/Button";
import { ButtonVariant, ButtonSize } from "../../../../enums/button";
import { useDashboardList } from "../../hooks/useRecentActivity";
import type { DashboardActivity } from "../../types/user";
import { getActionIcon } from "../../../../constants/icons";

export const RecentActivities = () => {
  const {
    isLoading,
    list: activities,
    hasMore,
    loadMore,
  } = useDashboardList<DashboardActivity>({
    selector: (data) => data.recent_activities,
  });

  const getActionText = (activity: DashboardActivity) => {
    if (typeof activity.description === "string") return activity.description;
    return activity.description?.message || "Performed an action";
  };

  if (isLoading) {
    return (
      <Card className="p-6">
        <div className="space-y-4">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="flex items-start space-x-3">
              <Skeleton className="h-10 w-10 rounded-lg" />
              <div className="flex-1 space-y-2">
                <Skeleton className="h-4 w-40" />
                <Skeleton className="h-3 w-32" />
              </div>
            </div>
          ))}
        </div>
      </Card>
    );
  }

  return (
    <Card className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">
            Recent Activities
          </h3>
          <p className="text-sm text-gray-500">Latest system activities</p>
        </div>
        <div className="p-2 bg-blue-50 rounded-lg">
          <Activity className="w-5 h-5 text-blue-600" />
        </div>
      </div>

      <div className="space-y-4 h-[400px] overflow-y-auto pr-2">
        {activities.map((activity) => {
          const { bg, icon: Icon, iconSize } = getActionIcon(activity.action);
          
          return (
            <div key={activity.id} className="flex items-start space-x-3">
              <div
                className={`h-10 w-10 rounded-lg flex items-center justify-center ${bg}`}
              >
                <Icon className="shrink-0" style={{ width: iconSize, height: iconSize }} />
              </div>
              <div className="flex-1">
                <div className="flex justify-between">
                  <p className="text-sm font-medium">
                    {activity.user?.name || "System"}
                  </p>
                  <span className="text-xs text-gray-400">
                    {formatDistanceToNow(new Date(activity.created_at), {
                      addSuffix: true,
                    })}
                  </span>
                </div>
                <p className="text-sm text-gray-600">
                  {getActionText(activity)}
                </p>
                <p className="text-xs text-gray-400">
                  {format(new Date(activity.created_at), "MMM d, yyyy h:mm a")}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {hasMore && (
        <div className="mt-4 text-center">
          <Button
            variant={ButtonVariant.GHOST}
            size={ButtonSize.SM}
            onClick={loadMore}
          >
            Load more <ChevronDown className="ml-1 w-4 h-4" />
          </Button>
        </div>
      )}
    </Card>
  );
};
