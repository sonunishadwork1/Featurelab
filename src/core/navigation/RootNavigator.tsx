import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { RootStackParamList } from './types';
import { GreetingScreen } from '../../screens/GreetingScreen';
import { TabNavigator } from './TabNavigator';
import { AuthNavigator } from '../../features/auth/navigation/AuthNavigator';

const Stack = createStackNavigator<RootStackParamList>();

export const RootNavigator: React.FC = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        cardStyle: { backgroundColor: 'transparent' },
      }}
    >
      <Stack.Screen name="Greeting" component={GreetingScreen} />
      <Stack.Screen name="Authnav" component={AuthNavigator} />
      <Stack.Screen name="MainTabs" component={TabNavigator} />
    </Stack.Navigator>
  );
};
