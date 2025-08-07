import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image, SafeAreaView, ActivityIndicator } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { colors, typography, spacing, borderRadius, shadows } from '../../styles/designTokens';
import { coursesData } from '../../data/coursesData';

export default function LessonDetailScreen({ courseId, onNavigateToClassroom, onGoBack }) {
  const [selectedFilter, setSelectedFilter] = useState('Ongoing');
  const [modules, setModules] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  // Find the course data from static data for UI elements
  const courseData = coursesData.find(course => course.id === courseId);

  useEffect(() => {
    fetchModules();
  }, [courseId]);

  const fetchModules = async () => {
    try {
      setIsLoading(true);
      setError(null);

      // For now, use a default user_id. In a real app, this would come from auth context
      const userId = 1;
      const response = await fetch(`http://127.0.0.1:5001/course_module_data?user_id=${userId}&course_id=${courseId}`);

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();

      if (data.error) {
        throw new Error(data.error);
      }

      setModules(data);
    } catch (error) {
      console.error('Failed to fetch modules:', error);
      setError(error.message);
      // Fallback to static data if API fails
      if (courseData && courseData.modules) {
        setModules(courseData.modules);
      }
    } finally {
      setIsLoading(false);
    }
  };

  if (!courseData) {
    return (
      <SafeAreaView style={styles.container}>
        <Text>Course not found</Text>
      </SafeAreaView>
    );
  }

  if (isLoading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#4ECDC4" />
          <Text style={styles.loadingText}>Loading modules...</Text>
        </View>
      </SafeAreaView>
    );
  }

  const handleLessonPress = (lesson) => {
    console.log('Opening lesson:', lesson.title);
    if (onNavigateToClassroom) {
      onNavigateToClassroom();
    }
  };

  // Convert API modules to lessons format for display
  const allLessons = modules.map((module, index) => ({
    id: module.id,
    title: module.title,
    duration: module.estimated_time || '25 Min',
    progress: Math.round(module.progress || 0),
    status: (module.progress || 0) >= 100 ? 'complete' : 'incomplete',
    image: courseData?.image || `https://images.unsplash.com/photo-${1500000000000 + module.id}?w=300&h=200&fit=crop`,
    description: module.about || 'Learn the fundamentals and key concepts.'
  }));

  const filteredLessons = allLessons.filter(lesson => {
    if (selectedFilter === 'Completed') {
      return lesson.status === 'complete';
    } else if (selectedFilter === 'Ongoing') {
      return lesson.status === 'incomplete';
    }
    return true;
  });

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={onGoBack} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color={colors.text.primary} />
        </TouchableOpacity>
        <View style={styles.headerContent}>
          <Image
            source={{ uri: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=200&fit=crop' }}
            style={styles.avatarImage}
          />
          <Text style={styles.headerTitle}>{courseData.title}</Text>
        </View>
      </View>

      {/* Course Image */}
      <View style={styles.moduleImageContainer}>
        <Image
          source={{ uri: courseData.image }}
          style={styles.moduleImage}
        />
      </View>

      {/* Filter Buttons */}
      <View style={styles.filterContainer}>
        <TouchableOpacity
          style={[
            styles.filterButton,
            selectedFilter === 'Completed' ? styles.filterButtonActive : styles.filterButtonInactive
          ]}
          onPress={() => setSelectedFilter('Completed')}
        >
          <Text style={[
            styles.filterButtonText,
            selectedFilter === 'Completed' ? styles.filterButtonTextActive : styles.filterButtonTextInactive
          ]}>
            Completed
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.filterButton,
            selectedFilter === 'Ongoing' ? styles.filterButtonActive : styles.filterButtonInactive
          ]}
          onPress={() => setSelectedFilter('Ongoing')}
        >
          <Text style={[
            styles.filterButtonText,
            selectedFilter === 'Ongoing' ? styles.filterButtonTextActive : styles.filterButtonTextInactive
          ]}>
            Ongoing
          </Text>
        </TouchableOpacity>
      </View>

      {/* Lessons List */}
      <ScrollView style={styles.lessonsContainer} showsVerticalScrollIndicator={false}>
        {filteredLessons.map((lesson, index) => (
          <TouchableOpacity
            key={lesson.id}
            style={styles.lessonCard}
            onPress={() => handleLessonPress(lesson)}
            activeOpacity={0.8}
          >
            <Image
              source={{ uri: lesson.image || `https://images.unsplash.com/photo-${1500000000000 + lesson.id}?w=300&h=200&fit=crop` }}
              style={styles.lessonImage}
            />

            <View style={styles.lessonContent}>
              <View style={styles.lessonHeader}>
                <Text style={styles.lessonTitle}>{lesson.title}</Text>
                {lesson.status === 'complete' && (
                  <View style={styles.completedIndicator}>
                    <Text style={styles.completedIndicatorText}>M</Text>
                  </View>
                )}
              </View>

              <Text style={styles.lessonDuration}>{lesson.duration}</Text>
              <Text style={styles.lessonProgress}>
                {lesson.progress}% Complete | Lesson {index + 1}
              </Text>
            </View>
          </TouchableOpacity>
        ))}

        {filteredLessons.length === 0 && (
          <View style={styles.emptyState}>
            <Text style={styles.emptyStateText}>
              No {selectedFilter.toLowerCase()} lessons found
            </Text>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    backgroundColor: colors.background.primary,
  },
  backButton: {
    padding: spacing.sm,
    marginRight: spacing.md,
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  avatarImage: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: spacing.md,
  },
  headerTitle: {
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.semibold,
    color: colors.text.primary,
    flex: 1,
  },
  moduleImageContainer: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
  },
  moduleImage: {
    width: '100%',
    height: 180,
    borderRadius: borderRadius.lg,
    resizeMode: 'cover',
  },
  filterContainer: {
    flexDirection: 'row',
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.lg,
    gap: spacing.md,
  },
  filterButton: {
    flex: 1,
    paddingVertical: spacing.md,
    borderRadius: borderRadius.full,
    alignItems: 'center',
    borderWidth: 1,
  },
  filterButtonActive: {
    backgroundColor: '#1e293b',
    borderColor: '#1e293b',
  },
  filterButtonInactive: {
    backgroundColor: 'transparent',
    borderColor: '#e2e8f0',
  },
  filterButtonText: {
    fontSize: typography.fontSize.md,
    fontWeight: typography.fontWeight.medium,
  },
  filterButtonTextActive: {
    color: colors.background.primary,
  },
  filterButtonTextInactive: {
    color: colors.text.secondary,
  },
  lessonsContainer: {
    flex: 1,
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing['7xl'],
  },
  lessonCard: {
    flexDirection: 'row',
    backgroundColor: colors.background.primary,
    borderRadius: borderRadius.lg,
    marginBottom: spacing.lg,
    ...shadows.sm,
    overflow: 'hidden',
  },
  lessonImage: {
    width: 80,
    height: 80,
    resizeMode: 'cover',
  },
  lessonContent: {
    flex: 1,
    padding: spacing.md,
  },
  lessonHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: spacing.xs,
  },
  lessonTitle: {
    fontSize: typography.fontSize.md,
    fontWeight: typography.fontWeight.semibold,
    color: colors.text.primary,
    flex: 1,
    marginRight: spacing.sm,
  },
  completedIndicator: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#FF6B6B',
    alignItems: 'center',
    justifyContent: 'center',
  },
  completedIndicatorText: {
    color: colors.background.primary,
    fontSize: typography.fontSize.xs,
    fontWeight: typography.fontWeight.bold,
  },
  lessonDuration: {
    fontSize: typography.fontSize.sm,
    color: colors.text.secondary,
    marginBottom: spacing.xs,
  },
  lessonProgress: {
    fontSize: typography.fontSize.xs,
    color: colors.text.secondary,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: spacing.xl,
  },
  emptyStateText: {
    fontSize: typography.fontSize.md,
    color: colors.text.secondary,
    textAlign: 'center',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: spacing.xl,
  },
  loadingText: {
    fontSize: typography.fontSize.md,
    color: colors.text.secondary,
    marginTop: spacing.md,
    textAlign: 'center',
  },
});
