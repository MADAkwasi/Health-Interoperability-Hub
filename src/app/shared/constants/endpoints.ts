export const endpoints = {
  auth: {
    login: 'auth/login',
    initaitePasswordReset: (email: string) => `auth/password/reset/initiate?email=${email}`,
    verificationCodeResend: (email: string) => `auth/password/reset/resend?email=${email}`,
    verifyCode: (token: string) => `auth/password/reset/verify-token?token=${token}`,
    setPassword: 'auth/password/set',
  },
  user: {
    getInfo: 'auth/users/me/profile',
    updatePassword: 'auth/users/me/password',
    updateUserInfo: 'auth/users/me',
    updateTwoFactor: 'auth/users/me/two-factor',
    registerUser: 'auth/users/register',
    handleUser: (id: number) => `auth/users/${id}`,
    getUsers: 'auth/users',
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
    getAll: 'auth/patients',
    querySearch: (query: string) => `auth/patients/search?q=${query}`,
    getById: (id: string) => `patients/${id}/summary`,
    requestAccess: 'patients/consents',
    getConsent: (id: number) => `patients/consents/${id}`,
  },
};
