import React from 'react';
import { TouchableOpacity, Text, View, StyleSheet } from 'react-native';

export default function LearningStyleCard({ style, isSelected, onSelect }) {
  return (
    <TouchableOpacity
      style={[
        styles.card,
        isSelected ? styles.cardSelected : styles.cardUnselected,
        { borderColor: isSelected ? style.color : '#e5e7eb' }
      ]}
      className={`learning-style-card ${isSelected ? 'learning-style-card-selected' : 'learning-style-card-unselected'}`}
      onPress={onSelect}
      activeOpacity={0.8}
    >
      <View style={styles.header}>
        <View style={[styles.iconContainer, { backgroundColor: `${style.color}15` }]}>
          <Text style={[styles.icon, { color: style.color }]}>
            {style.icon}
          </Text>
        </View>

        {isSelected && (
          <View style={[styles.checkmark, { backgroundColor: style.color }]}>
            <Text style={styles.checkmarkIcon}>✓</Text>
          </View>
        )}
      </View>

      <View style={styles.content}>
        <Text
          style={[
            styles.title,
            isSelected ? { color: style.color } : styles.titleUnselected
          ]}
          className={`style-title ${isSelected ? 'style-title-selected' : 'style-title-unselected'}`}
        >
          {style.title}
        </Text>

        <Text
          style={[
            styles.description,
            isSelected ? styles.descriptionSelected : styles.descriptionUnselected
          ]}
          className={`style-description ${isSelected ? 'style-description-selected' : 'style-description-unselected'}`}
        >
          {style.description}
        </Text>

        <View style={styles.featuresContainer}>
          {style.features.map((feature, index) => (
            <View key={index} style={styles.featureItem}>
              <Text style={[styles.featureBullet, { color: style.color }]}>•</Text>
              <Text
                style={[
                  styles.featureText,
                  isSelected ? styles.featureTextSelected : styles.featureTextUnselected
                ]}
              >
                {feature}
              </Text>
            </View>
          ))}
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    marginBottom: 16,
    borderRadius: 16,
    borderWidth: 2,
    padding: 20,
    backgroundColor: '#ffffff',
    position: 'relative',
  },
  cardUnselected: {
    borderColor: '#e5e7eb',
  },
  cardSelected: {
    backgroundColor: '#fefefe',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: {
    fontSize: 24,
  },
  checkmark: {
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkmarkIcon: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: 'bold',
  },
  content: {
    flex: 1,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  titleUnselected: {
    color: '#374151',
  },
  description: {
    fontSize: 16,
    lineHeight: 24,
    marginBottom: 16,
  },
  descriptionUnselected: {
    color: '#6b7280',
  },
  descriptionSelected: {
    color: '#4b5563',
  },
  featuresContainer: {
    gap: 6,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  featureBullet: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  featureText: {
    fontSize: 14,
    flex: 1,
  },
  featureTextUnselected: {
    color: '#9ca3af',
  },
  featureTextSelected: {
    color: '#6b7280',
  },
});
