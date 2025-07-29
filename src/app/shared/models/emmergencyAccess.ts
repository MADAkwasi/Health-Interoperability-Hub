export interface EmergencyAccess {
  id?: number;
  firstName: string;
  lastName: string;
  role: string;
  gender: string;
  emailAddress: string;
  phoneNumber: string;
  homeAddress: string;
}

export interface EmergencyAccessResponse {
  data: EmergencyAccess[];
  success: boolean;
  message: string;
}
export interface EmergencyAccessSettings {
  emergencyAccessEnabled: boolean;
  includeContactInfo: boolean;
  includeMedicalHistory: boolean;
  includeMedications: boolean;
  includeAllergies: boolean;
}

export interface EmergencyAccessSettingsResponse {
  success: boolean;
  message: string;
  data: EmergencyAccessSettings;
  timestamp: string;
}
