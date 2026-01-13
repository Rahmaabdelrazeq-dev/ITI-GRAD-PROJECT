import { useState } from "react";
import { ChevronDown, X } from "lucide-react";

export interface FilterItem {
  name: string;
  value: string | number | null;
}

interface GenericFilterProps {
  label: string;
  items: FilterItem[];
  value: string | number | null;
  onChange: (val: string | number | null) => void;
}

export default function GenericFilter({
  label,
  items,
  value,
  onChange,
}: GenericFilterProps) {
  const [open, setOpen] = useState(false);
  const selectedItem = items.find((i) => i.value === value);
  const display = selectedItem?.name || label;

  return (
    <div className="relative">
      <button
        onClick={() => setOpen(!open)}
        className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition ${
          value
            ? "bg-red-900 text-white hover:bg-red-800"
            : "bg-gray-100 text-gray-700 hover:bg-gray-200"
        }`}
      >
        {display}
        {value ? (
          <X
            className="w-4 h-4"
            onClick={(e) => {
              e.stopPropagation();
              onChange(null);
              setOpen(false);
            }}
          />
        ) : (
          <ChevronDown className="w-4 h-4" />
        )}
      </button>

      {open && (
        <div className="absolute top-full left-0 w-32 bg-white rounded-lg shadow-xl border border-gray-200 z-50">
          <div className="py-2 max-h-96 overflow-y-auto">
            {items.map((item) => (
              <button
                key={item.value}
                onClick={() => {
                  onChange(item.value);
                  setOpen(false);
                }}
                className="w-full text-center px-4 py-2.5 text-sm hover:bg-gray-50 flex justify-center"
              >
                {item.name}
              </button>
            ))}
          </div>
        </div>
      )}

      {open && (
        <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} />
      )}
    </div>
  );
}
