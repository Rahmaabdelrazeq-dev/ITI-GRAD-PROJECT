import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

export const TableSkeleton = () => (
  <div>
    <Skeleton className="mb-2 h-8" />
    <Skeleton count={5} className="h-8" />
  </div>
);
