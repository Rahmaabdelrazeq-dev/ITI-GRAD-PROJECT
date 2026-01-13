import { Link, useLocation } from "react-router-dom";
import {
  Home,
  Users,
  UserSearch,
  BarChart3,
  Menu,
  SquarePlus,
  X,
  User,
} from "lucide-react";
import { useDrawer } from "../hooks/layout/useDrawer";

export const SideNav = () => {
  const { state, setState } = useDrawer();

  const location = useLocation();

  const menu = [
    {
      label: "Analytics",
      icon: <BarChart3 size={20} />,
      href: "/employerlayout/stats",
    },
    {
      label: "Create New",
      icon: <SquarePlus size={20} />,
      href: "/employerlayout/createnew",
    },
    { label: "Jobs", icon: <Home size={20} />, href: "/employerlayout/jobs" },
    {
      label: "Smart Sourcing",
      icon: <UserSearch size={20} />,
      href: "/employerlayout/smart",
    },
    {
      label: "Candidates",
      icon: <Users size={20} />,
      href: "/employerlayout/candidate",
    },
    {
      label: "Profile",
      icon: <User size={20} />,
      href: "/employerlayout/profile",
    },
  ];

  return (
    <div
      className={`h-screen bg-red-900  text-white flex flex-col 
      ${state ? "w-60" : "w-11"} fixed`}
    >
      {/* Header */}
      <div className="flex items-center gap-3 p-2">
        <button
          onClick={() => setState(!state)}
          className="text-white hover:bg-red-950 p-1 rounded-lg"
        >
          {state ? <X size={22} /> : <Menu size={22} />}
        </button>

        {state && <h1 className="text-xl font-bold">Close</h1>}
      </div>

      {/* Menu */}
      <ul className="mt-4 space-y-1">
        {menu.map((item, i) => {
          const isActive = location.pathname === item.href;
          return (
            <li
              key={i}
              className={`p-2 m-1 rounded-xl transition ${
                isActive ? "bg-red-950" : "hover:bg-red-950"
              }`}
            >
              <Link to={item.href} className="flex items-center gap-4">
                <span>{item.icon}</span>
                {state && <span className="text-sm">{item.label}</span>}
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
};
