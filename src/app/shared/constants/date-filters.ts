import { DropdownItem } from '@shared/models/logs';

export const DATE_FILTER_OPTIONS: DropdownItem[] = [
  { id: 'last24hours', label: 'Last 24 hours' },
  { id: 'last7days', label: 'Last 7 days' },
  { id: 'last30days', label: 'Last 30 days' },
  { id: 'last6months', label: 'Last 6 months' },
  { id: 'lastyear', label: 'Last year' },
];
