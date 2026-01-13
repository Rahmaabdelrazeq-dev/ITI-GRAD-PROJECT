import { useState } from "react";
import { ChevronDown, X, Sparkles } from "lucide-react";
import { useFilterOptions } from "../../../hooks/job/useFilterOptions";
import type { ActiveFilters } from "../../../../../type/component/filter";
import type { Props } from "../../../../../type/component/filter";

export default function HorizontalFilters({
  activeFilters,
  onFilterChange,
  onClearAll,
  isAiVibes,
  onAiVibesToggle,
}: Props) {
  const { data: opts } = useFilterOptions();
  const [openKey, setOpenKey] = useState<keyof ActiveFilters | null>(null);

  if (!opts) return null;

  const filters = [
    {
      key: "experience" as const,
      label: "Experience Level",
      items: opts.experience_levels,
    },
    { key: "type" as const, label: "Job Type", items: opts.types },
    {
      key: "work_place" as const,
      label: "Work Place",
      items: opts.work_places,
    },
  ];

  return (
    <div className="border-b md:ms-20 border-gray-200 bg-white">
      <div className="max-w-7xl mx-auto px-6 py-3 relative">
        <div className="flex items-center gap-4 flex-wrap">
          <button
            onClick={onAiVibesToggle}
            className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition ${
              isAiVibes
                ? "bg-gray-900 text-white hover:bg-gray-800"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            <Sparkles className="w-4 h-4" />
            <span>For You</span>
          </button>

          {!isAiVibes && (
            <>
              {filters.map(({ key, label, items }) => {
                const selected = activeFilters[key];
                const selectedItem = items.find((i) => i.value === selected);
                const display = selectedItem?.name || label;

                return (
                  <div key={key} className="relative">
                    <button
                      onClick={() => setOpenKey(openKey === key ? null : key)}
                      className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition ${
                        selected
                          ? "bg-gray-900 text-white hover:bg-gray-800"
                          : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                      }`}
                    >
                      {display}
                      {selected ? (
                        <X
                          className="w-4 h-4"
                          onClick={(e) => {
                            e.stopPropagation();
                            onFilterChange(key, null);
                            setOpenKey(null);
                          }}
                        />
                      ) : (
                        <ChevronDown className="w-4 h-4" />
                      )}
                    </button>

                    {openKey === key && (
                      <div className="absolute top-full mt-2 left-0 w-64 bg-white rounded-lg shadow-xl border border-gray-200 z-50">
                        <div className="py-2 max-h-96 overflow-y-auto">
                          {items.map((item) => (
                            <button
                              key={item.value}
                              onClick={() => {
                                onFilterChange(key, item.value);
                                setOpenKey(null);
                              }}
                              className="w-full text-center px-4 py-2.5 text-sm hover:bg-gray-50 flex justify-center"
                            >
                              <span>{item.name}</span>
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}

              {Object.keys(activeFilters).length > 0 && (
                <>
                  <div className="h-6 w-px bg-gray-300" />
                  <button
                    onClick={onClearAll}
                    className="text-sm font-medium text-red-600 hover:text-red-700"
                  >
                    Clear all
                  </button>
                </>
              )}
            </>
          )}
        </div>

        {openKey && (
          <div
            className="fixed inset-0 z-40"
            onClick={() => setOpenKey(null)}
          />
        )}
      </div>
    </div>
  );
}
