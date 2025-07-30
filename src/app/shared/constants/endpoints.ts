import { AppointmentStatus } from '@shared/models/appointments';

export const endpoints = {
  auth: {
    login: 'auth/login',
    initaitePasswordReset: (email: string) => `auth/password/reset/initiate?email=${email}`,
    verificationCodeResend: (email: string) => `auth/password/reset/resend?email=${email}`,
    verifyCode: (token: string) => `auth/password/reset/verify-token?token=${token}`,
    setPassword: 'auth/password/set', // NOSONAR
    refresh: 'auth/refresh-token',
    signout: 'auth/signout',
    verifyMfa: 'auth/login/verify-2fa',
  },
  appointments: {
    getAppointments: (query: string) => `patients/visits/patient${query}`,
    deleteAppointment: (id: string) => `patients/visits/${id}`,
    updateAppointment: (id: string, status: AppointmentStatus) =>
      `patients/visits/${id}/status?status=${status}`,
  },
  admin: {
    handleComplianceSettings: 'patients/admin/compliance-settings',
    handleDeIdentificationSettings: 'patients/admin/deidentification-settings',
    handleAuthenticationPolicies: 'auth/admin/auth-policy',
  },
  user: {
    getInfo: 'auth/users/me/profile',
    updatePassword: 'auth/users/me/password', // NOSONAR
    updateUserInfo: 'auth/users/me',
    updateTwoFactor: 'auth/users/me/two-factor',
    registerUser: 'auth/users/register',
    handleUser: (id: number) => `auth/users/${id}`,
    handleStatus: (id: number) => `auth/users/${id}/set-status`,
    getUsers: (query: string) => `auth/users${query}`,
    getPatientAndProviders: (query: string) => `auth/users/patients-providers${query}`,
  },
  roles: {
    handleRoles: 'auth/admin/roles',
    getPermissions: 'auth/admin/permissions',
    handleRole: (id: number) => `auth/admin/roles/${id}`,
  },
  notification: {
    getUserPreferences: 'notifications/preferences/me',
    updateUserPreferences: 'notifications/preferences',
  },
  patients: {
    getAll: (
      query?: string,
      page?: number,
      size?: number,
      ageRange?: string,
      gender?: string,
      lastUpdatedAfter?: string,
    ): string => {
      const params = new URLSearchParams();

      if (query) params.append('query', query);
      if (page !== undefined) params.append('page', page.toString());
      if (size !== undefined) params.append('size', size.toString());
      if (ageRange) params.append('ageRange', ageRange);
      if (gender) params.append('gender', gender);
      if (lastUpdatedAfter) params.append('lastUpdatedAfter', lastUpdatedAfter);

      return `auth/patients?${params.toString()}`;
    },
    querySearch: (query: string) => `auth/patients/search?q=${query}`,
    getById: (id: string) => `patients/${id}/summary`,
    requestAccess: 'patients/consents',
    getConsent: (id: number) => `patients/consents/${id}`,
    handleNotes: 'patients/notes',
    deleteNotes: (id: string) => `patients/notes/${id}`,
    postVisits: 'patients/visits',
    getVisits: 'patients/visits?size=20&sortDir=desc',
    providerGetPatientVisits: (id: string) => `patients/visits/patient/${id}`,
    getPatientVisits: 'patients/visits/patient',
    getUpcomingVisits: 'patients/visits/upcoming/patient',
    getRecentActivities: 'patients/my-recent-activity',
  },
  pages: {
    viewAllPatients: '/provider/patients',
    login: '/login',
    unauthorized: '/unauthorized',
    providerChatRoom: 'provider/patients/messages',
    patients: 'provider/patients',
    logs: 'admin/logs',
    patientChatRoom: 'patient/appointments/message',
    admin: '/admin',
    patient: '/patient',
    provider: '/provider',
    patientRecords: '/patient/records',
    patientAppointments: '/patient/appointments',
    support: '/help/support',
    patientAccountSettings: '/patient/account',
    adminTicketInfo: '/admin/support-n-feedbacks/ticket',
    mfaPage: '/mfa',
  },
  tickets: {
    handleTickets: 'patients/tickets',
    updateTicketStatus: (id: number) => `patients/tickets/${id}/status`,
    getTicket: (id: string) => `patients/tickets/number/${id}`,
    getUserTickets: 'patients/tickets/my-tickets',
  },
  pastientDocuments: {
    getPatientDocuments: (id: string) => `patients/${id}/documents`,
    uploadPatientDocuments: (id: string) => `patients/${id}/documents`,
  },
  labResults: {
    getLabResults: (id: string) => `patients/lab-results/patient/${id}`,
    addLabResults: 'patients/lab-results',
    getPatientLabResults: (id: string) => `patients/lab-results/patient/${id}`,
    downloadLabResult: (id: number) => `patients/lab-results/${id}/download-pdf`,
    downloadAllLabResult: 'patients/lab-results/download-pdf',
  },
  medications: {
    getMedications: (id: string) => `patients/medications/patient/${id}`,
    createMedication: 'patients/medications',
  },
  allergies: {
    getAllergies: (id: string) => `patients/allergies/patient/${id}`,
    addAllergy: 'patients/allergies',
    editAllergy: (id: string) => `patients/allergies/${id}`,
    deleteAllergy: (id: string) => `patients/allergies/${id}`,
  },
  conditions: {
    getConditions: (id: string) => `patients/conditions/patient/${id}`,
    addCondition: 'patients/conditions',
    editCondition: (id: string) => `patients/conditions/${id}`,
    deleteCondition: (id: string) => `patients/conditions/${id}`,
  },
  vitals: {
    getVitals: (id: string) => `patients/vitals/patient/${id}`,
    recordVitals: 'patients/vitals',
  },
  immunizations: {
    getImmunizations: (id: string) => `patients/immunizations/patient/${id}`,
    addImmunization: 'patients/immunizations',
  },
  chatRoom: {
    getOrCreateRoom: 'notifications/rooms/direct',
    getUserRooms: (query: string) => `notifications/rooms/my-rooms${query}`,
    getRoomDetails: (roomId: string) => `notifications/rooms/${roomId}`,
  },
  messages: {
    getRoomMessages: (roomId: string): string => `notifications/messages/room/${roomId}`,
    markMessageAsRead: (messageId: string): string => `notifications/messages/${messageId}/read`,
  },
  logs: {
    getLogs: (query: string) => `audit/logs${query}`,
    exportLogs: (query: string) => `audit/logs/export${query}`,
  },
  consents: {
    getActiveSharing: `patients/consents/granted`,
    getPendingSharing: (query: string) => `patients/consents/pending${query}`,
    updateSharingStatus: (id: number) => `patients/consents/${id}`,
    clearCache: 'auth/patients/cache/clear',
  },
  emergencyInfo: {
    emergencyAccess: `patients/emergency-access`,
    updateEmergencyInfo: (id: number) => `patients/emergency-access/${id}`,
    emergencyAccessSettings: `patients/emergency-access-settings`,
  },
};
