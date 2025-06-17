export interface DropdownItem {
  id: string;
  label: string;
}

export interface SortGroup {
  groupLabel: string;
  items: DropdownItem[];
}
