import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { ScreenWrapper } from '../../shared/ui/ScreenWrapper';
import { useTheme } from '../../core/theme/ThemeContext';

export const HomeScreen: React.FC = () => {
  const { colors } = useTheme();

  return (
    <ScreenWrapper
      testID="home-screen"
      accessibilityLabel="Home Screen"
    >
      <ScrollView
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Text style={[styles.title, { color: colors.text }]}>Home</Text>
          <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
            Welcome to your dashboard
          </Text>
        </View>

        <View style={styles.content}>
          {/* Card 1 */}
          <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <Text style={[styles.cardTitle, { color: colors.text }]}>
              📊 Overview
            </Text>
            <Text style={[styles.cardText, { color: colors.textSecondary }]}>
              Your daily stats and activity
            </Text>
          </View>

          {/* Card 2 */}
          <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <Text style={[styles.cardTitle, { color: colors.text }]}>
              🚀 Quick Actions
            </Text>
            <Text style={[styles.cardText, { color: colors.textSecondary }]}>
              Access your most used features
            </Text>
          </View>

          {/* Card 3 */}
          <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <Text style={[styles.cardTitle, { color: colors.text }]}>
              📈 Progress
            </Text>
            <Text style={[styles.cardText, { color: colors.textSecondary }]}>
              Track your achievements
            </Text>
          </View>
        </View>
      </ScrollView>
    </ScreenWrapper>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    paddingVertical: 24,
  },
  header: {
    marginBottom: 32,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
  },
  content: {
    gap: 16,
  },
  card: {
    padding: 20,
    borderRadius: 16,
    borderWidth: 1,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 8,
  },
  cardText: {
    fontSize: 14,
    lineHeight: 20,
  },
});
