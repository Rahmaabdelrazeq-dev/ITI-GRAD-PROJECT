import React from "react";
import { Card } from "../../../components/Card";
import { format } from "date-fns";
import type { RecentApplicationsProps } from "../../../../../type/analytics";
import { Button } from "../../../../common/components/Button";
import { StautsType } from "../../../../../enums/status";
import { useNavigate } from "react-router-dom";

export const RecentApplications: React.FC<RecentApplicationsProps> = ({
  applications,
}) => {
  const statusColors = {
    [StautsType.PENDING]: "bg-yellow-100",
    [StautsType.ACCEPTED]: "bg-green-700 text-white",
    [StautsType.REJECTED]: "bg-red-800 text-white ",
  };
  const navigate = useNavigate();

  return (
    <Card className="p-6">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold text-gray-800">
          Recent Applications
        </h3>
        <Button
          onClick={() => navigate("/employerlayout/smart")}
          text="View All"
          className="text-sm text-red-600 hover:text-red-800 bg-transparent shadow-none hover:shadow-none px-2 h-auto"
        />
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <tbody className="divide-y divide-gray-100">
            {applications.slice(0, 5).map((application) => (
              <tr
                key={application.id}
                className="border-b border-gray-100 last:border-0"
              >
                <td className="py-3 px-4">
                  <div className="font-medium">
                    {application.candidate.name}
                  </div>
                  <div className="text-sm text-gray-500">
                    {application.job.title}
                  </div>
                </td>
                <td className="px-4">
                  <span
                    className={`text-xs px-3 py-1 rounded-full ${
                      statusColors[
                        application.status as keyof typeof statusColors
                      ]
                    }`}
                  >
                    {application.status}
                  </span>
                </td>
                <td className="px-4 text-sm text-gray-500">
                  {format(new Date(application.applied_at), "MMM d, yyyy")}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
};

export default RecentApplications;
