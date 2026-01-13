// src/components/profile/ProfileSidebar.tsx
import type { EditField } from "../../../../../type/profile";

type Props = {
  applicationsCount: number;
  phone: string;
  location: string;
  onEdit: (field: EditField) => void;
};

const ProfileSidebar = ({
  applicationsCount,
  phone,
  location,
  onEdit,
}: Props) => {
  const hasPhone = phone && phone !== "Add your phone number";
  const hasLocation = location && location !== "";

  return (
    <aside className="w-full max-w-xs space-y-4">
      {/* Applications */}
      <div className="rounded-3xl border border-gray-200 bg-white px-5 py-4">
        <h3 className="text-sm font-semibold text-gray-900">Applications</h3>
        <p className="mt-2 text-2xl font-bold text-gray-900">
          {applicationsCount}
        </p>
        <p className="mt-1 text-xs text-gray-500">
          Total applications submitted
        </p>
      </div>

      {/* Contact */}
      <div className="rounded-3xl border border-gray-200 bg-white px-5 py-4">
        <div className="mb-2 flex items-center justify-between">
          <h3 className="text-sm font-semibold text-gray-900">Contact</h3>
          <button
            type="button"
            onClick={() => onEdit("phone")}
            className="text-xs font-medium text-white px-3 py-1 rounded-full"
            style={{ backgroundColor: "#991b1b" }}
          >
            Edit
          </button>
        </div>
        <p className="text-xs text-gray-600">
          Phone: {hasPhone ? phone : "Add your phone number"}
        </p>
        <button
          type="button"
          onClick={() => onEdit("location")}
          className="mt-2 text-xs font-medium text-991b1b hover:underline"
        >
          {hasLocation ? "Update location" : "Add location"}
        </button>
      </div>
    </aside>
  );
};

export default ProfileSidebar;
