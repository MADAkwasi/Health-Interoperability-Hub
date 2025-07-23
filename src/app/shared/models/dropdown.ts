export interface DropdownItem {
  id: string | boolean;
  label: string;
  url?: string;
}

export interface SortGroup {
  groupLabel: string;
  items: DropdownItem[];
}
