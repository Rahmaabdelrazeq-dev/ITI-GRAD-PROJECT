import { Key, Briefcase, Pencil, User, FileText, Pin } from 'lucide-react';
import type { ActionIconType, IconConfig } from '../type/icon';

export const getActionIcon = (action: ActionIconType): IconConfig => {
  const iconMap: Record<string, IconConfig> = {
    login: { 
      bg: "bg-blue-100 text-blue-600", 
      icon: Key,
      iconSize: 16
    },
    created_job: { 
      bg: "bg-green-100 text-green-600", 
      icon: Briefcase,
      iconSize: 16
    },
    updated_job: { 
      bg: "bg-yellow-100 text-yellow-600", 
      icon: Pencil,
      iconSize: 16
    },
    registered: { 
      bg: "bg-purple-100 text-purple-600", 
      icon: User,
      iconSize: 16
    },
    applied: { 
      bg: "bg-indigo-100 text-indigo-600", 
      icon: FileText,
      iconSize: 16
    },
    default: { 
      bg: "bg-gray-100 text-gray-600", 
      icon: Pin,
      iconSize: 16
    },
  };

  return iconMap[action] ?? iconMap.default;
};
