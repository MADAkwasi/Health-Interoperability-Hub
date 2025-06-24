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
