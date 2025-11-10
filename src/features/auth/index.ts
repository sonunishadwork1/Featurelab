/**
 * Auth feature barrel export
 * Centralized exports for the authentication feature
 */

// Navigation
export { AuthNavigator } from './navigation/AuthNavigator';
export type {
  AuthStackParamList,
  IntroScreenProps,
  SignupScreenProps,
  LoginScreenProps,
  ForgotPasswordScreenProps,
} from './navigation/AuthNavigator';

// Screens
export { IntroScreen } from './screens/IntroScreen';
export { SignupScreen } from './screens/SignupScreen';
export { LoginScreen } from './screens/LoginScreen';
export { ForgotPasswordScreen } from './screens/ForgotPasswordScreen';

// Services
export { authService, createAuthService } from './services/authService';
export type { ApiClient } from './services/authService';

// Types
export type {
  SignupFormData,
  LoginFormData,
  ForgotPasswordFormData,
  AuthResponse,
  AuthError,
  ValidationError,
  StepProps,
} from './types/auth.types';
export { SignupStep } from './types/auth.types';

// Validation
export {
  validateName,
  validateEmail,
  validatePhone,
  validateEmailOrPhone,
  validatePassword,
  validatePasswordMatch,
  validateSignupForm,
  validateLoginForm,
} from './validation/authValidation';
export type { ValidationResult } from './validation/authValidation';

// Hooks
export { useSignupForm } from './hooks/useSignupForm';
export { useLoginForm } from './hooks/useLoginForm';

// Components
export { AuthInput } from './components/AuthInput';
export { AuthButton } from './components/AuthButton';
