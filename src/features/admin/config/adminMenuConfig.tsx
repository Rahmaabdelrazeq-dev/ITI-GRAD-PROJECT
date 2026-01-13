import {
  LayoutDashboard,
  Briefcase,
  Users,
  ShieldCheck,
  ShieldUser,
  UserLock,
  UserRoundCog,
  Database,
  UsersRound,
} from "lucide-react";
import type { MenuItem } from "../../../type/menu-item";
export const adminMenuItems: MenuItem[] = [
  {
    label: "Dashboard & Logs",
    icon: <LayoutDashboard size={20} />,
    href: "/adminlayout/dashboard",
  },
  {
    label: "Jobs",
    icon: <Briefcase size={20} />,
    href: "/adminlayout/jobs",
  },
  {
    label: "Users",
    icon: <Users size={20} />,
    href: "/adminlayout/users",
  },
  {
    label: "Employers",
    icon: <UsersRound size={20} />,
    href: "/adminlayout/employers",
  },
  {
    label: "Roles",
    icon: <ShieldCheck size={20} />,
    href: "/adminlayout/roles",
  },
  {
    label: "Permissions",
    icon: <UserLock size={20} />,
    href: "/adminlayout/permission",
  },
  {
    label: "Roles Permissions",
    icon: <UserRoundCog size={20} />,
    href: "/adminlayout/rolesPermission",
  },
  {
    label: "User Access",
    icon: <ShieldUser size={20} />,
    href: "/adminlayout/userAccess",
  },
  {
    label: "Master Data",
    icon: <Database size={20} />,
    href: "/adminlayout/master-data",
  },
];
