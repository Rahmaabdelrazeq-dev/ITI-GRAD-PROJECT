export interface MenuItem {
  label: string;
  icon: ReactNode;
  href?: string;
  children?: MenuItem[];
}
