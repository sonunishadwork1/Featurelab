/**
 * SignupScreen - Single-component multi-step signup flow
 * All steps rendered in one screen, internal navigation only
 * State accumulated in parent, sub-components write directly
 */

import React, { useState } from 'react';
import { View, StyleSheet, KeyboardAvoidingView, Platform, ScrollView, TouchableOpacity, Text } from 'react-native';
import { ScreenWrapper } from '../../../../shared/ui/ScreenWrapper';
import { useTheme } from '../../../../core/theme/ThemeContext';
import { useSignupForm } from '../../hooks/useSignupForm';
import { authService } from '../../services/authService';
import { secureStorage } from '../../../../core/services/secureStorage';
import { SignupStep, type AuthError } from '../../types/auth.types';
import { NameStep } from '../../components/signup/NameStep';
import { EmailOrPhoneStep } from '../../components/signup/EmailOrPhoneStep';
import { PasswordsStep } from '../../components/signup/PasswordsStep';
import type { SignupScreenProps } from '../../navigation/AuthNavigator';

export const SignupScreen: React.FC<SignupScreenProps> = ({ navigation }) => {
  const { colors } = useTheme();
  const { formData, currentStep, updateFormData, nextStep, previousStep } = useSignupForm();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | undefined>();

  /**
   * Handle step advancement
   * Only final step triggers API call
   */
  const handleNext = async () => {
    // Clear any previous errors
    setError(undefined);

    // If not final step, just advance
    if (currentStep !== SignupStep.Passwords) {
      nextStep();
      return;
    }

    // Final step - submit to API
    setIsLoading(true);

    try {
      const response = await authService.signup(formData);

      // Store tokens securely
      await secureStorage.setAccessToken(response.token);
      await secureStorage.setRefreshToken(response.refreshToken);
      await secureStorage.setUserData(response.user);

      // Navigate to main app (handled by root navigator)
      // This would typically trigger a re-render of root navigator
      // which checks auth state and shows main app
      console.log('Signup successful:', response.user);
    } catch (err) {
      const authError = err as AuthError;
      setError(authError.message || 'Signup failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  /**
   * Handle back navigation
   */
  const handleBack = () => {
    if (currentStep === SignupStep.Name) {
      navigation.goBack();
    } else {
      previousStep();
      setError(undefined);
    }
  };

  /**
   * Render current step component
   */
  const renderStep = () => {
    const commonProps = {
      onNext: handleNext,
      onBack: handleBack,
      error,
      isLoading,
    };

    switch (currentStep) {
      case SignupStep.Name:
        return (
          <NameStep
            data={{ name: formData.name }}
            onUpdate={updateFormData}
            {...commonProps}
          />
        );

      case SignupStep.EmailOrPhone:
        return (
          <EmailOrPhoneStep
            data={{ emailOrPhone: formData.emailOrPhone }}
            onUpdate={updateFormData}
            {...commonProps}
          />
        );

      case SignupStep.Passwords:
        return (
          <PasswordsStep
            data={{ password: formData.password, confirmPassword: formData.confirmPassword }}
            onUpdate={updateFormData}
            {...commonProps}
          />
        );

      default:
        return null;
    }
  };

  return (
    <ScreenWrapper
      testID="signup-screen"
      accessibilityLabel="Signup screen"
      statusBarStyle="dark-content"
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardAvoid}
      >
        <View style={styles.container}>
          {/* Header with back button and step indicator */}
          <View style={styles.header}>
            <TouchableOpacity
              onPress={handleBack}
              style={styles.backButton}
              testID="signup-back-button"
              accessibilityRole="button"
              accessibilityLabel="Go back"
            >
              <Text style={[styles.backIcon, { color: colors.text }]}>←</Text>
            </TouchableOpacity>

            <Text style={[styles.stepIndicator, { color: colors.textSecondary }]}>
              Step {currentStep + 1} of 3
            </Text>
          </View>

          {/* Step content - scrollable */}
          <ScrollView
            style={styles.content}
            contentContainerStyle={styles.contentContainer}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
          >
            {renderStep()}
          </ScrollView>
        </View>
      </KeyboardAvoidingView>
    </ScreenWrapper>
  );
};

const styles = StyleSheet.create({
  keyboardAvoid: {
    flex: 1,
  },
  container: {
    flex: 1,
    paddingHorizontal: 24,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 8,
    paddingBottom: 16,
  },
  backButton: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: -8,
  },
  backIcon: {
    fontSize: 28,
    fontWeight: '300',
  },
  stepIndicator: {
    fontSize: 14,
    fontWeight: '500',
  },
  content: {
    flex: 1,
  },
  contentContainer: {
    flexGrow: 1,
    paddingBottom: 24,
  },
});
