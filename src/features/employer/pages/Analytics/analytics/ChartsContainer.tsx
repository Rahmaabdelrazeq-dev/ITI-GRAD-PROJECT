import React from "react";
import { Card } from "../../../components/Card";
import LineChart from "./LineChart";
import DonutChart from "./DonutChart";
import type { ChartsContainerProps } from "../../../../../type/analytics";

export const ChartsContainer: React.FC<ChartsContainerProps> = ({
  monthlyLabels,
  monthlyData,
  statusDistribution,
}) => {
  const donutData = {
    labels: ["Pending", "Accepted", "Rejected"],
    data: [
      statusDistribution.pending,
      statusDistribution.accepted,
      statusDistribution.rejected,
    ],
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
      <Card className="lg:col-span-2 p-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">
          Applications Overview
        </h3>
        <LineChart
          labels={monthlyLabels}
          data={monthlyData}
          title="Monthly Applications"
        />
      </Card>
      <Card className="p-6">
        <DonutChart
          labels={donutData.labels}
          data={donutData.data}
          title="Application Status"
        />
      </Card>
    </div>
  );
};

export default ChartsContainer;
