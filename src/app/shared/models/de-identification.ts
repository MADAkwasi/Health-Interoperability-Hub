export interface DeidentificationAction {
  label: string;
  formControlName: string;
}

export interface DeidentificationRule {
  field: string;
  actions: DeidentificationAction[];
}

export interface DeidentificationCategory {
  category: string;
  rules: DeidentificationRule[];
}
