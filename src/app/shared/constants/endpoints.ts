import { AppointmentStatus } from '@shared/models/appointments';

export const endpoints = {
  auth: {
    login: 'auth/login',
    initaitePasswordReset: (email: string) => `auth/password/reset/initiate?email=${email}`,
    verificationCodeResend: (email: string) => `auth/password/reset/resend?email=${email}`,
    verifyCode: (token: string) => `auth/password/reset/verify-token?token=${token}`,
    setPassword: 'auth/password/set', // NOSONAR
  },
  appointments: {
    getAppointments: (query: string) => `patients/visits/patient${query}`,
    deleteAppointment: (id: string) => `patients/visits/${id}`,
    updateAppointment: (id: string, status: AppointmentStatus) =>
      `patients/visits/${id}/status?status=${status}`,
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
    postVisits: 'patients/visits',
    getVisits: 'patients/visits?size=20&sortDir=desc',
  },
  pages: {
    viewAllPatients: '/provider/patients',
    login: '/login',
  },
  chatRoom: {
    getOrCreateRoom: 'notifications/rooms/direct',
    getUserRooms: 'notifications/rooms/my-rooms',
    getRoomDetails: (roomId: string) => `notifications/rooms/${roomId}`,
  },
  messages: {
    getRoomMessages: (roomId: string): string => `notifications/messages/room/${roomId}`,
    markMessageAsRead: (messageId: string): string => `notifications/messages/${messageId}/read`,
  },
  pastientDocuments: {
    getPatientDocuments: (id: string) => `patients/${id}/documents`,
    uploadPatientDocuments: (id: string) => `patients/${id}/documents`,
  },
};
