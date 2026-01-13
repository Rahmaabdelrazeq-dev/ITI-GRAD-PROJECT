export type ActiveFilters = {
  search?: string;
  city?: string;
  experience?: string;
  type?: string;
  work_place?: string;
  not_seen?: "1";
};

export type FilterOptions = {
  experience_levels: { value: string; name: string; count: number }[];
  types: { value: string; name: string; count: number }[];
  work_places: { value: string; name: string; count: number }[];
};

export type Props = {
  activeFilters: ActiveFilters;
  onFilterChange: (key: keyof ActiveFilters, value: string | null) => void;
  onClearAll: () => void;
  isAiVibes?: boolean;
  onAiVibesToggle?: () => void;
};

export interface FilterItem {
  name: string;
  value: string | number | null;
}

export interface GenericFilterProps {
  label: string;
  items: FilterItem[];
  value: string | number | null;
  onChange: (val: string | number | null) => void;
}
