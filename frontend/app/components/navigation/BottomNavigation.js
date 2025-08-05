import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { colors, typography, spacing, shadows } from '../../styles/designTokens';

const tabs = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    icon: <Ionicons name="home-outline" size={24} color="black" />,
  },
  {
    id: 'modules',
    label: 'Modules',
    icon: <Ionicons name="book-outline" size={24} color="black" />,
  },
  {
    id: 'profile',
    label: 'Profile',
    icon: <Ionicons name="person-outline" size={24} color="black" />,
  },
];

export default function BottomNavigation({ activeTab = 'dashboard', onTabPress }) {
  return (
    <View style={styles.container}>
      {tabs.map((tab) => (
        <TouchableOpacity
          key={tab.id}
          style={[
            styles.tab,
            activeTab === tab.id && styles.activeTab
          ]}
          onPress={() => onTabPress(tab.id)}
          activeOpacity={0.7}
        >
          <Text style={[
            styles.tabIcon,
            activeTab === tab.id && styles.activeTabIcon
          ]}>
            {tab.icon}
          </Text>
          <Text style={[
            styles.tabLabel,
            activeTab === tab.id && styles.activeTabLabel
          ]}>
            {tab.label}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: colors.background.primary,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    borderTopWidth: 1,
    borderTopColor: colors.border.light,
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    ...shadows.lg,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: spacing.sm,
  },
  activeTab: {
    // Active tab styling handled by text colors
  },
  tabIcon: {
    fontSize: 20,
    marginBottom: spacing.xs,
    opacity: 0.6,
  },
  activeTabIcon: {
    opacity: 1,
  },
  tabLabel: {
    fontSize: typography.fontSize.xs,
    color: colors.text.secondary,
    fontWeight: typography.fontWeight.medium,
  },
  activeTabLabel: {
    color: colors.primary[500],
    fontWeight: typography.fontWeight.semibold,
  },
});
