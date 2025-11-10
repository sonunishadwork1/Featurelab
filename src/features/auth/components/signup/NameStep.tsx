/**
 * NameStep - First step in signup flow
 * Collects user's full name
 */

import React, { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useTheme } from '../../../../core/theme/ThemeContext';
import { AuthInput } from '../AuthInput';
import { AuthButton } from '../AuthButton';
import { validateName } from '../../validation/authValidation';
import type { SignupFormData, StepProps } from '../../types/auth.types';

type NameStepData = Pick<SignupFormData, 'name'>;

export const NameStep: React.FC<StepProps<NameStepData>> = ({
  data,
  onUpdate,
  onNext,
  error,
  isLoading,
}) => {
  const { colors } = useTheme();
  const [validationError, setValidationError] = useState<string | undefined>();

  const handleNext = () => {
    const validation = validateName(data.name);
    if (!validation.isValid) {
      setValidationError(validation.error);
      return;
    }
    setValidationError(undefined);
    onNext();
  };

  const handleNameChange = (name: string) => {
    onUpdate({ name });
    // Clear validation error when user types
    if (validationError) {
      setValidationError(undefined);
    }
  };

  return (
    <View style={styles.container} testID="name-step">
      <Text style={[styles.title, { color: colors.text }]} accessibilityRole="header">
        What's your name?
      </Text>
      <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
        This is how you'll appear to others
      </Text>

      <AuthInput
        label="Full Name"
        value={data.name}
        onChangeText={handleNameChange}
        placeholder="John Doe"
        autoFocus
        returnKeyType="next"
        onSubmitEditing={handleNext}
        error={validationError || error}
        testID="name-input"
        accessibilityHint="Enter your full name"
      />

      <AuthButton
        title="Next"
        onPress={handleNext}
        disabled={data.name.trim().length === 0}
        loading={isLoading}
        testID="name-next-button"
        style={styles.button}
      />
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
  button: {
    marginTop: 8,
  },
});
