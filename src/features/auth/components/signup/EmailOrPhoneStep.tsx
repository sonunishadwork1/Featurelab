/**
 * EmailOrPhoneStep - Second step in signup flow
 * Collects email or phone number (auto-detects format)
 */

import React, { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useTheme } from '../../../../core/theme/ThemeContext';
import { AuthInput } from '../AuthInput';
import { AuthButton } from '../AuthButton';
import { validateEmailOrPhone } from '../../validation/authValidation';
import type { SignupFormData, StepProps } from '../../types/auth.types';

type EmailOrPhoneStepData = Pick<SignupFormData, 'emailOrPhone'>;

export const EmailOrPhoneStep: React.FC<StepProps<EmailOrPhoneStepData>> = ({
  data,
  onUpdate,
  onNext,
  onBack,
  error,
  isLoading,
}) => {
  const { colors } = useTheme();
  const [validationError, setValidationError] = useState<string | undefined>();

  const handleNext = () => {
    const validation = validateEmailOrPhone(data.emailOrPhone);
    if (!validation.isValid) {
      setValidationError(validation.error);
      return;
    }
    setValidationError(undefined);
    onNext();
  };

  const handleChange = (emailOrPhone: string) => {
    onUpdate({ emailOrPhone });
    if (validationError) {
      setValidationError(undefined);
    }
  };

  return (
    <View style={styles.container} testID="email-or-phone-step">
      <Text style={[styles.title, { color: colors.text }]} accessibilityRole="header">
        How can we reach you?
      </Text>
      <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
        Enter your email or phone number
      </Text>

      <AuthInput
        label="Email or Phone"
        value={data.emailOrPhone}
        onChangeText={handleChange}
        placeholder="you@example.com or +1234567890"
        keyboardType="email-address"
        autoFocus
        returnKeyType="next"
        onSubmitEditing={handleNext}
        error={validationError || error}
        testID="email-or-phone-input"
        accessibilityHint="Enter your email address or phone number"
      />

      <View style={styles.buttonContainer}>
        <AuthButton
          title="Back"
          onPress={onBack}
          variant="secondary"
          testID="email-back-button"
          style={styles.backButton}
        />
        <AuthButton
          title="Next"
          onPress={handleNext}
          disabled={data.emailOrPhone.trim().length === 0}
          loading={isLoading}
          testID="email-next-button"
          style={styles.nextButton}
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
  buttonContainer: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 8,
  },
  backButton: {
    flex: 1,
  },
  nextButton: {
    flex: 2,
  },
});
