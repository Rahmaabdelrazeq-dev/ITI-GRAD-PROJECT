export type SearchData = {
  jobQuery: string;
  location: string;
};

export type UseDebouncedSearchProps = {
  onSearch: (data: SearchData) => void;
  debounceTime?: number;
};
