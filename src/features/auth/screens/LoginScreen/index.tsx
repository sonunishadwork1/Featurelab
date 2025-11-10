/**
 * LoginScreen - Single-screen login form
 * Email + Password + Forgot Password link
 */

import React, { useState } from 'react';
import { View, Text, StyleSheet, KeyboardAvoidingView, Platform, ScrollView, TouchableOpacity } from 'react-native';
import { ScreenWrapper } from '../../../../shared/ui/ScreenWrapper';
import { useTheme } from '../../../../core/theme/ThemeContext';
import { AuthInput } from '../../components/AuthInput';
import { AuthButton } from '../../components/AuthButton';
import { useLoginForm } from '../../hooks/useLoginForm';
import { authService } from '../../services/authService';
import { secureStorage } from '../../../../core/services/secureStorage';
import { validateLoginForm } from '../../validation/authValidation';
import type { AuthError } from '../../types/auth.types';
import type { LoginScreenProps } from '../../navigation/AuthNavigator';

export const LoginScreen: React.FC<LoginScreenProps> = ({ navigation }) => {
  const { colors } = useTheme();
  const { formData, setEmail, setPassword } = useLoginForm();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | undefined>();
  const [validationError, setValidationError] = useState<string | undefined>();

  /**
   * Handle login submission
   */
  const handleLogin = async () => {
    // Validate form
    const validation = validateLoginForm(formData);
    if (!validation.isValid) {
      setValidationError(validation.error);
      return;
    }

    setValidationError(undefined);
    setError(undefined);
    setIsLoading(true);

    try {
      const response = await authService.login(formData);

      // Store tokens securely
      await secureStorage.setAccessToken(response.token);
      await secureStorage.setRefreshToken(response.refreshToken);
      await secureStorage.setUserData(response.user);

      // Navigate to main app
      console.log('Login successful:', response.user);
    } catch (err) {
      const authError = err as AuthError;
      setError(authError.message || 'Login failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  /**
   * Navigate to forgot password screen
   */
  const handleForgotPassword = () => {
    navigation.navigate('ForgotPassword');
  };

  /**
   * Navigate back
   */
  const handleBack = () => {
    navigation.goBack();
  };

  const isSubmitDisabled = formData.email.length === 0 || formData.password.length === 0;

  return (
    <ScreenWrapper
      testID="login-screen"
      accessibilityLabel="Login screen"
      statusBarStyle="dark-content"
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardAvoid}
      >
        <View style={styles.container}>
          {/* Header with back button */}
          <View style={styles.header}>
            <TouchableOpacity
              onPress={handleBack}
              style={styles.backButton}
              testID="login-back-button"
              accessibilityRole="button"
              accessibilityLabel="Go back"
            >
              <Text style={[styles.backIcon, { color: colors.text }]}>←</Text>
            </TouchableOpacity>
          </View>

          {/* Form content */}
          <ScrollView
            style={styles.content}
            contentContainerStyle={styles.contentContainer}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
          >
            <Text style={[styles.title, { color: colors.text }]} accessibilityRole="header">
              Welcome back
            </Text>
            <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
              Log in to your account
            </Text>

            <View style={styles.form}>
              <AuthInput
                label="Email"
                value={formData.email}
                onChangeText={setEmail}
                placeholder="you@example.com"
                keyboardType="email-address"
                autoFocus
                returnKeyType="next"
                error={validationError}
                testID="login-email-input"
                accessibilityHint="Enter your email address"
              />

              <AuthInput
                label="Password"
                value={formData.password}
                onChangeText={setPassword}
                placeholder="Enter password"
                secureTextEntry
                returnKeyType="done"
                onSubmitEditing={handleLogin}
                error={error}
                testID="login-password-input"
                accessibilityHint="Enter your password"
              />

              <TouchableOpacity
                onPress={handleForgotPassword}
                style={styles.forgotPassword}
                testID="forgot-password-link"
                accessibilityRole="link"
                accessibilityLabel="Forgot password"
              >
                <Text style={[styles.forgotPasswordText, { color: colors.primary }]}>
                  Forgot Password?
                </Text>
              </TouchableOpacity>

              <AuthButton
                title="Log In"
                onPress={handleLogin}
                disabled={isSubmitDisabled}
                loading={isLoading}
                testID="login-submit-button"
                style={styles.submitButton}
              />
            </View>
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
  content: {
    flex: 1,
  },
  contentContainer: {
    flexGrow: 1,
    paddingBottom: 24,
  },
  title: {
    fontSize: 32,
    fontWeight: '700',
    marginBottom: 8,
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 16,
    marginBottom: 32,
    lineHeight: 22,
  },
  form: {
    flex: 1,
  },
  forgotPassword: {
    alignSelf: 'flex-start',
    marginTop: -8,
    marginBottom: 24,
    paddingVertical: 8,
  },
  forgotPasswordText: {
    fontSize: 15,
    fontWeight: '600',
  },
  submitButton: {
    marginTop: 8,
  },
});
