/**
 * IntroScreen - Authentication decision screen
 * Forces user to choose between Login and Create Account
 * Maximum visual contrast, minimal text
 */

import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import { ScreenWrapper } from '../../../../shared/ui/ScreenWrapper';
import { AuthButton } from '../../components/AuthButton';
import { useTheme } from '../../../../core/theme/ThemeContext';
import type { IntroScreenProps } from '../../navigation/AuthNavigator';

export const IntroScreen: React.FC<IntroScreenProps> = ({ navigation }) => {
  const { colors } = useTheme();

  const handleCreateAccount = () => {
    navigation.navigate('Signup');
  };

  const handleLogin = () => {
    navigation.navigate('Login');
  };

  return (
    <ScreenWrapper
      testID="intro-screen"
      accessibilityLabel="Authentication intro screen"
      statusBarStyle="dark-content"
    >
      <View style={styles.container}>
        {/* Logo/Branding Area */}
        <View style={styles.logoContainer}>
          <View style={[styles.logoPlaceholder, { backgroundColor: colors.primary }]}>
            <Text style={styles.logoText}>FL</Text>
          </View>
          <Text style={[styles.appName, { color: colors.text }]}>FeatureLab</Text>
        </View>

        {/* CTA Section - Maximum Contrast */}
        <View style={styles.ctaContainer}>
          <AuthButton
            title="Create Account"
            onPress={handleCreateAccount}
            variant="primary"
            testID="create-account-button"
            accessibilityLabel="Create a new account"
            accessibilityHint="Navigate to signup screen"
            style={styles.primaryButton}
          />

          <AuthButton
            title="Log In"
            onPress={handleLogin}
            variant="secondary"
            testID="login-button"
            accessibilityLabel="Log in to existing account"
            accessibilityHint="Navigate to login screen"
            style={styles.secondaryButton}
          />
        </View>
      </View>
    </ScreenWrapper>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 24,
    paddingBottom: 48,
  },
  logoContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 60,
  },
  logoPlaceholder: {
    width: 100,
    height: 100,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  logoText: {
    fontSize: 36,
    fontWeight: '800',
    color: '#FFFFFF',
    letterSpacing: -1,
  },
  appName: {
    fontSize: 32,
    fontWeight: '700',
    letterSpacing: -0.5,
  },
  ctaContainer: {
    gap: 16,
  },
  primaryButton: {
    height: 60,
  },
  secondaryButton: {
    height: 60,
  },
});
