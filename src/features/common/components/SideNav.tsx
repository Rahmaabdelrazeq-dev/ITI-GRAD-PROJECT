import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { useDrawer } from "../hooks/useDrawer";
import LogoutButton from "./Logout";

export const SideNav = ({
  menuItems,
  brandColor = "red-900",
  brandName = "Menu",
}: SideNavProps) => {
  const { state, setState } = useDrawer();
  const location = useLocation();

  // Extract color values for dynamic classes
  const bgColor = `bg-${brandColor}`;
  const hoverColor = `hover:bg-${brandColor.replace("900", "950")}`;
  const activeColor = `bg-${brandColor.replace("900", "950")}`;

  return (
    <>
      {/* DESKTOP: Vertical Sidebar */}
      <div
        className={`hidden md:flex h-screen ${bgColor} text-white flex-col 
        fixed z-50
        ${state ? "w-60" : "w-11"}`}
      >
        {/* Header */}
        <div className="flex items-center gap-3 p-2">
          <button
            onClick={() => setState(!state)}
            className={`text-white ${hoverColor} p-1 rounded-lg transition-colors`}
            aria-label={state ? "Close menu" : "Open menu"}
          >
            {state ? <X size={22} /> : <Menu size={22} />}
          </button>

          {state && <h1 className="text-xl font-bold">{brandName}</h1>}
        </div>

        {/* Menu */}
        <nav className="mt-4 space-y-1 flex-1 overflow-y-auto">
          <ul>
            {menuItems.map((item, i) => {
              const isActive = location.pathname === item.href;
              return (
                <li
                  key={i}
                  className={`p-2 m-1 rounded-xl transition-colors ${
                    isActive ? activeColor : hoverColor
                  }`}
                >
                  <Link to={item.href} className="flex items-center gap-4">
                    <span className="shrink-0">{item.icon}</span>
                    {state && <span className="text-sm">{item.label}</span>}
                  </Link>
                </li>
              );
            })}
            <li
              className={`p-2 m-1 rounded-xl transition-colors ${hoverColor}`}
            >
              {" "}
              <LogoutButton
                className="w-full text-left"
                label={state ? "Logout" : ""}
              />
            </li>
          </ul>
        </nav>
      </div>

      {/* MOBILE: Horizontal Navbar (hidden on desktop) */}
      <nav className={`md:hidden ${bgColor} text-white shadow-lg w-full`}>
        <div className="px-4 py-3">
          <div className="flex items-center justify-between">
            {/* Brand Name */}
            <h1 className="text-xl font-bold">{brandName}</h1>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setState(!state)}
              className={`${hoverColor} p-2 rounded-lg transition-colors`}
              aria-label={state ? "Close menu" : "Open menu"}
            >
              {state ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Mobile Dropdown Menu */}
          {state && (
            <div className="border-t border-white border-opacity-20 mt-3">
              <div className="py-2">
                {menuItems.map((item, i) => {
                  const isActive = location.pathname === item.href;
                  return (
                    <Link
                      key={i}
                      to={item.href}
                      onClick={() => setState(false)}
                      className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors mb-1 ${
                        isActive ? activeColor : hoverColor
                      }`}
                    >
                      <span className="shrink-0">{item.icon}</span>
                      <span className="text-sm font-medium">{item.label}</span>
                    </Link>
                  );
                })}
                <div
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors mb-1 ${hoverColor}`}
                >
                  <LogoutButton />
                </div>
              </div>
            </div>
          )}
        </div>
      </nav>
    </>
  );
};
