/**
 * AuthNavigator - Authentication flow stack navigator
 * React Navigation v6 - Native Stack
 */

import React from 'react';
import { createStackNavigator, StackScreenProps } from '@react-navigation/stack';
import { IntroScreen } from '../screens/IntroScreen';
import { SignupScreen } from '../screens/SignupScreen';
import { LoginScreen } from '../screens/LoginScreen';
import { ForgotPasswordScreen } from '../screens/ForgotPasswordScreen';

/**
 * Auth stack parameter list
 * Defines all screens in auth flow with their params
 */
export type AuthStackParamList = {
  Intro: undefined;
  Signup: undefined;
  Login: undefined;
  ForgotPassword: undefined;
};

/**
 * Screen props types for type-safe navigation
 */
export type IntroScreenProps = StackScreenProps<
  AuthStackParamList,
  'Intro'
>;
export type SignupScreenProps = StackScreenProps<
  AuthStackParamList,
  'Signup'
>;
export type LoginScreenProps = StackScreenProps<
  AuthStackParamList,
  'Login'
>;
export type ForgotPasswordScreenProps = StackScreenProps<
  AuthStackParamList,
  'ForgotPassword'
>;

// const Stack = createNativeStackNavigator<AuthStackParamList>();

const Stack = createStackNavigator<AuthStackParamList>();
/**
 * AuthNavigator component
 * Renders the authentication flow stack
 */
export const AuthNavigator: React.FC = () => {
  return (
    <Stack.Navigator
      initialRouteName="Intro"
      screenOptions={{
        headerShown: false,
        animation: 'slide_from_right',
        gestureEnabled: true,
        // contentStyle: { backgroundColor: 'transparent' },
      }}
    >
      <Stack.Screen
        name="Intro"
        component={IntroScreen}
        options={{
          gestureEnabled: false, // Can't swipe back from intro
        }}
      />
      <Stack.Screen name="Signup" component={SignupScreen} />
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="ForgotPassword" component={ForgotPasswordScreen} />
    </Stack.Navigator>
  );
};
