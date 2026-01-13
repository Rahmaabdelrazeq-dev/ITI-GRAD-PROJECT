import { useState, useCallback } from "react";
import type { ChangeEvent, KeyboardEvent } from "react";
import type { SearchBarProps } from "../../../type/component/searchbar";
import { useDebouncedSearch } from "../hooks/useDebouncedSearch";

const SearchBar = ({
  jobPlaceholder = "Expolre new job ...",
  //locationPlaceholder = 'City, state, zip code, or "remote"',
  onSearch,
  className = "",
}: SearchBarProps) => {
  const [jobQuery, setJobQuery] = useState("");
  const [location, setLocation] = useState("");

  const { triggerSearch, immediateSearch } = useDebouncedSearch({
    onSearch: (data) => onSearch?.(data),
    debounceTime: 1000,
  });

  const handleJobChange = useCallback(
    (e: ChangeEvent<HTMLInputElement>) => {
      const value = e.target.value;
      setJobQuery(value);
      triggerSearch(value, location);
    },
    [location, triggerSearch]
  );

  const handleLocationChange = useCallback(
    (e: ChangeEvent<HTMLInputElement>) => {
      const value = e.target.value;
      setLocation(value);
      triggerSearch(jobQuery, value);
    },
    [jobQuery, triggerSearch]
  );

  const handleKeyDown = useCallback(
    (e: KeyboardEvent<HTMLInputElement>) => {
      if (e.key === "Enter") {
        e.preventDefault();
        immediateSearch(jobQuery, location);
      }
    },
    [jobQuery, location, immediateSearch]
  );

  const handleSubmit = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      immediateSearch(jobQuery, location);
    },
    [jobQuery, location, immediateSearch]
  );

  return (
    <form
      onSubmit={handleSubmit}
      className={`w-full flex justify-center ${className}`}
    >
      <div className="flex items-stretch w-full max-w-6xl rounded-lg border border-gray-400 bg-white shadow-[0_6px_14px_rgba(15,23,42,0.08)] overflow-hidden">
        {/* Job Input */}
        <div className="flex min-w-0 flex-1 items-center gap-3 px-6 py-3.5">
          <input
            type="text"
            placeholder={jobQuery ? "" : jobPlaceholder}
            value={jobQuery}
            onChange={handleJobChange}
            onKeyDown={handleKeyDown}
            className="flex-1 min-w-0 max-w-72 bg-transparent text-sm text-gray-900 placeholder-gray-400 focus:outline-none"
            aria-label="Job input"
          />
        </div>

        <div className="my-3 w-px bg-gray-200" />

        {/* Location Input
        <div className="flex min-w-0 max-w-72 flex-1 items-center gap-3 px-6 py-3.5">
          <input
            type="text"
            placeholder={location ? "" : locationPlaceholder}
            value={location}
            onChange={handleLocationChange}
            onKeyDown={handleKeyDown}
            className="flex-1 min-w-0 bg-transparent text-sm text-gray-900 placeholder-gray-400 focus:outline-none"
            aria-label="Location input"
          />
        </div> */}

        <button
          type="submit"
          className="flex items-center justify-center w-32 bg-linear-to-r bg-red-800 text-white text-sm font-semibold whitespace-nowrap hover:bg-red-900 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-1 focus:ring-offset-white"
          aria-label="Find jobs"
        >
          Find jobs
        </button>
      </div>
    </form>
  );
};

export default SearchBar;
