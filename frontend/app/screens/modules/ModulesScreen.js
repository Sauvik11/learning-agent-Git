import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image } from 'react-native';
import { colors, typography, spacing, borderRadius, shadows } from '../../styles/designTokens';
import { coursesData, getCourseById } from '../../data/coursesData';

// Default modules when no course is selected
const defaultModules = [
  {
    id: 1,
    title: 'Intro to Economics',
    credits: 20,
    progress: 25,
    image: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=300&h=200&fit=crop',
    color: '#4ECDC4',
    description: 'Learn the fundamentals of economic principles and market dynamics.'
  },
  {
    id: 2,
    title: 'Marketing Dynamics',
    credits: 20,
    progress: 25,
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=300&h=200&fit=crop',
    color: '#45B7B8',
    description: 'Explore modern marketing strategies and consumer behavior.'
  },
  {
    id: 3,
    title: 'Data Analytics',
    credits: 20,
    progress: 25,
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=300&h=200&fit=crop',
    color: '#96CEB4',
    description: 'Master data analysis techniques and statistical methods.'
  },
  {
    id: 4,
    title: 'Technology and Innovation',
    credits: 20,
    progress: 25,
    image: 'https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=300&h=200&fit=crop',
    color: '#FFEAA7',
    description: 'Discover emerging technologies and innovation frameworks.'
  }
];

export default function ModulesScreen({ onNavigateToClassroom, selectedCourseId }) {
  const [modules, setModules] = useState(defaultModules);
  const [courseName, setCourseName] = useState('All Modules');
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (selectedCourseId) {
      fetchModulesForCourse(selectedCourseId);
    } else {
      // Use default modules when no course is selected
      setModules(defaultModules);
      setCourseName('All Modules');
    }
  }, [selectedCourseId]);

  const fetchModulesForCourse = async (courseId) => {
    try {
      setIsLoading(true);
      const response = await fetch(`http://127.0.0.1:5001/courses/${courseId}/modules`);
      const data = await response.json();

      if (data.error) {
        throw new Error(data.error);
      }

      setModules(data.modules || []);
      setCourseName(data.course_name || 'Course Modules');
    } catch (error) {
      console.error('Failed to fetch modules:', error);
      // Fallback to static data if backend fails
      const selectedCourse = getCourseById(selectedCourseId);
      if (selectedCourse) {
        setModules(selectedCourse.modules);
        setCourseName(selectedCourse.title);
      }
    } finally {
      setIsLoading(false);
    }
  };

  const screenTitle = selectedCourseId ? `${courseName} - Modules` : 'All Modules';
  const screenSubtitle = selectedCourseId ? 'Choose a module to start learning' : 'Continue your learning journey';

  const handleModulePress = (module) => {
    console.log('Opening module:', module.title);
    if (onNavigateToClassroom) {
      onNavigateToClassroom();
    }
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <Text style={styles.title}>{screenTitle}</Text>
        <Text style={styles.subtitle}>{screenSubtitle}</Text>
      </View>

      <View style={styles.modulesContainer}>
        {modules.map((module, index) => (
          <TouchableOpacity
            key={module.id}
            style={styles.moduleCard}
            onPress={() => handleModulePress(module)}
            activeOpacity={0.8}
          >
            <View style={styles.moduleIcon}>
              <Text style={styles.moduleIconText}>M</Text>
            </View>

            <View style={styles.moduleContent}>
              <Text style={styles.moduleTitle}>{module.title}</Text>
              <Text style={styles.moduleDuration}>{module.duration || '2 hours'}</Text>
              <Text style={styles.moduleProgress}>
                {module.progress}% Complete | Module {index + 1}
              </Text>
            </View>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.bottomSpacing} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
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
  modulesContainer: {
    padding: spacing['2xl'],
  },
  moduleCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.background.primary,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    marginBottom: spacing.md,
    ...shadows.sm,
  },
  moduleIcon: {
    width: 60,
    height: 60,
    borderRadius: borderRadius.lg,
    backgroundColor: '#FF6B6B',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.lg,
  },
  moduleIconText: {
    color: colors.background.primary,
    fontSize: 24,
    fontWeight: typography.fontWeight.bold,
  },
  moduleContent: {
    flex: 1,
  },
  moduleTitle: {
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.semibold,
    color: colors.text.primary,
    marginBottom: spacing.xs,
  },
  moduleDuration: {
    fontSize: typography.fontSize.sm,
    color: colors.text.secondary,
    marginBottom: spacing.xs,
  },
  moduleProgress: {
    fontSize: typography.fontSize.xs,
    color: colors.text.secondary,
  },
  bottomSpacing: {
    height: 100,
  },
});
