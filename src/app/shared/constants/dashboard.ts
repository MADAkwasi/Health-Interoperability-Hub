import { DashboardNavigation } from '@shared/models/dashboard';
import {
  Calendar,
  CircleHelp,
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
    label: 'Support & Feedbacks',
    icon: CircleHelp,
    route: '/admin/support-n-feedbacks',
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
      { label: 'About HealthZip', route: '/help/getting-started', fragment: 'about-started' },
      { label: 'Authentications', route: '/help/getting-started', fragment: 'authentications' },
    ],
  },
  {
    label: 'Records',
    icon: Files,
    children: [
      { label: 'View Lab Result', route: '/help/records', fragment: '' },
      { label: 'View Medication', route: '/help/records', fragment: '' },
      { label: 'View Visit History', route: '/help/records', fragment: '' },
    ],
  },
  {
    label: 'Sharing',
    icon: Upload,
    children: [
      { label: 'Manage Consent', route: '/help/sharing', fragment: 'consent' },
      { label: 'Sharing History', route: '/help/sharing', fragment: 'history' },
      { label: 'Emergency Contact', route: '/help/sharing', fragment: 'contact' },
    ],
  },
  {
    label: 'Appointments',
    icon: Calendar,
    children: [{ label: 'View Appointments', route: '/help/appointments', fragment: 'index' }],
  },
  {
    label: 'Account',
    icon: User,
    children: [
      { label: 'Viewing Profile', route: '/help/account', fragment: 'notification-preferences' },
      { label: 'Access Security', route: '/help/account', fragment: 'security-settings' },
      { label: 'Preferences', route: '/help/account', fragment: 'profile-management' },
    ],
  },
  {
    label: 'Chat',
    icon: MessageCircle,
    children: [{ label: 'View Chats', route: '/help/chat', fragment: 'index' }],
  },
];

export const providerHelpSupportNavigation: DashboardNavigation[] = [
  {
    label: 'Getting Started',
    icon: LogOut,
    children: [
      { label: 'About HealthZip', route: '/help/getting-started', fragment: 'about-started' },
      { label: 'Authentications', route: '/help/getting-started', fragment: 'authentications' },
    ],
  },
  {
    label: 'Patients',
    icon: Files,
    children: [
      {
        label: 'Viewing Patients Details',
        route: '/help/patients',
        fragment: 'patient-information',
      },
      { label: 'Messaging Patients', route: '/help/patients', fragment: 'secure-messaging' },
    ],
  },
  {
    label: 'Account',
    icon: User,
    children: [
      { label: 'Viewing Profile', route: '/help/account', fragment: 'notification-preferences' },
      { label: 'Access Security', route: '/help/account', fragment: 'security-settings' },
      { label: 'Preferences', route: '/help/account', fragment: 'profile-management' },
    ],
  },
];
