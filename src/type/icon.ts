import type { ComponentType, SVGProps } from 'react';

type IconComponent = ComponentType<SVGProps<SVGSVGElement>>;

export interface IconConfig {
  /** Background and text color classes */
  bg: string;
  
  /** The icon component */
  icon: IconComponent;
  
  /** Optional additional props for the icon */
  iconProps?: Omit<SVGProps<SVGSVGElement>, 'size'> & { size?: number };
  
  /** Size of the icon in pixels */
  iconSize?: number;
}

export type ActionIconType = 
  | 'login' 
  | 'created_job' 
  | 'updated_job' 
  | 'registered' 
  | 'applied' 
  | string; // Allow for custom actions
