import type { ReactElement } from "react";

export interface BasicInfoTitleProps {
  title: string;
  icon?: ReactElement;
}

export interface BasicInfoDataProps {
  data: string | null;
  className?: string;
  copy?: boolean;
  email?: boolean;
  handleFunction?: () => void;
}

export interface SkillDetails {
  category_id: number;
  id: number;
  name: string;
  slug: string;
}
