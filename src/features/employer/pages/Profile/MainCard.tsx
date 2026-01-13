import { Mail, MapPin, Pencil } from "lucide-react";
import { Button } from "../../../common/components/Button";
import type { MainCardProps } from "../../../../type/employerprofile";

export const MainCard: React.FC<MainCardProps> = ({ profile, onEdit }) => {
  return (
    <div className="bg-white rounded-2xl shadow-lg p-8 mb-6">
      <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 text-center sm:text-left">
        {/* AVATAR */}
        <div className="shrink-0 mb-4 sm:mb-0 flex justify-center sm:justify-start w-full sm:w-auto">
          <div
            className="w-24 h-24 bg-linear-to-br from-red-700 to-red-900 
        rounded-full flex items-center justify-center shadow-lg"
          >
            <span className="text-4xl font-bold text-white">
              {profile?.company_name?.[0]?.toUpperCase() || "C"}
            </span>
          </div>
        </div>

        {/* INFO */}
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-4 flex-wrap justify-center sm:justify-start">
            <h2 className="text-2xl font-bold text-gray-900">
              {profile?.company_name}
            </h2>

            <span className="px-3 py-1 bg-gray-100 text-gray-600 text-sm rounded-full">
              ID: {profile?.id || profile?.user_id}
            </span>
          </div>

          <div className="space-y-3 text-sm sm:text-base">
            {/* EMAIL */}
            <div className="flex items-center gap-2 justify-center sm:justify-start text-gray-600">
              <Mail className="w-5 h-5 text-red-700" />
              <span className="font-medium">Email:</span>
              <span>{sessionStorage.getItem("userEmail") || localStorage.getItem("userEmail")}</span>
            </div>

            {/* LOCATION */}
            <div className="flex items-center gap-2 justify-center sm:justify-start text-gray-600">
              <MapPin className="w-5 h-5 text-red-700" />
              <span className="font-medium">Location:</span>
              <span>
                {profile?.location?.city?.name},{" "}
                {profile?.location?.country?.name}
              </span>
            </div>
          </div>
        </div>

        {/* EDIT BUTTON */}
        <Button
          onClick={onEdit}
          className="p-3 bg-red-700 hover:bg-red-800 text-white rounded-full shadow-md mt-4 sm:mt-0 self-center sm:self-auto"
        >
          <Pencil className="w-5 h-5" />
        </Button>
      </div>
    </div>
  );
};
