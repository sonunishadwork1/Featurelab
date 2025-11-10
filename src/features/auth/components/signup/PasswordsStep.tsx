/**
 * PasswordsStep - Final step in signup flow
 * Collects password and confirmation
 */

import React, { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useTheme } from '../../../../core/theme/ThemeContext';
import { AuthInput } from '../AuthInput';
import { AuthButton } from '../AuthButton';
import { validatePassword, validatePasswordMatch } from '../../validation/authValidation';
import type { SignupFormData, StepProps } from '../../types/auth.types';

type PasswordsStepData = Pick<SignupFormData, 'password' | 'confirmPassword'>;

export const PasswordsStep: React.FC<StepProps<PasswordsStepData>> = ({
  data,
  onUpdate,
  onNext,
  onBack,
  error,
  isLoading,
}) => {
  const { colors } = useTheme();
  const [passwordError, setPasswordError] = useState<string | undefined>();
  const [confirmError, setConfirmError] = useState<string | undefined>();

  const handleSubmit = () => {
    // Validate password
    const passwordValidation = validatePassword(data.password);
    if (!passwordValidation.isValid) {
      setPasswordError(passwordValidation.error);
      return;
    }

    // Validate match
    const matchValidation = validatePasswordMatch(data.password, data.confirmPassword);
    if (!matchValidation.isValid) {
      setConfirmError(matchValidation.error);
      return;
    }

    setPasswordError(undefined);
    setConfirmError(undefined);
    onNext();
  };

  const handlePasswordChange = (password: string) => {
    onUpdate({ password });
    if (passwordError) {
      setPasswordError(undefined);
    }
  };

  const handleConfirmChange = (confirmPassword: string) => {
    onUpdate({ confirmPassword });
    if (confirmError) {
      setConfirmError(undefined);
    }
  };

  const isSubmitDisabled = data.password.length === 0 || data.confirmPassword.length === 0;

  return (
    <View style={styles.container} testID="passwords-step">
      <Text style={[styles.title, { color: colors.text }]} accessibilityRole="header">
        Create a password
      </Text>
      <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
        Must be at least 8 characters with uppercase, lowercase, and number
      </Text>

      <AuthInput
        label="Password"
        value={data.password}
        onChangeText={handlePasswordChange}
        placeholder="Enter password"
        secureTextEntry
        autoFocus
        returnKeyType="next"
        error={passwordError}
        testID="password-input"
        accessibilityHint="Enter a secure password"
      />

      <AuthInput
        label="Confirm Password"
        value={data.confirmPassword}
        onChangeText={handleConfirmChange}
        placeholder="Re-enter password"
        secureTextEntry
        returnKeyType="done"
        onSubmitEditing={handleSubmit}
        error={confirmError || error}
        testID="confirm-password-input"
        accessibilityHint="Re-enter your password to confirm"
        containerStyle={styles.confirmInput}
      />

      <View style={styles.buttonContainer}>
        <AuthButton
          title="Back"
          onPress={onBack}
          variant="secondary"
          disabled={isLoading}
          testID="password-back-button"
          style={styles.backButton}
        />
        <AuthButton
          title="Create Account"
          onPress={handleSubmit}
          disabled={isSubmitDisabled}
          loading={isLoading}
          testID="password-submit-button"
          style={styles.submitButton}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    marginBottom: 8,
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 16,
    marginBottom: 32,
    lineHeight: 22,
  },
  confirmInput: {
    marginTop: 8,
  },
  buttonContainer: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 16,
  },
  backButton: {
    flex: 1,
  },
  submitButton: {
    flex: 2,
  },
});
