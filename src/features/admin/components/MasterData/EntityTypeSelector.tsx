import { useState } from "react";
import { ChevronDown } from "lucide-react";
import type { EntityType, EntityTypeSelectorProps } from "../../../../type/admin/master-data";


export const EntityTypeSelector = ({
  entityType,
  onEntityTypeChange,
}: EntityTypeSelectorProps) => {
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const handleSelect = (type: EntityType) => {
    onEntityTypeChange(type);
    setDropdownOpen(false);
  };

  return (
    <div className="relative">
      <button
        onClick={() => setDropdownOpen(!dropdownOpen)}
        className="flex items-center gap-2 px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300 transition"
      >
        <span className="font-medium capitalize">{entityType}</span>
        <ChevronDown size={18} />
      </button>
      {dropdownOpen && (
        <div className="absolute top-full mt-1 bg-white border border-gray-300 rounded-lg shadow-lg z-10">
          <button
            onClick={() => handleSelect("category")}
            className={`block w-full text-left px-4 py-2 hover:bg-gray-100 ${
              entityType === "category" ? "bg-gray-100 font-semibold" : ""
            }`}
          >
            Category
          </button>
          <button
            onClick={() => handleSelect("skill")}
            className={`block w-full text-left px-4 py-2 hover:bg-gray-100 ${
              entityType === "skill" ? "bg-gray-100 font-semibold" : ""
            }`}
          >
            Skill
          </button>
          <button
            onClick={() => handleSelect("country")}
            className={`block w-full text-left px-4 py-2 hover:bg-gray-100 ${
              entityType === "country" ? "bg-gray-100 font-semibold" : ""
            }`}
          >
            Country
          </button>
          <button
            onClick={() => handleSelect("city")}
            className={`block w-full text-left px-4 py-2 hover:bg-gray-100 ${
              entityType === "city" ? "bg-gray-100 font-semibold" : ""
            }`}
          >
            City
          </button>
        </div>
      )}
    </div>
  );
};
