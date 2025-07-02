/* eslint-disable no-unused-vars */
export interface Patient {
  id: string;
  firstName: string;
  lastName: string;
  dateOfBirth: string;
  phoneNumber: string;
  gender: string;
  email: string;
  address: string;
  emergencyContact: EmergencyContact;
  insurance: Insurance;
  medicalInfo: MedicalInfo;
  allergies: string[];
  conditions: string[];
  visits?: Visit[];
}

export interface EmergencyContact {
  name: string;
  phoneNumber: string;
}

export interface Insurance {
  provider: string;
  number: string;
}

export interface MedicalInfo {
  physician: string;
  bloodType: string;
  height: number;
  weight: number;
}

export interface Visit {
  date: string;
  type: 'Check-up' | 'Follow-up' | 'Acute Visit';
  doctor: string;
  visitNotes: string;
}

export interface PatientResponse {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  dateOfBirth: string;
  hasConsent: boolean;
}

export interface PaginatedPatientResponse {
  content: PatientResponse[];
  page: number;
  size: number;
  totalElements: number;
  totalPages: number;
  last: boolean;
}

export interface ConsentResponse {
  success: boolean;
  message: string;
  data: ConsentData;
  timestamp: string;
}

export interface ConsentData {
  id: number;
  patientId: string;
  providerId: string;
  consentGiven: boolean;
  consentedOn: string;
  status: ConsentStatus;
  updatedBy: string;
}

export enum ConsentStatus {
  GRANTED = 'GRANTED',
  REVOKED = 'REVOKED',
  PENDING = 'PENDING',
}
