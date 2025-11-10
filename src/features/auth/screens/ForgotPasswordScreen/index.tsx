/**
 * ForgotPasswordScreen - Password reset flow
 * Collect email and send reset link
 */

import React, { useState } from 'react';
import { View, Text, StyleSheet, KeyboardAvoidingView, Platform, ScrollView, TouchableOpacity } from 'react-native';
import { ScreenWrapper } from '../../../../shared/ui/ScreenWrapper';
import { useTheme } from '../../../../core/theme/ThemeContext';
import { AuthInput } from '../../components/AuthInput';
import { AuthButton } from '../../components/AuthButton';
import { authService } from '../../services/authService';
import { validateEmail } from '../../validation/authValidation';
import type { AuthError } from '../../types/auth.types';
import type { ForgotPasswordScreenProps } from '../../navigation/AuthNavigator';

export const ForgotPasswordScreen: React.FC<ForgotPasswordScreenProps> = ({ navigation }) => {
  const { colors } = useTheme();
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | undefined>();
  const [success, setSuccess] = useState(false);

  /**
   * Handle reset request
   */
  const handleResetPassword = async () => {
    // Validate email
    const validation = validateEmail(email);
    if (!validation.isValid) {
      setError(validation.error);
      return;
    }

    setError(undefined);
    setIsLoading(true);

    try {
      await authService.forgotPassword(email);
      setSuccess(true);
    } catch (err) {
      const authError = err as AuthError;
      setError(authError.message || 'Failed to send reset link. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  /**
   * Navigate back
   */
  const handleBack = () => {
    navigation.goBack();
  };

  const handleBackToLogin = () => {
    navigation.navigate('Login');
  };

  if (success) {
    return (
      <ScreenWrapper
        testID="forgot-password-success-screen"
        accessibilityLabel="Password reset success screen"
        statusBarStyle="dark-content"
      >
        <View style={styles.container}>
          <View style={styles.header}>
            <TouchableOpacity
              onPress={handleBack}
              style={styles.backButton}
              testID="success-back-button"
              accessibilityRole="button"
              accessibilityLabel="Go back"
            >
              <Text style={[styles.backIcon, { color: colors.text }]}>←</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.successContainer}>
            <View style={[styles.successIcon, { backgroundColor: colors.success }]}>
              <Text style={styles.successIconText}>✓</Text>
            </View>

            <Text style={[styles.successTitle, { color: colors.text }]} accessibilityRole="header">
              Check your email
            </Text>

            <Text style={[styles.successMessage, { color: colors.textSecondary }]}>
              We've sent password reset instructions to{'\n'}
              <Text style={styles.emailText}>{email}</Text>
            </Text>

            <AuthButton
              title="Back to Login"
              onPress={handleBackToLogin}
              testID="back-to-login-button"
              style={styles.backToLoginButton}
            />
          </View>
        </View>
      </ScreenWrapper>
    );
  }

  return (
    <ScreenWrapper
      testID="forgot-password-screen"
      accessibilityLabel="Forgot password screen"
      statusBarStyle="dark-content"
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardAvoid}
      >
        <View style={styles.container}>
          <View style={styles.header}>
            <TouchableOpacity
              onPress={handleBack}
              style={styles.backButton}
              testID="forgot-password-back-button"
              accessibilityRole="button"
              accessibilityLabel="Go back"
            >
              <Text style={[styles.backIcon, { color: colors.text }]}>←</Text>
            </TouchableOpacity>
          </View>

          <ScrollView
            style={styles.content}
            contentContainerStyle={styles.contentContainer}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
          >
            <Text style={[styles.title, { color: colors.text }]} accessibilityRole="header">
              Reset password
            </Text>
            <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
              Enter your email and we'll send you instructions to reset your password
            </Text>

            <AuthInput
              label="Email"
              value={email}
              onChangeText={setEmail}
              placeholder="you@example.com"
              keyboardType="email-address"
              autoFocus
              returnKeyType="done"
              onSubmitEditing={handleResetPassword}
              error={error}
              testID="forgot-password-email-input"
              accessibilityHint="Enter your email address"
            />

            <AuthButton
              title="Send Reset Link"
              onPress={handleResetPassword}
              disabled={email.length === 0}
              loading={isLoading}
              testID="send-reset-link-button"
              style={styles.submitButton}
            />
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
  submitButton: {
    marginTop: 8,
  },
  successContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  successIcon: {
    width: 80,
    height: 80,
    borderRadius: 40,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
  },
  successIconText: {
    fontSize: 40,
    color: '#FFFFFF',
    fontWeight: '600',
  },
  successTitle: {
    fontSize: 28,
    fontWeight: '700',
    marginBottom: 16,
    textAlign: 'center',
  },
  successMessage: {
    fontSize: 16,
    lineHeight: 24,
    textAlign: 'center',
    marginBottom: 32,
  },
  emailText: {
    fontWeight: '600',
  },
  backToLoginButton: {
    minWidth: 200,
  },
});
