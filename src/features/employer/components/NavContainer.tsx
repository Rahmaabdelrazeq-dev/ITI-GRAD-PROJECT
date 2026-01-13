import type { NavContainerProps } from "../../../type/component/navContainer";

const NavContainer = ({ title, children }: NavContainerProps) => {
  return (
    <div className="notification-dropdown absolute right-0 mt-2 w-80 bg-white rounded-xl shadow-2xl border border-gray-200 max-h-100 overflow-hidden z-50">
      <div className="flex justify-between items-center p-4 border-b border-gray-200 bg-white">
        <span className="font-semibold text-gray-800 text-base">{title}</span>
      </div>

      <div className="overflow-y-auto max-h-80">{children}</div>
    </div>
  );
};

export default NavContainer;
