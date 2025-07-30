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

export interface DeIdentificationResponse {
  id: number;
  deidentificationConfig: DeidentificationConfig;
  createdAt: string;
  lastUpdated: string;
  version: number;
}

export interface DeidentificationConfig {
  patientNames: NameDeidentificationOptions;
  datesOfBirth: DateDeidentificationOptions;
  deathDates: DateDeidentificationOptions;
  age: AgeDeidentificationOptions;
  diagnoses: DiagnosisDeidentificationOptions;
  geographicData: GeographicDeidentificationOptions;
  insurance: SimpleDeidentificationOptions;
  provider: SimpleDeidentificationOptions;
}

export interface NameDeidentificationOptions {
  removeCompletely: boolean;
  replaceWithGenericIdentifiers: boolean;
}

export interface DateDeidentificationOptions {
  maskCompletely: boolean;
  showOnlyYear: boolean;
}

export interface AgeDeidentificationOptions {
  changeToRange: boolean;
}

export interface DiagnosisDeidentificationOptions {
  groupIntoBroaderCategories: boolean;
}

export interface GeographicDeidentificationOptions {
  generalizeToLargerRegions: boolean;
}

export interface SimpleDeidentificationOptions {
  removeCompletely: boolean;
}
