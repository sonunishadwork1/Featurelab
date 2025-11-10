import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Animated,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../../core/navigation/types';
import { ScreenWrapper } from '../../shared/ui/ScreenWrapper';
import { useTheme } from '../../core/theme/ThemeContext';

type GreetingScreenNavigationProp = StackNavigationProp<
  RootStackParamList,
  'Greeting'
>;

const { width, height } = Dimensions.get('window');

const GREETING_QUOTES = [
  'Every day is a fresh start.',
  'Believe in yourself and magic will happen.',
  'Your potential is endless.',
  'Dream big, work hard, stay focused.',
  'Make today amazing!',
  'You are stronger than you think.',
  'Success starts with self-belief.',
];

export const GreetingScreen: React.FC = () => {
  const navigation = useNavigation<GreetingScreenNavigationProp>();
  const { colors } = useTheme();

  // Animation values
  const welcomeOpacity = useRef(new Animated.Value(0)).current;
  const quoteOpacity = useRef(new Animated.Value(0)).current;
  const buttonOpacity = useRef(new Animated.Value(0)).current;
  const welcomeScale = useRef(new Animated.Value(0.5)).current;

  const [randomQuote] = useState(
    GREETING_QUOTES[Math.floor(Math.random() * GREETING_QUOTES.length)],
  );

  useEffect(() => {
    // Sequence of animations
    Animated.sequence([
      // Step 1: Welcome text fades in with scale
      Animated.parallel([
        Animated.timing(welcomeOpacity, {
          toValue: 1,
          duration: 800,
          useNativeDriver: true,
        }),
        Animated.spring(welcomeScale, {
          toValue: 1,
          friction: 4,
          useNativeDriver: true,
        }),
      ]),
      // Step 2: Hold for 2 seconds
      Animated.delay(2000),
      // Step 3: Welcome text fades out
      Animated.timing(welcomeOpacity, {
        toValue: 0,
        duration: 600,
        useNativeDriver: true,
      }),
      // Step 4: Quote fades in
      Animated.timing(quoteOpacity, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      // Step 5: Button fades in after a short delay
      Animated.delay(500),
      Animated.timing(buttonOpacity, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }),
    ]).start();
  }, [welcomeOpacity, welcomeScale, quoteOpacity, buttonOpacity]);

  const handleGoToHome = () => {
    navigation.replace('Authnav', { screen: 'Intro' });
  };

  return (
    <ScreenWrapper
      testID="greeting-screen"
      accessibilityLabel="Greeting Screen"
      statusBarStyle="dark-content"
    >
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        {/* Welcome Text */}
        <Animated.View
          style={[
            styles.welcomeContainer,
            {
              opacity: welcomeOpacity,
              transform: [{ scale: welcomeScale }],
            },
          ]}
        >
          <Text style={[styles.welcomeText, { color: colors.text }]}>
            {`Welcome\nto the\nFeatureLab`}
          </Text>
        </Animated.View>

        {/* Quote and Button */}
        <Animated.View
          style={[styles.quoteContainer, { opacity: quoteOpacity }]}
        >
          <Text style={[styles.quoteText, { color: colors.textSecondary }]}>
            {randomQuote}
          </Text>
          <Animated.View style={{ opacity: buttonOpacity }}>
            <TouchableOpacity
              style={[styles.button, { backgroundColor: colors.primary }]}
              onPress={handleGoToHome}
              activeOpacity={0.8}
              accessibilityLabel="Go to Next screen"
              accessibilityRole="button"
            >
              <Text style={styles.buttonText}>Go to Home</Text>
            </TouchableOpacity>
          </Animated.View>
        </Animated.View>
      </View>
    </ScreenWrapper>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 32,
  },
  welcomeContainer: {
    position: 'absolute',
    justifyContent: 'center',
    alignItems: 'center',
  },
  welcomeText: {
    fontSize: 56,
    fontWeight: 'bold',
    textAlign: 'center',
    letterSpacing: 1,
  },
  quoteContainer: {
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  quoteText: {
    fontSize: 24,
    textAlign: 'center',
    marginBottom: 48,
    fontWeight: '500',
    lineHeight: 34,
  },
  button: {
    paddingHorizontal: 48,
    paddingVertical: 16,
    borderRadius: 12,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 4.65,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '600',
    textAlign: 'center',
  },
});
