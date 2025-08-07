import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Image, SafeAreaView } from 'react-native';
import { colors, typography, spacing, borderRadius, shadows } from '../../styles/designTokens';
import Icon from 'react-native-vector-icons/Ionicons';
export default function DashboardScreen({ navigation, userProfile, onCoursePress }) {
  const [courses, setCourses] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!userProfile?.id) {
      setError('Please log in to view your courses.');
      setIsLoading(false);
      return;
    }

    const fetchCourses = async () => {
      try {
        setIsLoading(true);
        setError(null);
        const res = await fetch(`http://127.0.0.1:5001/courses?user_id=${userProfile.id}`);
        const data = await res.json();
        if (data.error) throw new Error(data.error);
        setCourses(data);
      } catch (err) {
        console.error("Failed to fetch courses:", err);
        setError("Failed to load courses. Please try again.");
      } finally {
        setIsLoading(false);
      }
    };

    fetchCourses();
  }, [userProfile?.id]);

  const handleCoursePress = (course) => {
    console.log('Opening course:', course.name);
    if (onCoursePress) {
      onCoursePress(course.id);
    }
  };

  const renderCourse = ({ item }) => (

    <TouchableOpacity
      style={styles.moduleCard}
      onPress={() => handleCoursePress(item)}
      activeOpacity={0.8}
      accessibilityLabel={`Open ${item.name} course, ${item.progress}% complete`}
    >
      <Image
        source={{ uri: `http://127.0.0.1:5001/${item.thumbnail_url}` }}
        style={styles.moduleImage}
        defaultSource={{ uri: 'https://via.placeholder.com/300x120' }}
      />
      <View style={styles.moduleContent}>
        <Text style={styles.moduleTitle}>{item.name}</Text>
        <Text style={styles.moduleDescription} numberOfLines={2}>
          {item.description || 'No description available'}
        </Text>
        <Text style={styles.moduleCredits}>{item.credits} credits</Text>
        <View style={styles.progressContainer}>
          <View style={styles.progressBar}>
            <View
              style={[styles.progressFill, { width: `${item.progress}%` }]}
            />
          </View>
          <Text style={styles.progressText}>{Math.round(item.progress)}% Complete</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
  console.log('Courses:', courses);

  return (
    <SafeAreaView style={styles.safeArea}>
      <FlatList
        data={courses}
        renderItem={renderCourse}
        keyExtractor={(item) => item.id.toString()}
        ListHeaderComponent={
          <>
            <View style={styles.header}>
              <View style={styles.profileSection}>
                {userProfile?.avatar?.image ? <Image
                  source={{ uri: userProfile?.avatar?.image || 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face' }}
                  style={styles.profileImage}
                /> :
                  <Icon name="person-circle-outline" size={40} color="black" />
                }
                <View style={styles.profileInfo}>
                  <Text style={styles.welcomeText}>Welcome back!</Text>
                  <Text style={styles.userName}>{userProfile?.name || 'Student'}</Text>
                  {userProfile?.tutor && (
                    <Text style={styles.tutorType}>
                      Learning with {userProfile.tutor.title.toLowerCase()}
                    </Text>
                  )}
                </View>
              </View>
            </View>
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>My Modules</Text>
              {isLoading && (
                <Text style={styles.loadingText}>Loading courses...</Text>
              )}
              {error && (
                <Text style={styles.errorText}>{error}</Text>
              )}
            </View>
          </>
        }
        ListFooterComponent={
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
            <View style={styles.bottomSpacing} />
          </View>
        }
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background.secondary,
  },
  container: {
    flexGrow: 1,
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
    marginHorizontal: spacing.lg,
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
  moduleDescription: {
    fontSize: typography.fontSize.sm,
    color: colors.text.secondary,
    marginBottom: spacing.sm,
    lineHeight: typography.lineHeight.normal * typography.fontSize.sm,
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
    backgroundColor: colors.primary[500],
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
    fontSize: typography.fontSize.sm,
    color: colors.text.secondary,
    marginBottom: spacing.xs,
  },
  achievementValue: {
    fontSize: typography.fontSize.xl,
    fontWeight: typography.fontWeight.bold,
    color: colors.text.primary,
    marginBottom: spacing.sm,
  },
  achievementDescription: {
    fontSize: typography.fontSize.xs,
    color: colors.text.secondary,
    textAlign: 'center',
    lineHeight: typography.lineHeight.normal * typography.fontSize.xs,
  },
  bottomSpacing: {
    height: 100,
  },
  loadingText: {
    fontSize: typography.fontSize.base,
    color: colors.text.secondary,
    textAlign: 'center',
    marginBottom: spacing.lg,
  },
  errorText: {
    fontSize: typography.fontSize.base,
    color: colors.error,
    textAlign: 'center',
    marginBottom: spacing.lg,
  },
});