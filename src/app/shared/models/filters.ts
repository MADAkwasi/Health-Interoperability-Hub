export interface FilterOption {
  id: string;
  label: string;
  expanded?: boolean;
  children?: FilterOption[];
}
