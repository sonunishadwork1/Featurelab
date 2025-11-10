/**
 * AuthInput - Themed input component for authentication forms
 * Supports validation state, secure text entry, accessibility
 */

import React from 'react';
import {
  TextInput,
  View,
  Text,
  StyleSheet,
  TextInputProps,
  ViewStyle,
  Platform,
} from 'react-native';
import { useTheme } from '../../../core/theme/ThemeContext';

interface AuthInputProps extends Omit<TextInputProps, 'style'> {
  label: string;
  error?: string;
  containerStyle?: ViewStyle;
  testID?: string;
}

export const AuthInput: React.FC<AuthInputProps> = ({
  label,
  error,
  containerStyle,
  testID,
  ...textInputProps
}) => {
  const { colors, isDark } = useTheme();

  return (
    <View style={[styles.container, containerStyle]} testID={testID}>
      <Text
        style={[styles.label, { color: colors.text }]}
        accessibilityRole="text"
      >
        {label}
      </Text>
      <TextInput
        style={[
          styles.input,
          {
            backgroundColor: isDark ? colors.inputBackground : '#F5F5F5',
            color: colors.text,
            borderColor: error ? colors.error : 'transparent',
            borderWidth: error ? 1 : 0,
          },
        ]}
        placeholderTextColor={colors.textSecondary}
        autoCapitalize="none"
        autoCorrect={false}
        testID={`${testID}-input`}
        accessibilityLabel={label}
        {...textInputProps}
      />
      {error && (
        <Text
          style={[styles.errorText, { color: colors.error }]}
          testID={`${testID}-error`}
          accessibilityRole="alert"
          accessibilityLiveRegion="polite"
        >
          {error}
        </Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 8,
    letterSpacing: 0.2,
  },
  input: {
    height: 52,
    borderRadius: 12,
    paddingHorizontal: 16,
    fontSize: 16,
    ...Platform.select({
      ios: {
        paddingVertical: 14,
      },
      android: {
        paddingVertical: 12,
      },
    }),
  },
  errorText: {
    fontSize: 13,
    marginTop: 6,
    marginLeft: 4,
  },
});
