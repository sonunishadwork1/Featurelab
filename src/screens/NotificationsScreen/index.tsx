import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { ScreenWrapper } from '../../shared/ui/ScreenWrapper';
import { useTheme } from '../../core/theme/ThemeContext';

interface Notification {
  id: string;
  title: string;
  message: string;
  time: string;
  read: boolean;
}

const mockNotifications: Notification[] = [
  {
    id: '1',
    title: 'Welcome!',
    message: 'Thanks for joining our app. Explore and enjoy!',
    time: '2 min ago',
    read: false,
  },
  {
    id: '2',
    title: 'New Update Available',
    message: 'Version 2.0 is here with exciting features',
    time: '1 hour ago',
    read: false,
  },
  {
    id: '3',
    title: 'Reminder',
    message: 'Don\'t forget to complete your profile',
    time: '3 hours ago',
    read: true,
  },
  {
    id: '4',
    title: 'Achievement Unlocked',
    message: 'You\'ve completed your first week!',
    time: 'Yesterday',
    read: true,
  },
];

export const NotificationsScreen: React.FC = () => {
  const { colors } = useTheme();

  return (
    <ScreenWrapper
      testID="notifications-screen"
      accessibilityLabel="Notifications Screen"
    >
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={[styles.title, { color: colors.text }]}>
            Notifications
          </Text>
          <View style={[styles.badge, { backgroundColor: colors.notification }]}>
            <Text style={styles.badgeText}>
              {mockNotifications.filter(n => !n.read).length}
            </Text>
          </View>
        </View>

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.listContainer}
        >
          {mockNotifications.map(notification => (
            <View
              key={notification.id}
              style={[
                styles.notificationCard,
                {
                  backgroundColor: notification.read
                    ? colors.card
                    : colors.foreground,
                  borderColor: colors.border,
                },
              ]}
            >
              <View style={styles.notificationContent}>
                <View style={styles.notificationHeader}>
                  <Text style={[styles.notificationTitle, { color: colors.text }]}>
                    {notification.title}
                  </Text>
                  {!notification.read && (
                    <View
                      style={[styles.unreadDot, { backgroundColor: colors.primary }]}
                    />
                  )}
                </View>
                <Text
                  style={[styles.notificationMessage, { color: colors.textSecondary }]}
                >
                  {notification.message}
                </Text>
                <Text style={[styles.notificationTime, { color: colors.textSecondary }]}>
                  {notification.time}
                </Text>
              </View>
            </View>
          ))}
        </ScrollView>
      </View>
    </ScreenWrapper>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 24,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    marginRight: 12,
  },
  badge: {
    width: 28,
    height: 28,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },
  badgeText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: 'bold',
  },
  listContainer: {
    paddingBottom: 24,
  },
  notificationCard: {
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    borderWidth: 1,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  notificationContent: {
    flex: 1,
  },
  notificationHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  notificationTitle: {
    fontSize: 16,
    fontWeight: '600',
    flex: 1,
  },
  unreadDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginLeft: 8,
  },
  notificationMessage: {
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 6,
  },
  notificationTime: {
    fontSize: 12,
  },
});
