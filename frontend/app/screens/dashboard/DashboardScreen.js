import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity, SafeAreaView } from 'react-native';
import storage from '../../utils/storage';
import { colors, typography, spacing, borderRadius, shadows, gradients } from '../../styles/designTokens';

const modules = [
  {
    id: 1,
    title: 'Intro to Economics',
    credits: 20,
    progress: 25,
    image: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=300&h=200&fit=crop',
    color: '#4ECDC4'
  },
  {
    id: 2,
    title: 'Marketing Dynamics',
    credits: 20,
    progress: 25,
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=300&h=200&fit=crop',
    color: '#45B7B8'
  },
  {
    id: 3,
    title: 'Data Analytics',
    credits: 20,
    progress: 25,
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=300&h=200&fit=crop',
    color: '#96CEB4'
  },
  
   {
    id: 5,
    title: 'Python Full Course', 
    progress: 0.1,
    credits: 20,
    image: 'https://images.unsplash.com/photo-1526379095098-d400fd0bf935?q=80&w=1332&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    color: '#FFEAA7'
             
  },
];

export default function DashboardScreen({ onNavigateToClassroom }) {
  const [userProfile, setUserProfile] = useState(null);

  useEffect(() => {
    loadUserProfile();
  }, []);

  const loadUserProfile = async () => {
    try {
      const profile = await storage.getItem('@user_profile');
      if (profile) {
        setUserProfile(JSON.parse(profile));
      }
    } catch (error) {
      console.error('Error loading user profile:', error);
    }
  };

  const handleModulePress = (module) => {
    // Navigate to classroom screen
    console.log('Opening module:', module.title);
    if (onNavigateToClassroom) {
      onNavigateToClassroom();
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.profileSection}>
            <Image
              source={{ uri: userProfile?.avatar?.image || 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face' }}
              style={styles.profileImage}
            />
            <View style={styles.profileInfo}>
              <Text style={styles.welcomeText}>Welcome back!</Text>
              <Text style={styles.userName}>{userProfile?.name || 'Student'}</Text>
              {userProfile?.avatar && (
                <Text style={styles.tutorType}>
                  Learning with {userProfile.avatar.title.toLowerCase()}
                </Text>
              )}
            </View>
          </View>
          <Text style={styles.dashboardTitle}>Dashboard</Text>
        </View>

        {/* My Modules Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>My Modules</Text>

          {modules.map((module) => (
            <TouchableOpacity
              key={module.id}
              style={styles.moduleCard}
              onPress={() => handleModulePress(module)}
              activeOpacity={0.8}
            >
              <Image
                source={{ uri: module.image }}
                style={styles.moduleImage}
              />
              <View style={styles.moduleContent}>
                <Text style={styles.moduleTitle}>{module.title}</Text>
                <Text style={styles.moduleCredits}>{module.credits} credits</Text>

                <View style={styles.progressContainer}>
                  <View style={styles.progressBar}>
                    <View
                      style={[
                        styles.progressFill,
                        { width: `${module.progress}%`, backgroundColor: module.color }
                      ]}
                    />
                  </View>
                  <Text style={styles.progressText}>{module.progress}% Complete</Text>
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* Learning Achievements Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Your Learning Achievements</Text>

          <View style={styles.achievementsContainer}>
            <View style={styles.achievementCard}>
              <View style={styles.achievementIcon}>
                <Text style={styles.achievementEmoji}>🔥</Text>
              </View>
              <Text style={styles.achievementLabel}>Streak</Text>
              <Text style={styles.achievementValue}>3 Days</Text>
              <Text style={styles.achievementDescription}>
                Keep learning daily to maintain your streak!
              </Text>
            </View>

            <View style={styles.achievementCard}>
              <View style={styles.achievementIcon}>
                <Text style={styles.achievementEmoji}>🏆</Text>
              </View>
              <Text style={styles.achievementLabel}>Rewards</Text>
              <Text style={styles.achievementValue}>500 Points</Text>
              <Text style={styles.achievementDescription}>
                Earn points by completing modules and quizzes
              </Text>
            </View>
          </View>
        </View>

        {/* Bottom spacing for navigation */}
        <View style={styles.bottomSpacing} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background.secondary,
  },
  container: {
    flex: 1,
    backgroundColor: colors.background.secondary,
  },
  header: {
    backgroundColor: colors.background.primary,
    paddingTop: spacing['6xl'],
    paddingHorizontal: spacing['2xl'],
    paddingBottom: spacing['2xl'],
    borderBottomLeftRadius: borderRadius['2xl'],
    borderBottomRightRadius: borderRadius['2xl'],
    ...shadows.md,
  },
  profileSection: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  profileImage: {
    width: 50,
    height: 50,
    borderRadius: borderRadius.full,
    marginRight: spacing.md,
  },
  profileInfo: {
    flex: 1,
  },
  welcomeText: {
    fontSize: typography.fontSize.sm,
    color: colors.text.secondary,
    marginBottom: spacing.xs / 2,
  },
  userName: {
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.bold,
    color: colors.text.primary,
  },
  tutorType: {
    fontSize: typography.fontSize.xs,
    color: colors.primary[500],
    fontWeight: typography.fontWeight.medium,
    marginTop: spacing.xs / 2,
  },
  dashboardTitle: {
    fontSize: typography.fontSize['3xl'],
    fontWeight: typography.fontWeight.bold,
    color: colors.text.primary,
    textAlign: 'center',
  },
  section: {
    padding: spacing['2xl'],
  },
  sectionTitle: {
    fontSize: typography.fontSize.xl,
    fontWeight: typography.fontWeight.bold,
    color: colors.text.primary,
    marginBottom: spacing.lg,
  },
  moduleCard: {
    backgroundColor: colors.background.primary,
    borderRadius: borderRadius.xl,
    marginBottom: spacing.lg,
    ...shadows.md,
    overflow: 'hidden',
  },
  moduleImage: {
    width: '100%',
    height: 120,
    backgroundColor: colors.background.tertiary,
  },
  moduleContent: {
    padding: spacing.lg,
  },
  moduleTitle: {
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.bold,
    color: colors.text.primary,
    marginBottom: spacing.xs,
  },
  moduleCredits: {
    fontSize: typography.fontSize.sm,
    color: colors.text.secondary,
    marginBottom: spacing.md,
  },
  progressContainer: {
    gap: spacing.sm,
  },
  progressBar: {
    height: 6,
    backgroundColor: colors.border.light,
    borderRadius: borderRadius.sm,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: borderRadius.sm,
  },
  progressText: {
    fontSize: typography.fontSize.xs,
    fontWeight: typography.fontWeight.semibold,
    color: colors.text.secondary,
  },
  achievementsContainer: {
    flexDirection: 'row',
    gap: spacing.lg,
  },
  achievementCard: {
    flex: 1,
    backgroundColor: colors.background.primary,
    borderRadius: borderRadius.xl,
    padding: spacing.xl,
    alignItems: 'center',
    ...shadows.md,
  },
  achievementIcon: {
    width: 60,
    height: 60,
    borderRadius: borderRadius.full,
    backgroundColor: colors.primary[50],
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.md,
  },
  achievementEmoji: {
    fontSize: typography.fontSize['2xl'],
  },
  achievementLabel: {
    fontSize: 14,
    color: '#6b7280',
    marginBottom: 4,
  },
  achievementValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: 8,
  },
  achievementDescription: {
    fontSize: 12,
    color: '#9ca3af',
    textAlign: 'center',
    lineHeight: 16,
  },
  bottomSpacing: {
    height: 100,
  },
});
