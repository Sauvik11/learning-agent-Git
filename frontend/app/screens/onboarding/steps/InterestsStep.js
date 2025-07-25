import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import Button from '../../../components/common/Button';
import InterestChip from '../../../components/onboarding/InterestChip';

const INTEREST_CATEGORIES = [
  {
    category: 'Academic Subjects',
    interests: [
      { id: 'math', name: 'Mathematics', icon: '🔢' },
      { id: 'science', name: 'Science', icon: '🔬' },
      { id: 'history', name: 'History', icon: '📜' },
      { id: 'literature', name: 'Literature', icon: '📖' },
      { id: 'languages', name: 'Languages', icon: '🗣️' },
      { id: 'art', name: 'Art', icon: '🎨' },
    ]
  },
  {
    category: 'Technology & Skills',
    interests: [
      { id: 'programming', name: 'Programming', icon: '💻' },
      { id: 'design', name: 'Design', icon: '🎨' },
      { id: 'photography', name: 'Photography', icon: '📸' },
      { id: 'music', name: 'Music', icon: '🎵' },
      { id: 'cooking', name: 'Cooking', icon: '👨‍🍳' },
      { id: 'fitness', name: 'Fitness', icon: '💪' },
    ]
  },
  {
    category: 'Hobbies & Interests',
    interests: [
      { id: 'travel', name: 'Travel', icon: '✈️' },
      { id: 'sports', name: 'Sports', icon: '⚽' },
      { id: 'gaming', name: 'Gaming', icon: '🎮' },
      { id: 'reading', name: 'Reading', icon: '📚' },
      { id: 'movies', name: 'Movies', icon: '🎬' },
      { id: 'nature', name: 'Nature', icon: '🌿' },
    ]
  }
];

export default function InterestsStep({ userData, onNext, onBack, canGoBack }) {
  const [selectedInterests, setSelectedInterests] = useState(userData.interests || []);

  const handleInterestToggle = (interest) => {
    setSelectedInterests(prev => {
      const isSelected = prev.some(item => item.id === interest.id);
      if (isSelected) {
        return prev.filter(item => item.id !== interest.id);
      } else {
        return [...prev, interest];
      }
    });
  };

  const handleContinue = () => {
    onNext({ interests: selectedInterests });
  };

  const isInterestSelected = (interestId) => {
    return selectedInterests.some(item => item.id === interestId);
  };

  return (
    <View style={styles.container} className="interests-container">
      <View style={styles.header} className="step-header">
        <Text style={styles.title} className="step-title">
          What sparks your curiosity the most?
        </Text>
        <Text style={styles.subtitle} className="step-subtitle">
          Select topics that interest you (choose as many as you like)
        </Text>
      </View>

      <ScrollView
        style={styles.interestsContainer}
        className="interests-scroll"
        showsVerticalScrollIndicator={false}
      >
        {INTEREST_CATEGORIES.map((category) => (
          <View key={category.category} style={styles.categorySection}>
            <Text style={styles.categoryTitle} className="category-title">
              {category.category}
            </Text>
            <View style={styles.interestsGrid} className="interests-grid">
              {category.interests.map((interest) => (
                <InterestChip
                  key={interest.id}
                  interest={interest}
                  isSelected={isInterestSelected(interest.id)}
                  onToggle={() => handleInterestToggle(interest)}
                />
              ))}
            </View>
          </View>
        ))}
      </ScrollView>

      <View style={styles.buttonContainer} className="button-container">
        {canGoBack && (
          <Button
            title="Back"
            onPress={onBack}
            variant="secondary"
            style={styles.backButton}
          />
        )}
        <Button
          title="Continue"
          onPress={handleContinue}
          style={styles.continueButton}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
  },
  header: {
    marginBottom: 30,
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: 8,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: '#6b7280',
    textAlign: 'center',
    lineHeight: 24,
  },
  interestsContainer: {
    flex: 1,
  },
  categorySection: {
    marginBottom: 30,
  },
  categoryTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 15,
  },
  interestsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingTop: 20,
    paddingBottom: 20,
  },
  backButton: {
    flex: 0.4,
  },
  continueButton: {
    flex: 0.55,
  },
});
