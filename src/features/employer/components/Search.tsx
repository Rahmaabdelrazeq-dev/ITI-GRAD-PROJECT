import type { SearchBarDashboardProps } from "../../../type/component/searchbar";

const SearchBarDashboard = ({
  className = "",
  placeHolder,
  value,
  handleChange,
}: SearchBarDashboardProps) => {
  return (
    <div
      className={`md:w-[30vw] w-[50vw] my-8 rounded-lg px-2 py-2 border border-gray-400 bg-white shadow-[0_6px_14px_rgba(15,23,42,0.08)] overflow-hidden  ${className}`}
    >
      <input
        type="text"
        placeholder={placeHolder}
        value={value}
        onChange={handleChange}
        className="flex-1 min-w-0 bg-transparent text-sm text-gray-900 placeholder-gray-400 focus:outline-none"
        aria-label="Job input"
      />
    </div>
  );
};

export default SearchBarDashboard;
