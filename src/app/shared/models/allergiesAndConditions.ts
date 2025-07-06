export type ModalAction = 'EDIT' | 'DELETE' | 'ADD';
export type ItemType = 'ALLERGY' | 'CONDITION';
export type AllergyOrCondition = Allergy | Condition;
export function isAllergy(item: AllergyOrCondition): item is Allergy {
  return 'substance' in item;
}

export function isCondition(item: AllergyOrCondition): item is Condition {
  return 'conditionName' in item;
}

export interface DisplayBadge {
  id: string;
  name: string;
  original: Allergy | Condition;
}

export interface AllergiesResponse {
  success: true;
  message: string;
  data: Allergy[];
  timestamp: Date;
}

export interface Allergy {
  id?: string;
  patientId?: string;
  substance: string;
  reaction?: string;
  severity?: string;
}

export interface ConditionsResponse {
  success: true;
  message: string;
  data: Condition[];
  timestamp: Date;
}

export interface Condition {
  id?: string;
  patientId?: string;
  conditionName: string;
  description?: string;
  severity?: string;
  treatmentPlan?: string;
  diagnosisDate?: string;
  notes?: string;
}
