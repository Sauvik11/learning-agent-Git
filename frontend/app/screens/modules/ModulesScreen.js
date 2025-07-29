import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image } from 'react-native';
import { colors, typography, spacing, borderRadius, shadows } from '../../styles/designTokens';

const modules = [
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

export default function ModulesScreen({ onNavigateToClassroom }) {
  const handleModulePress = (module) => {
    console.log('Opening module:', module.title);
    if (onNavigateToClassroom) {
      onNavigateToClassroom();
    }
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <Text style={styles.title}>All Modules</Text>
        <Text style={styles.subtitle}>Continue your learning journey</Text>
      </View>

      <View style={styles.modulesContainer}>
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
              <Text style={styles.moduleDescription}>{module.description}</Text>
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
    marginBottom: spacing.sm,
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
    borderRadius: borderRadius.sm,
  },
  progressText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#374151',
  },
  bottomSpacing: {
    height: 100,
  },
});
