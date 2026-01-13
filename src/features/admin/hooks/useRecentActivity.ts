import { useState, useMemo } from "react";
import { useAdminDashboard } from "./useAdminDashboard";
import type { AdminDashboardResponse } from "../types/user";

interface UseDashboardListProps<T> {
  selector: (data: AdminDashboardResponse) => T[];
  initialItems?: number;
  itemsPerLoad?: number;
}

export function useDashboardList<T>({
  selector,
  initialItems = 5,
  itemsPerLoad = 5,
}: UseDashboardListProps<T>) {
  const { data, isLoading } = useAdminDashboard();
  const [visibleItems, setVisibleItems] = useState(initialItems);

  const list = useMemo(() => {
    if (!data) return [];
    return selector(data);
  }, [data, selector]);

  const visibleList = list.slice(0, visibleItems);
  const hasMore = list.length > visibleItems;

  const loadMore = () => {
    setVisibleItems((prev) => prev + itemsPerLoad);
  };

  return {
    isLoading,
    list: visibleList,
    hasMore,
    loadMore,
  };
}
