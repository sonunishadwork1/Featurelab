import React from 'react';
import {
  View,
  StatusBar,
  StyleSheet,
  ViewStyle,
  ColorValue,
  StatusBarStyle,
} from 'react-native';
import { SafeAreaView, Edge } from 'react-native-safe-area-context';
import { useTheme } from '../../../core/theme/ThemeContext';

export interface ScreenWrapperProps {
  /** Screen content */
  children: React.ReactNode;
  /** Status bar style (light-content, dark-content, default) */
  statusBarStyle?: StatusBarStyle;
  /** Status bar background color (Android only) */
  statusBarColor?: ColorValue;
  /** Translucent status bar (Android only) */
  statusBarTranslucent?: boolean;
  /** Hide status bar completely */
  hideStatusBar?: boolean;
  /** Screen background color */
  backgroundColor?: ColorValue;
  /** Use SafeAreaView wrapper */
  useSafeArea?: boolean;
  /** Safe area edges to apply */
  safeAreaEdges?: Edge[];
  /** Additional container styles */
  style?: ViewStyle;
  /** Test identifier */
  testID?: string;
  /** Accessibility label */
  accessibilityLabel?: string;
}

export const ScreenWrapper: React.FC<ScreenWrapperProps> = ({
  children,
  statusBarStyle,
  statusBarColor,
  statusBarTranslucent = false,
  hideStatusBar = false,
  backgroundColor,
  useSafeArea = true,
  safeAreaEdges = ['top', 'bottom', 'left', 'right'],
  style,
  testID = 'screen-wrapper',
  accessibilityLabel,
}) => {
  const { colors, isDark } = useTheme();

  // Determine status bar style based on theme if not provided
  const finalStatusBarStyle =
    statusBarStyle || (isDark ? 'light-content' : 'dark-content');

  // Determine background color based on theme if not provided
  const finalBackgroundColor = backgroundColor || colors.background;

  // Determine status bar color (Android only)
  const finalStatusBarColor = statusBarColor || colors.background;

  const containerStyle: ViewStyle = {
    flex: 1,
    backgroundColor: finalBackgroundColor,
    ...(style || {}),
  };

  const Container = useSafeArea ? SafeAreaView : View;

  return (
    <>
      <StatusBar
        barStyle={finalStatusBarStyle}
        backgroundColor={finalStatusBarColor}
        translucent={statusBarTranslucent}
        hidden={hideStatusBar}
      />
      <Container
        style={containerStyle}
        edges={useSafeArea ? safeAreaEdges : undefined}
        testID={testID}
        accessibilityLabel={accessibilityLabel}
      >
        {children}
      </Container>
    </>
  );
};

const styles = StyleSheet.create({});
