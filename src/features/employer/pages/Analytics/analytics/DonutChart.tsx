import React from "react";
import { Doughnut } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";
import type { DonutChartProps } from "../../../../../type/analytics";

ChartJS.register(ArcElement, Tooltip, Legend);

export const DonutChart: React.FC<DonutChartProps> = ({
  labels,
  data,
  title,
}) => {
  const chartData = {
    labels,
    datasets: [
      {
        data,
        backgroundColor: [
          "rgba(245, 158, 11, 0.8)",
          "rgba(16, 185, 129, 0.8)",
          "rgba(239, 68, 68, 0.8)",
        ],
        borderColor: [
          "rgba(245, 158, 11, 1)",
          "rgba(16, 185, 129, 1)",
          "rgba(239, 68, 68, 1)",
        ],
        borderWidth: 1,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "bottom" as const,
      },
    },
  };

  return (
    <div className="h-64 flex flex-col">
      <h3 className="text-lg font-semibold text-gray-800 mb-4">{title}</h3>
      <div className="grow flex items-center justify-center">
        <Doughnut data={chartData} options={options} />
      </div>
      <div className="mt-4 space-y-2">
        {labels.map((label, index) => (
          <div key={label} className="flex items-center justify-between">
            <div className="flex items-center">
              <div
                className="w-3 h-3 rounded-full mr-2"
                style={{
                  backgroundColor: chartData.datasets[0].backgroundColor[index],
                }}
              ></div>
              <span className="text-sm text-gray-600">{label}</span>
            </div>
            <span className="text-sm font-medium">{data[index]}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DonutChart;
