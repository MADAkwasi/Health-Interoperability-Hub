export const toastNotifications = {
  status: {
    error: 'error',
    success: 'success',
    info: 'info',
    warning: 'warning',
  },

  operations: {
    create: 'Created successfully',
    update: 'Updated successfully',
    delete: 'Deleted successfully',
    fetch: 'Fetched successfully',
    verify: 'Verification code sent',
    send: 'Sent successfully',
  },
  messages: {
    emailSent: 'Check your email for further instructions',
    passwordReset: 'Password reset successfully',
    accountCreated: 'Account created successfully',
    loginSuccess: 'Login successful',
    logoutSuccess: 'Logout successful',
    profileUpdated: 'Profile updated successfully',
    verificationRequired: 'Verification required, check your email',
  },
};
export type ToastStatus = keyof typeof toastNotifications.status;
export type ToastOperation = keyof typeof toastNotifications.operations;
export type ToastMessage = keyof typeof toastNotifications.messages;
