import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity, SafeAreaView } from 'react-native';
import storage from '../../utils/storage';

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
    id: 4,
    title: 'Technology and Innovation',
    credits: 20,
    progress: 25,
    image: 'https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=300&h=200&fit=crop',
    color: '#FFEAA7'
  }
];

export default function DashboardScreen({ navigation }) {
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
    // Navigate to module details
    console.log('Opening module:', module.title);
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
    backgroundColor: '#f8fafc',
  },
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  header: {
    backgroundColor: '#ffffff',
    paddingTop: 60,
    paddingHorizontal: 24,
    paddingBottom: 24,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  profileSection: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  profileImage: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginRight: 12,
  },
  profileInfo: {
    flex: 1,
  },
  welcomeText: {
    fontSize: 14,
    color: '#6b7280',
    marginBottom: 2,
  },
  userName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1f2937',
  },
  tutorType: {
    fontSize: 12,
    color: '#4ECDC4',
    fontWeight: '500',
    marginTop: 2,
  },
  dashboardTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1f2937',
    textAlign: 'center',
  },
  section: {
    padding: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: 16,
  },
  moduleCard: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
    overflow: 'hidden',
  },
  moduleImage: {
    width: '100%',
    height: 120,
    backgroundColor: '#f3f4f6',
  },
  moduleContent: {
    padding: 16,
  },
  moduleTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: 4,
  },
  moduleCredits: {
    fontSize: 14,
    color: '#6b7280',
    marginBottom: 12,
  },
  progressContainer: {
    gap: 8,
  },
  progressBar: {
    height: 6,
    backgroundColor: '#e5e7eb',
    borderRadius: 3,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 3,
  },
  progressText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#374151',
  },
  achievementsContainer: {
    flexDirection: 'row',
    gap: 16,
  },
  achievementCard: {
    flex: 1,
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  achievementIcon: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#f0f9ff',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  achievementEmoji: {
    fontSize: 24,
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
