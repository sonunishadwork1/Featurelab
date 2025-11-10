/**
 * useLoginForm - Hook for managing login form state
 */

import { useState, useCallback } from 'react';
import { LoginFormData } from '../types/auth.types';

const INITIAL_FORM_DATA: LoginFormData = {
  email: '',
  password: '',
};

export const useLoginForm = () => {
  const [formData, setFormData] = useState<LoginFormData>(INITIAL_FORM_DATA);

  /**
   * Update email field
   */
  const setEmail = useCallback((email: string) => {
    setFormData((prev) => ({ ...prev, email }));
  }, []);

  /**
   * Update password field
   */
  const setPassword = useCallback((password: string) => {
    setFormData((prev) => ({ ...prev, password }));
  }, []);

  /**
   * Reset form
   */
  const resetForm = useCallback(() => {
    setFormData(INITIAL_FORM_DATA);
  }, []);

  return {
    formData,
    setEmail,
    setPassword,
    resetForm,
  };
};
