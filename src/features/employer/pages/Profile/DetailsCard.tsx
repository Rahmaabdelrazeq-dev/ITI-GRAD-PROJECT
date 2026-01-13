import { Building2 , Globe , MapPin  } from "lucide-react";
import { type DetailsCardProps } from "../../../../type/employerprofile";

export const DetailsCard: React.FC<DetailsCardProps> = ({profile}) => {
    return (
        <div className="bg-white rounded-2xl shadow-lg p-8 space-y-6">
        {/* DETAILS CARD */}
          {/* INDUSTRY */}
          <div className="border-b pb-4">
            <div className="flex items-center gap-3 mb-2">
              <Building2 className="w-5 h-5 text-red-700" />
              <h4 className="text-sm font-semibold text-gray-500">Industry</h4>
            </div>
            <p className="ml-8 text-gray-900">{profile?.industry}</p>
          </div>

          {/* WEBSITE */}
          <div className="border-b pb-4">
            <div className="flex items-center gap-3 mb-2">
              <Globe className="w-5 h-5 text-red-700" />
              <h4 className="text-sm font-semibold text-gray-500">Website</h4>
            </div>
            <a
              href={`https://${profile?.website}`}
              target="_blank"
              rel="noreferrer"
              className="text-red-700 underline ml-8"
            >
              {profile?.website}
            </a>
          </div>

          {/* ADDRESS */}
          <div className="border-b pb-4">
            <div className="flex items-center gap-3 mb-2">
              <MapPin className="w-5 h-5 text-red-700" />
              <h4 className="text-sm font-semibold text-gray-500">Address</h4>
            </div>
            <p className="ml-8 text-gray-900">{profile?.location?.address}</p>
          </div>

          {/* ABOUT */}
          <div>
            <div className="flex items-center gap-3 mb-2">
              <Building2 className="w-5 h-5 text-red-700" />
              <h4 className="text-sm font-semibold text-gray-500">About Company</h4>
            </div>
            <p className="ml-8 text-gray-700 leading-relaxed">{profile?.about}</p>
          </div>
        </div>
    );
};