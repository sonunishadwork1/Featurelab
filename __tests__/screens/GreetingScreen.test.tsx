import React from 'react';
import { render } from '@testing-library/react-native';
import { NavigationContainer } from '@react-navigation/native';
import { GreetingScreen } from '../../src/screens/GreetingScreen';
import { ThemeProvider } from '../../src/core/theme/ThemeContext';

// Mock react-native-safe-area-context
jest.mock('react-native-safe-area-context', () => {
  const inset = { top: 0, right: 0, bottom: 0, left: 0 };
  return {
    SafeAreaProvider: ({ children }: { children: React.ReactNode }) => children,
    SafeAreaView: ({ children }: { children: React.ReactNode }) => children,
    useSafeAreaInsets: () => inset,
    useSafeAreaFrame: () => ({ x: 0, y: 0, width: 390, height: 844 }),
  };
});

const renderWithProviders = (component: React.ReactElement) => {
  return render(
    <ThemeProvider>
      <NavigationContainer>{component}</NavigationContainer>
    </ThemeProvider>
  );
};

describe('GreetingScreen', () => {
  it('renders correctly', () => {
    const { getByTestId } = renderWithProviders(<GreetingScreen />);
    expect(getByTestId('greeting-screen')).toBeTruthy();
  });

  it('displays welcome text', () => {
    const { getByText } = renderWithProviders(<GreetingScreen />);
    expect(getByText('Welcome')).toBeTruthy();
  });

  it('displays a greeting quote', () => {
    const { getByText } = renderWithProviders(<GreetingScreen />);
    // Check if any of the possible quotes is present
    const quotes = [
      'Every day is a fresh start.',
      'Believe in yourself and magic will happen.',
      'Your potential is endless.',
      'Dream big, work hard, stay focused.',
      'Make today amazing!',
      'You are stronger than you think.',
      'Success starts with self-belief.',
    ];
    
    let foundQuote = false;
    quotes.forEach(quote => {
      try {
        getByText(quote);
        foundQuote = true;
      } catch {
        // Quote not found, try next
      }
    });
    
    expect(foundQuote).toBe(true);
  });

  it('displays Go to Home button', () => {
    const { getByText } = renderWithProviders(<GreetingScreen />);
    expect(getByText('Go to Home')).toBeTruthy();
  });

  it('has correct accessibility label', () => {
    const { getByLabelText } = renderWithProviders(<GreetingScreen />);
    expect(getByLabelText('Greeting Screen')).toBeTruthy();
  });
});
