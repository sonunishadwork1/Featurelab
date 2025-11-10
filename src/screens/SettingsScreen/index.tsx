import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Switch,
} from 'react-native';
import { ScreenWrapper } from '../../shared/ui/ScreenWrapper';
import { useTheme } from '../../core/theme/ThemeContext';

interface SettingItem {
  id: string;
  icon: string;
  title: string;
  subtitle?: string;
  type: 'navigate' | 'toggle';
  value?: boolean;
}

export const SettingsScreen: React.FC = () => {
  const { colors, isDark, toggleTheme } = useTheme();

  const settingsSections = [
    {
      title: 'Preferences',
      items: [
        {
          id: 'dark_mode',
          icon: '🌙',
          title: 'Dark Mode',
          subtitle: 'Toggle dark theme',
          type: 'toggle' as const,
          value: isDark,
        },
        {
          id: 'notifications',
          icon: '🔔',
          title: 'Notifications',
          subtitle: 'Manage notification preferences',
          type: 'navigate' as const,
        },
        {
          id: 'language',
          icon: '🌐',
          title: 'Language',
          subtitle: 'English',
          type: 'navigate' as const,
        },
      ],
    },
    {
      title: 'Account',
      items: [
        {
          id: 'profile',
          icon: '👤',
          title: 'Edit Profile',
          subtitle: 'Update your information',
          type: 'navigate' as const,
        },
        {
          id: 'privacy',
          icon: '🔒',
          title: 'Privacy & Security',
          subtitle: 'Manage your privacy settings',
          type: 'navigate' as const,
        },
        {
          id: 'password',
          icon: '🔑',
          title: 'Change Password',
          subtitle: 'Update your password',
          type: 'navigate' as const,
        },
      ],
    },
    {
      title: 'Support',
      items: [
        {
          id: 'help',
          icon: '❓',
          title: 'Help Center',
          subtitle: 'Get help and support',
          type: 'navigate' as const,
        },
        {
          id: 'about',
          icon: 'ℹ️',
          title: 'About',
          subtitle: 'App version 1.0.0',
          type: 'navigate' as const,
        },
        {
          id: 'terms',
          icon: '📄',
          title: 'Terms & Conditions',
          subtitle: 'Read our terms',
          type: 'navigate' as const,
        },
      ],
    },
  ];

  const handleToggle = (itemId: string) => {
    if (itemId === 'dark_mode') {
      toggleTheme();
    }
  };

  const handleNavigate = (itemId: string) => {
    console.log('Navigate to:', itemId);
    // Navigation logic will be implemented here
  };

  const renderSettingItem = (item: SettingItem) => {
    if (item.type === 'toggle') {
      return (
        <View
          key={item.id}
          style={[
            styles.settingItem,
            { backgroundColor: colors.card, borderColor: colors.border },
          ]}
        >
          <View style={styles.settingLeft}>
            <Text style={styles.settingIcon}>{item.icon}</Text>
            <View style={styles.settingTextContainer}>
              <Text style={[styles.settingTitle, { color: colors.text }]}>
                {item.title}
              </Text>
              {item.subtitle && (
                <Text
                  style={[styles.settingSubtitle, { color: colors.textSecondary }]}
                >
                  {item.subtitle}
                </Text>
              )}
            </View>
          </View>
          <Switch
            value={item.value}
            onValueChange={() => handleToggle(item.id)}
            trackColor={{ false: colors.border, true: colors.primary }}
            thumbColor="#FFFFFF"
          />
        </View>
      );
    }

    return (
      <TouchableOpacity
        key={item.id}
        style={[
          styles.settingItem,
          { backgroundColor: colors.card, borderColor: colors.border },
        ]}
        onPress={() => handleNavigate(item.id)}
        activeOpacity={0.7}
      >
        <View style={styles.settingLeft}>
          <Text style={styles.settingIcon}>{item.icon}</Text>
          <View style={styles.settingTextContainer}>
            <Text style={[styles.settingTitle, { color: colors.text }]}>
              {item.title}
            </Text>
            {item.subtitle && (
              <Text
                style={[styles.settingSubtitle, { color: colors.textSecondary }]}
              >
                {item.subtitle}
              </Text>
            )}
          </View>
        </View>
        <Text style={[styles.chevron, { color: colors.textSecondary }]}>›</Text>
      </TouchableOpacity>
    );
  };

  return (
    <ScreenWrapper
      testID="settings-screen"
      accessibilityLabel="Settings Screen"
    >
      <ScrollView
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Text style={[styles.title, { color: colors.text }]}>Settings</Text>
        </View>

        {settingsSections.map(section => (
          <View key={section.title} style={styles.section}>
            <Text style={[styles.sectionTitle, { color: colors.textSecondary }]}>
              {section.title}
            </Text>
            <View style={styles.sectionContent}>
              {section.items.map(item => renderSettingItem(item))}
            </View>
          </View>
        ))}

        <TouchableOpacity
          style={[styles.logoutButton, { backgroundColor: colors.error }]}
          activeOpacity={0.8}
        >
          <Text style={styles.logoutText}>Log Out</Text>
        </TouchableOpacity>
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
    marginBottom: 24,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
  },
  section: {
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '600',
    textTransform: 'uppercase',
    marginBottom: 12,
    paddingHorizontal: 4,
  },
  sectionContent: {
    gap: 12,
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  settingIcon: {
    fontSize: 24,
    marginRight: 16,
  },
  settingTextContainer: {
    flex: 1,
  },
  settingTitle: {
    fontSize: 16,
    fontWeight: '500',
    marginBottom: 2,
  },
  settingSubtitle: {
    fontSize: 13,
  },
  chevron: {
    fontSize: 24,
    marginLeft: 8,
  },
  logoutButton: {
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 24,
    marginBottom: 32,
  },
  logoutText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
});
