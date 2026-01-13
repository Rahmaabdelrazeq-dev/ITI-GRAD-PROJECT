import { Card } from "../../../../features/common/components/Card";
import { Users, ChevronDown } from "lucide-react";
import { Skeleton } from "../../../../features/common/components/Skeleton";
import { format } from "date-fns";
import { Button } from "../../../../features/common/components/Button";
import { ButtonVariant, ButtonSize } from "../../../../enums/button";
import { useDashboardList } from "../../hooks/useRecentActivity";
import type { DashboardUser } from "../../types/user";

export const LatestUsers = () => {
  const {
    isLoading,
    list: users,
    hasMore,
    loadMore,
  } = useDashboardList<DashboardUser>({
    selector: (data) => data.latest_users,
  });

  if (isLoading) {
    return (
      <Card className="p-6">
        <div className="space-y-4">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="flex items-center space-x-4">
              <Skeleton className="h-10 w-10 rounded-full" />
              <div className="flex-1 space-y-2">
                <Skeleton className="h-4 w-32" />
                <Skeleton className="h-3 w-24" />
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
          <h3 className="text-lg font-semibold text-gray-900">Recent Users</h3>
          <p className="text-sm text-gray-500">Latest registered users</p>
        </div>
        <div className="p-2 bg-blue-50 rounded-lg">
          <Users className="w-5 h-5 text-blue-600" />
        </div>
      </div>

      <div className="space-y-4 h-[400px] overflow-y-auto pr-2">
        {users.map((user) => (
          <div key={user.id} className="flex items-center space-x-4">
            <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-medium">
              {user.name.charAt(0).toUpperCase()}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium truncate">{user.name}</p>
              <p className="text-sm text-gray-500 truncate">{user.email}</p>
            </div>
            <span className="text-xs text-gray-400">
              {format(new Date(user.joined), "MMM d, yyyy")}
            </span>
          </div>
        ))}
      </div>

      {hasMore && (
        <div className="mt-4 text-center">
          <Button
            variant={ButtonVariant.LINK}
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
