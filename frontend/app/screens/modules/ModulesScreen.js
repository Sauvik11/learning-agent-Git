import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image } from 'react-native';
import { colors, typography, spacing, borderRadius, shadows } from '../../styles/designTokens';


export default function ModulesScreen({ onNavigateToClassroom, onModulePress, userProfile }) {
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
    if (onModulePress) {
      onModulePress(course.id);
    }
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <Text style={styles.title}>Modules</Text>
        <Text style={styles.subtitle}>Manage your learning preferences</Text>
        {isLoading && (
          <Text style={styles.loadingText}>Loading courses...</Text>
        )}
        {error && (
          <Text style={styles.errorText}>{error}</Text>
        )}
      </View>

      <View style={styles.modulesContainer} accessible={true} accessibilityLabel="Modules">
        {courses.map((item, index) => (
          <TouchableOpacity
            style={styles.moduleCard}
            onPress={() => handleCoursePress(item)}
            activeOpacity={0.8}
            accessibilityLabel={`Open ${item.name} module, ${item.progress}% complete`}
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
        ))}
      </View>

      <View style={styles.bottomSpacing} />
    </ScrollView>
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
  title: {
    fontSize: typography.fontSize['3xl'],
    fontWeight: typography.fontWeight.bold,
    color: colors.text.primary,
    textAlign: 'center',
    marginBottom: spacing.sm,
  },
  subtitle: {
    fontSize: typography.fontSize.base,
    color: colors.text.secondary,
    textAlign: 'center',
  },
  profileSection: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  modulesContainer: {
    paddingVertical: spacing['2xl'],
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
  modulesTitle: {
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
