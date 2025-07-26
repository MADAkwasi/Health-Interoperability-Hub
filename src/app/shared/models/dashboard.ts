import { LucideIconData } from 'lucide-angular';

export interface DashboardNavigation {
  label: string;
  icon?: LucideIconData;
  route?: string;
  fragment?: string;
  children?: DashboardNavigation[];
}
