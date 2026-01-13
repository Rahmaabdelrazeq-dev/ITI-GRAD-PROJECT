export interface SearchBarData {
  jobQuery: string;
  location: string;
}

export interface SearchBarProps {
  jobPlaceholder?: string;
  locationPlaceholder?: string;
  onSearch?: (data: SearchBarData) => void;
  className?: string;
  onChange?: (value: string) => void;
}

export interface SearchBarDashboardProps {
  className?: string;
  placeHolder: string;
  value: string;
  handleChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}
