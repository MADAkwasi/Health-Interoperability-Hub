export interface DeidentificationRule {
  category: string;
  rules: {
    field: string;
    actions: string[];
  }[];
}
