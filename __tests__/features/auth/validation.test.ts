/**
 * Validation tests - Unit tests for all validation rules
 * Tests cover all edge cases and error messages
 */

import {
  validateName,
  validateEmail,
  validatePhone,
  validateEmailOrPhone,
  validatePassword,
  validatePasswordMatch,
  validateSignupForm,
  validateLoginForm,
} from '../../../src/features/auth/validation/authValidation';
import type { SignupFormData, LoginFormData } from '../../../src/features/auth/types/auth.types';

describe('Auth Validation', () => {
  describe('validateName', () => {
    it('should pass for valid names', () => {
      expect(validateName('John Doe').isValid).toBe(true);
      expect(validateName('Mary-Jane').isValid).toBe(true);
      expect(validateName("O'Brien").isValid).toBe(true);
      expect(validateName('A B').isValid).toBe(true);
    });

    it('should fail for empty name', () => {
      const result = validateName('');
      expect(result.isValid).toBe(false);
      expect(result.error).toBe('Name is required');
    });

    it('should fail for name too short', () => {
      const result = validateName('A');
      expect(result.isValid).toBe(false);
      expect(result.error).toContain('at least 2 characters');
    });

    it('should fail for name too long', () => {
      const longName = 'A'.repeat(51);
      const result = validateName(longName);
      expect(result.isValid).toBe(false);
      expect(result.error).toContain('less than 50 characters');
    });

    it('should fail for invalid characters', () => {
      const result = validateName('John123');
      expect(result.isValid).toBe(false);
      expect(result.error).toContain('can only contain');
    });

    it('should trim whitespace', () => {
      expect(validateName('  John Doe  ').isValid).toBe(true);
    });
  });

  describe('validateEmail', () => {
    it('should pass for valid emails', () => {
      expect(validateEmail('test@example.com').isValid).toBe(true);
      expect(validateEmail('user+tag@domain.co.uk').isValid).toBe(true);
      expect(validateEmail('first.last@company.org').isValid).toBe(true);
    });

    it('should fail for empty email', () => {
      const result = validateEmail('');
      expect(result.isValid).toBe(false);
      expect(result.error).toBe('Email is required');
    });

    it('should fail for invalid format', () => {
      expect(validateEmail('notanemail').isValid).toBe(false);
      expect(validateEmail('@example.com').isValid).toBe(false);
      expect(validateEmail('user@').isValid).toBe(false);
      expect(validateEmail('user@domain').isValid).toBe(false);
    });

    it('should normalize to lowercase', () => {
      expect(validateEmail('TEST@EXAMPLE.COM').isValid).toBe(true);
    });
  });

  describe('validatePhone', () => {
    it('should pass for valid phone numbers', () => {
      expect(validatePhone('1234567890').isValid).toBe(true);
      expect(validatePhone('+1 (234) 567-8900').isValid).toBe(true);
      expect(validatePhone('123-456-7890').isValid).toBe(true);
    });

    it('should fail for empty phone', () => {
      const result = validatePhone('');
      expect(result.isValid).toBe(false);
      expect(result.error).toBe('Phone number is required');
    });

    it('should fail for too few digits', () => {
      const result = validatePhone('123456789');
      expect(result.isValid).toBe(false);
      expect(result.error).toContain('at least 10 digits');
    });

    it('should fail for too many digits', () => {
      const result = validatePhone('1234567890123456');
      expect(result.isValid).toBe(false);
      expect(result.error).toContain('too long');
    });
  });

  describe('validateEmailOrPhone', () => {
    it('should detect and validate emails', () => {
      expect(validateEmailOrPhone('test@example.com').isValid).toBe(true);
    });

    it('should detect and validate phone numbers', () => {
      expect(validateEmailOrPhone('1234567890').isValid).toBe(true);
      expect(validateEmailOrPhone('+1 234 567 8900').isValid).toBe(true);
    });

    it('should fail for empty input', () => {
      const result = validateEmailOrPhone('');
      expect(result.isValid).toBe(false);
      expect(result.error).toContain('required');
    });

    it('should choose correct validation based on format', () => {
      // Should use phone validation
      const phoneResult = validateEmailOrPhone('123456789'); // Too short
      expect(phoneResult.isValid).toBe(false);
      expect(phoneResult.error).toContain('10 digits');

      // Should use email validation
      const emailResult = validateEmailOrPhone('notanemail');
      expect(emailResult.isValid).toBe(false);
      expect(emailResult.error).toContain('valid email');
    });
  });

  describe('validatePassword', () => {
    it('should pass for strong passwords', () => {
      expect(validatePassword('Abc123456').isValid).toBe(true);
      expect(validatePassword('MyP@ssw0rd!').isValid).toBe(true);
      expect(validatePassword('Test1234').isValid).toBe(true);
    });

    it('should fail for empty password', () => {
      const result = validatePassword('');
      expect(result.isValid).toBe(false);
      expect(result.error).toBe('Password is required');
    });

    it('should fail for password too short', () => {
      const result = validatePassword('Abc123');
      expect(result.isValid).toBe(false);
      expect(result.error).toContain('at least 8 characters');
    });

    it('should fail for password too long', () => {
      const longPassword = 'Abc123' + 'x'.repeat(125);
      const result = validatePassword(longPassword);
      expect(result.isValid).toBe(false);
      expect(result.error).toContain('too long');
    });

    it('should fail without uppercase letter', () => {
      const result = validatePassword('abc12345');
      expect(result.isValid).toBe(false);
      expect(result.error).toContain('uppercase');
    });

    it('should fail without lowercase letter', () => {
      const result = validatePassword('ABC12345');
      expect(result.isValid).toBe(false);
      expect(result.error).toContain('lowercase');
    });

    it('should fail without number', () => {
      const result = validatePassword('Abcdefgh');
      expect(result.isValid).toBe(false);
      expect(result.error).toContain('number');
    });
  });

  describe('validatePasswordMatch', () => {
    it('should pass for matching passwords', () => {
      expect(validatePasswordMatch('Test1234', 'Test1234').isValid).toBe(true);
    });

    it('should fail for empty confirmation', () => {
      const result = validatePasswordMatch('Test1234', '');
      expect(result.isValid).toBe(false);
      expect(result.error).toContain('confirm');
    });

    it('should fail for non-matching passwords', () => {
      const result = validatePasswordMatch('Test1234', 'Different1234');
      expect(result.isValid).toBe(false);
      expect(result.error).toContain('do not match');
    });

    it('should be case-sensitive', () => {
      const result = validatePasswordMatch('Test1234', 'test1234');
      expect(result.isValid).toBe(false);
      expect(result.error).toContain('do not match');
    });
  });

  describe('validateSignupForm', () => {
    const validForm: SignupFormData = {
      name: 'John Doe',
      emailOrPhone: 'john@example.com',
      password: 'Test1234',
      confirmPassword: 'Test1234',
    };

    it('should pass for complete valid form', () => {
      expect(validateSignupForm(validForm).isValid).toBe(true);
    });

    it('should fail for invalid name', () => {
      const result = validateSignupForm({ ...validForm, name: 'A' });
      expect(result.isValid).toBe(false);
      expect(result.error).toContain('at least 2 characters');
    });

    it('should fail for invalid email/phone', () => {
      const result = validateSignupForm({ ...validForm, emailOrPhone: 'invalid' });
      expect(result.isValid).toBe(false);
    });

    it('should fail for weak password', () => {
      const result = validateSignupForm({ ...validForm, password: 'weak', confirmPassword: 'weak' });
      expect(result.isValid).toBe(false);
    });

    it('should fail for password mismatch', () => {
      const result = validateSignupForm({ ...validForm, confirmPassword: 'Different1234' });
      expect(result.isValid).toBe(false);
      expect(result.error).toContain('do not match');
    });

    it('should return first error encountered', () => {
      const invalidForm: SignupFormData = {
        name: 'A',
        emailOrPhone: 'invalid',
        password: 'weak',
        confirmPassword: 'different',
      };
      const result = validateSignupForm(invalidForm);
      expect(result.isValid).toBe(false);
      // Should fail on name first
      expect(result.error).toContain('at least 2 characters');
    });
  });

  describe('validateLoginForm', () => {
    const validForm: LoginFormData = {
      email: 'test@example.com',
      password: 'anypassword',
    };

    it('should pass for valid login form', () => {
      expect(validateLoginForm(validForm).isValid).toBe(true);
    });

    it('should fail for invalid email', () => {
      const result = validateLoginForm({ ...validForm, email: 'invalid' });
      expect(result.isValid).toBe(false);
      expect(result.error).toContain('valid email');
    });

    it('should fail for empty password', () => {
      const result = validateLoginForm({ ...validForm, password: '' });
      expect(result.isValid).toBe(false);
      expect(result.error).toBe('Password is required');
    });

    it('should not validate password strength on login', () => {
      // Login should accept any password format (server validates)
      expect(validateLoginForm({ ...validForm, password: 'weak' }).isValid).toBe(true);
    });
  });
});
