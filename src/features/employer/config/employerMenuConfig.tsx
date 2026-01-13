import {
  Building2,
  Users,
  UserSearch,
  BarChart3,
  SquarePlus,
} from "lucide-react";
import type { MenuItem } from "../../../type/menu-item";

export const employerMenuItems: MenuItem[] = [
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
  {
    label: "Jobs",
    icon: <Building2 size={20} />,
    href: "/employerlayout/jobs",
  },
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
];
