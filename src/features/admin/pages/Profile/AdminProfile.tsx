import { Mail } from "lucide-react";
import { useAdminProfile } from "../../hooks/useAdminProfile";
import Title from "../../../common/components/Title";

export const AdminProfilePage: React.FC = () => {
  const { data, isPending } = useAdminProfile();

  if (isPending) {
    return <div>Loading...</div>;
  }

  const profile = data?.user;

  return (
    <div className="bg-white rounded-2xl shadow-lg p-8 mb-6">
      <Title title="Profile" />

      <div className="flex items-start gap-6">
        {/* AVATAR */}
        <div className="shrink-0">
          <div className="w-24 h-24 bg-linear-to-br from-red-700 to-red-900 
               rounded-full flex items-center justify-center shadow-lg">
            <span className="text-4xl font-bold text-white">
              {profile?.name?.[0]?.toUpperCase() || "A"}
            </span>
          </div>
        </div>

        {/* INFO */}
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-4">
            <h2 className="text-2xl font-bold text-gray-900">
              {profile?.name}
            </h2>
            <span className="px-3 py-1 bg-gray-100 text-gray-600 text-sm rounded-full">
              ID: {profile?.id}
            </span>
          </div>

          <div className="space-y-3">
            <div className="flex items-center gap-2 text-gray-600">
              <Mail className="w-5 h-5 text-red-700" />
              <span className="font-medium">Email:</span>
              <span>{profile?.email}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
