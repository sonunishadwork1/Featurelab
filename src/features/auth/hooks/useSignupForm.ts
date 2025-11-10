/**
 * useSignupForm - Hook for managing signup multi-step form state
 * Encapsulates step navigation and state management
 */

import { useState, useCallback } from 'react';
import { SignupFormData, SignupStep } from '../types/auth.types';

const INITIAL_FORM_DATA: SignupFormData = {
  name: '',
  emailOrPhone: '',
  password: '',
  confirmPassword: '',
};

export const useSignupForm = () => {
  const [formData, setFormData] = useState<SignupFormData>(INITIAL_FORM_DATA);
  const [currentStep, setCurrentStep] = useState<SignupStep>(SignupStep.Name);

  /**
   * Update form data (partial update)
   */
  const updateFormData = useCallback((data: Partial<SignupFormData>) => {
    setFormData((prev) => ({ ...prev, ...data }));
  }, []);

  /**
   * Navigate to next step
   */
  const nextStep = useCallback(() => {
    setCurrentStep((prev) => {
      if (prev === SignupStep.Passwords) return prev;
      return prev + 1;
    });
  }, []);

  /**
   * Navigate to previous step
   */
  const previousStep = useCallback(() => {
    setCurrentStep((prev) => {
      if (prev === SignupStep.Name) return prev;
      return prev - 1;
    });
  }, []);

  /**
   * Reset form (for retry after error)
   */
  const resetForm = useCallback(() => {
    setFormData(INITIAL_FORM_DATA);
    setCurrentStep(SignupStep.Name);
  }, []);

  return {
    formData,
    currentStep,
    updateFormData,
    nextStep,
    previousStep,
    resetForm,
  };
};
