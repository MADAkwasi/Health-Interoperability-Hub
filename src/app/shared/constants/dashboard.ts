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
    children: [
      { label: 'About HealthZip', route: '' },
      { label: 'Authentications', route: '' },
    ],
  },
  {
    label: 'Records',
    icon: Files,
    children: [
      { label: 'View Lab Result', route: '' },
      { label: 'View Medication', route: '' },
      { label: 'View Visit History', route: '' },
    ],
  },
  {
    label: 'Sharing',
    icon: Upload,
    children: [
      { label: 'Manage Consent', route: '' },
      { label: 'Sharing History', route: '' },
      { label: 'Emergency Contact', route: '' },
    ],
  },
  {
    label: 'Appointments',
    icon: Calendar,
    children: [{ label: 'View Appointments', route: '' }],
  },
  {
    label: 'Account',
    icon: User,
    children: [
      { label: 'Viewing Profile', route: '' },
      { label: 'Access Security', route: '' },
      { label: 'Preferences', route: '' },
    ],
  },
  {
    label: 'Chat',
    icon: MessageCircle,
    children: [{ label: 'View Chats', route: '' }],
  },
];

export const providerHelpSupportNavigation: DashboardNavigation[] = [
  {
    label: 'Getting Started',
    icon: LogOut,
    children: [
      { label: 'About HealthZip', route: '' },
      { label: 'Authentications', route: '' },
    ],
  },
  {
    label: 'Patients',
    icon: Files,
    children: [
      { label: 'Viewing Patients Details', route: '' },
      { label: 'Messaging Patients', route: '' },
    ],
  },
  {
    label: 'Account',
    icon: User,
    children: [
      { label: 'Viewing Profile', route: '' },
      { label: 'Access Security', route: '' },
      { label: 'Preferences', route: '' },
    ],
  },
];
