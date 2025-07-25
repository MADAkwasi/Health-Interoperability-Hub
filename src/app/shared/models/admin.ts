export interface ComplainceSetting {
  id: number;
  accessExpirationInMonths: 1;
}

export interface AuthenticationPolicyResponse {
  success: boolean;
  message: string;
  data: AuthenticationPolicy;
  timestamp: string;
}

export interface AuthenticationPolicy {
  passwordExpiryDays: number;
  lockoutThreshold: number;
  accountLockoutEnabled: boolean;
}

export interface RbacForm {
  passwordExpiry: null | number;
  lockoutThreshold: null | number;
  enableAfterFailedAttempts: boolean;
}
