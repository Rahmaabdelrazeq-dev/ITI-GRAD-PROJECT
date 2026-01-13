import { useCallback, useMemo } from "react";
import { debounce } from "../../../utils/debounce";
import type { UseDebouncedSearchProps } from "../../../type/component/search";

export function useDebouncedSearch({
  onSearch,
  debounceTime = 3000,
}: UseDebouncedSearchProps) {
  const search = useCallback(
    (jobQuery: string, location: string) => {
      onSearch({
        jobQuery: jobQuery.trim(),
        location: location.trim(),
      });
    },
    [onSearch]
  );

  const debouncedSearch = useMemo(
    () => debounce<typeof search>(search, debounceTime),
    [search, debounceTime]
  );

  const triggerSearch = useCallback(
    (jobQuery: string, location: string) => {
      debouncedSearch(jobQuery, location);
    },
    [debouncedSearch]
  );

  const immediateSearch = useCallback(
    (jobQuery: string, location: string) => {
      debouncedSearch.cancel();
      search(jobQuery, location);
    },
    [debouncedSearch, search]
  );

  return {
    triggerSearch,
    immediateSearch,
    cancel: debouncedSearch.cancel,
  };
}
