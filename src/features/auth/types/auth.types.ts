/**
 * Authentication types and interfaces
 * Strict TypeScript definitions for auth flow
 */

/** Signup form data accumulated across steps */
export interface SignupFormData {
  name: string;
  emailOrPhone: string;
  password: string;
  confirmPassword: string;
}

/** Login form data */
export interface LoginFormData {
  email: string;
  password: string;
}

/** Forgot password form data */
export interface ForgotPasswordFormData {
  email: string;
}

/** API response for successful authentication */
export interface AuthResponse {
  token: string;
  refreshToken: string;
  user: {
    id: string;
    name: string;
    email: string;
  };
}

/** Signup step enumeration */
export enum SignupStep {
  Name = 0,
  EmailOrPhone = 1,
  Passwords = 2,
}

/** Validation error structure */
export interface ValidationError {
  field: keyof SignupFormData | keyof LoginFormData;
  message: string;
}

/** Auth service error */
export interface AuthError {
  code: 'NETWORK_ERROR' | 'INVALID_CREDENTIALS' | 'USER_EXISTS' | 'VALIDATION_ERROR' | 'UNKNOWN';
  message: string;
  details?: Record<string, string>;
}

/** Step component shared props */
export interface StepProps<T> {
  data: T;
  onUpdate: (data: Partial<T>) => void;
  onNext: () => void;
  onBack: () => void;
  error?: string;
  isLoading: boolean;
}
