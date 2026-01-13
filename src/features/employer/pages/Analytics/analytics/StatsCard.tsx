import React from "react";
import { Card } from "../../../components/Card";
import CountUp from "react-countup";
import type { StatsCardProps } from "../../../../../type/analytics";

export const StatsCard: React.FC<StatsCardProps> = ({
  title,
  value,
  icon,
  color,
}) => (
  <Card className="p-6">
    <div className="flex items-center justify-between">
      <div>
        <p className="text-gray-500 text-sm font-medium">{title}</p>
        <CountUp className="text-2xl font-bold mt-1" end={Number(value)} />
      </div>
      <div className={`p-3 rounded-full ${color} bg-opacity-10`}>{icon}</div>
    </div>
  </Card>
);

export default StatsCard;
