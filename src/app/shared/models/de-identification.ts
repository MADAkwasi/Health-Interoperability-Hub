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
  patientNames: DeidentificationOptions;
  patientIds: DeidentificationOptions;
  datesOfBirth: DateDeidentificationOptions;
  addresses: AddressDeidentificationOptions;
  contactInfo: DeidentificationOptions;
  socialSecurityNumbers: DeidentificationOptions;
}

export interface DeidentificationOptions {
  removeCompletely: boolean;
  maskCompletely: boolean;
  replaceWithGenericIdentifiers: boolean;
}

export interface DateDeidentificationOptions {
  removeCompletely: boolean;
  showOnlyYear: boolean;
  changeToRange: boolean;
}

export interface AddressDeidentificationOptions {
  removeCompletely: boolean;
  generalizeToLargerRegions: boolean;
  maskCompletely: boolean;
}

export interface ComplianceSettings {
  id: number;
  deidentificationConfig: DeidentificationConfig;
  createdAt: string;
  lastUpdated: string;
  version: number;
}
