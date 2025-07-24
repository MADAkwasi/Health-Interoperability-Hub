import { DashboardNavigation } from '@shared/models/dashboard';
import {
  Calendar,
  ClipboardCheck,
  Files,
  Home,
  LogOut,
  MessageCircle,
  ReceiptText,
  Search,
  Settings,
  Upload,
  User,
  Users,
} from 'lucide-angular';

export const adminDashboardNavigation: DashboardNavigation[] = [
  {
    label: 'Dashboard',
    icon: Home,
    route: '/admin',
  },
  {
    label: 'Audtit Logs',
    icon: ReceiptText,
    route: '/admin/logs',
  },
  {
    label: 'User Management',
    icon: Users,
    route: '/admin/users',
  },
  {
    label: 'System Settings',
    icon: Settings,
    route: '/admin/settings',
  },
  {
    label: 'Compliance',
    icon: ClipboardCheck,
    route: '/admin/compliance',
  },
];

export const providerDashboardNavigation: DashboardNavigation[] = [
  {
    label: 'Dashboard',
    icon: Home,
    route: '/provider',
  },
  {
    label: 'Patients',
    icon: Search,
    route: '/provider/patients',
  },
  {
    label: 'Settings',
    icon: Settings,
    route: '/provider/settings',
  },
];

export const patientHelpSupportNavigation: DashboardNavigation[] = [
  {
    label: 'Getting Started',
    icon: LogOut,
    route: '',
  },
  {
    label: 'Records',
    icon: Files,
    route: '',
  },
  {
    label: 'Sharing',
    icon: Upload,
    route: '',
  },
  {
    label: 'Appointments',
    icon: Calendar,
    route: '',
  },
  {
    label: 'Account',
    icon: User,
    route: '',
  },
  {
    label: 'Chat',
    icon: MessageCircle,
    route: '',
  },
];

export const providerHelpSupportNavigation: DashboardNavigation[] = [
  {
    label: 'Getting Started',
    icon: LogOut,
    route: '',
  },
  {
    label: 'Patients',
    icon: Files,
    route: '',
  },
  {
    label: 'Account',
    icon: User,
    route: '',
  },
];
