export const toastNotifications = {
  status: {
    error: 'error',
    success: 'success',
    info: 'info',
    warning: 'warning',
  },

  operations: {
    create: 'Created Successfully',
    update: 'Updated Successfully',
    delete: 'Deleted Successfully',
    fetch: 'Fetched Successfully',
    verify: 'Verification Code Sent',
    send: 'Sent Successfully',
    fail: 'Operation Failed',
  },
  messages: {
    emailSent: 'Check your email for further instructions',
    invalidToken: 'Invalid token',
    accountCreated: 'Account created successfully',
    loginSuccess: 'Login successful',
    loginFailed: 'Login failed',
    logoutSuccess: 'Logout successful',
    profileUpdated: 'Profile updated successfully',
    verificationRequired: 'Verification required, check your email',
  },
};
export type ToastStatus = keyof typeof toastNotifications.status;
export type ToastOperation = keyof typeof toastNotifications.operations;
export type ToastMessage = keyof typeof toastNotifications.messages;
