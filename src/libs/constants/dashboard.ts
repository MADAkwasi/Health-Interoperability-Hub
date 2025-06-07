import { DashboardNavigation } from '@libs/models/dashboard';
import { ClipboardCheck, Home, ReceiptText, Search, Settings, Users } from 'lucide-angular';

export const adminDashboardNavigation: DashboardNavigation[] = [
  {
    label: 'Dashboard',
    icon: Home,
    route: '/',
  },
  {
    label: 'Audtit Logs',
    icon: ReceiptText,
    route: 'logs',
  },
  {
    label: 'User Management',
    icon: Users,
    route: 'user-management',
  },
  {
    label: 'System Settings',
    icon: Settings,
    route: 'system-settings',
  },
  {
    label: 'Compliance',
    icon: ClipboardCheck,
    route: 'compliance',
  },
];

export const providerDashboardNavigation: DashboardNavigation[] = [
  {
    label: 'Dashboard',
    icon: Home,
    route: '/',
  },
  {
    label: 'Patients Search',
    icon: Search,
    route: 'patients',
  },
  {
    label: 'Settings',
    icon: Settings,
    route: 'settings',
  },
];
