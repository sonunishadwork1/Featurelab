/**
 * Authentication validation rules
 * All validation logic centralized for testability
 */

import type { SignupFormData, LoginFormData } from '../types/auth.types';

/** Validation result */
export interface ValidationResult {
  isValid: boolean;
  error?: string;
}

/**
 * Validate name field
 * Rules: 2-50 chars, letters/spaces/hyphens only
 */
export const validateName = (name: string): ValidationResult => {
  const trimmed = name.trim();
  
  if (trimmed.length === 0) {
    return { isValid: false, error: 'Name is required' };
  }
  
  if (trimmed.length < 2) {
    return { isValid: false, error: 'Name must be at least 2 characters' };
  }
  
  if (trimmed.length > 50) {
    return { isValid: false, error: 'Name must be less than 50 characters' };
  }
  
  const nameRegex = /^[a-zA-Z\s\-']+$/;
  if (!nameRegex.test(trimmed)) {
    return { isValid: false, error: 'Name can only contain letters, spaces, and hyphens' };
  }
  
  return { isValid: true };
};

/**
 * Validate email format
 * RFC 5322 simplified pattern
 */
export const validateEmail = (email: string): ValidationResult => {
  const trimmed = email.trim().toLowerCase();
  
  if (trimmed.length === 0) {
    return { isValid: false, error: 'Email is required' };
  }
  
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(trimmed)) {
    return { isValid: false, error: 'Please enter a valid email address' };
  }
  
  return { isValid: true };
};

/**
 * Validate phone number
 * Supports: +1234567890, (123) 456-7890, 123-456-7890
 */
export const validatePhone = (phone: string): ValidationResult => {
  const cleaned = phone.replace(/\D/g, '');
  
  if (cleaned.length === 0) {
    return { isValid: false, error: 'Phone number is required' };
  }
  
  if (cleaned.length < 10) {
    return { isValid: false, error: 'Phone number must be at least 10 digits' };
  }
  
  if (cleaned.length > 15) {
    return { isValid: false, error: 'Phone number is too long' };
  }
  
  return { isValid: true };
};

/**
 * Validate email or phone
 * Auto-detects format
 */
export const validateEmailOrPhone = (input: string): ValidationResult => {
  const trimmed = input.trim();
  
  if (trimmed.length === 0) {
    return { isValid: false, error: 'Email or phone number is required' };
  }
  
  // Check if it looks like a phone number (contains mostly digits)
  const digitCount = (trimmed.match(/\d/g) || []).length;
  const isPhone = digitCount >= 7;
  
  if (isPhone) {
    return validatePhone(trimmed);
  }
  
  return validateEmail(trimmed);
};

/**
 * Validate password strength
 * Rules: min 8 chars, 1 uppercase, 1 lowercase, 1 number
 */
export const validatePassword = (password: string): ValidationResult => {
  if (password.length === 0) {
    return { isValid: false, error: 'Password is required' };
  }
  
  if (password.length < 8) {
    return { isValid: false, error: 'Password must be at least 8 characters' };
  }
  
  if (password.length > 128) {
    return { isValid: false, error: 'Password is too long' };
  }
  
  const hasUpperCase = /[A-Z]/.test(password);
  const hasLowerCase = /[a-z]/.test(password);
  const hasNumber = /\d/.test(password);
  
  if (!hasUpperCase) {
    return { isValid: false, error: 'Password must contain at least one uppercase letter' };
  }
  
  if (!hasLowerCase) {
    return { isValid: false, error: 'Password must contain at least one lowercase letter' };
  }
  
  if (!hasNumber) {
    return { isValid: false, error: 'Password must contain at least one number' };
  }
  
  return { isValid: true };
};

/**
 * Validate password confirmation match
 */
export const validatePasswordMatch = (password: string, confirmPassword: string): ValidationResult => {
  if (confirmPassword.length === 0) {
    return { isValid: false, error: 'Please confirm your password' };
  }
  
  if (password !== confirmPassword) {
    return { isValid: false, error: 'Passwords do not match' };
  }
  
  return { isValid: true };
};

/**
 * Validate complete signup form
 * Returns first validation error found
 */
export const validateSignupForm = (data: SignupFormData): ValidationResult => {
  const nameResult = validateName(data.name);
  if (!nameResult.isValid) return nameResult;
  
  const emailOrPhoneResult = validateEmailOrPhone(data.emailOrPhone);
  if (!emailOrPhoneResult.isValid) return emailOrPhoneResult;
  
  const passwordResult = validatePassword(data.password);
  if (!passwordResult.isValid) return passwordResult;
  
  const matchResult = validatePasswordMatch(data.password, data.confirmPassword);
  if (!matchResult.isValid) return matchResult;
  
  return { isValid: true };
};

/**
 * Validate complete login form
 */
export const validateLoginForm = (data: LoginFormData): ValidationResult => {
  const emailResult = validateEmail(data.email);
  if (!emailResult.isValid) return emailResult;
  
  if (data.password.length === 0) {
    return { isValid: false, error: 'Password is required' };
  }
  
  return { isValid: true };
};
