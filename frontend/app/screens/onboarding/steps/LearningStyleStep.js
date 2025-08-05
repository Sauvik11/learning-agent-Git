import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import Button from '../../../components/common/Button';
import LearningStyleCard from '../../../components/onboarding/LearningStyleCard';

const LEARNING_STYLES = [
  {
    id: 'visual',
    title: 'Visual Learner',
    description: 'I learn best when I can see information through charts, diagrams, and images',
    icon: '👁️',
    color: '#4ECDC4',
    features: ['Visual aids', 'Diagrams & charts', 'Color coding', 'Mind maps']
  },
  {
    id: 'auditory',
    title: 'Auditory Learner',
    description: 'I prefer listening to explanations and discussing topics out loud',
    icon: '👂',
    color: '#45B7B8',
    features: ['Audio lessons', 'Discussions', 'Verbal explanations', 'Music & sounds']
  },
  {
    id: 'kinesthetic',
    title: 'Kinesthetic Learner',
    description: 'I learn through hands-on activities and physical movement',
    icon: '✋',
    color: '#96CEB4',
    features: ['Interactive exercises', 'Hands-on practice', 'Movement-based', 'Real examples']
  },
  {
    id: 'reading',
    title: 'Reading/Writing Learner',
    description: 'I learn best through reading texts and writing notes',
    icon: '📚',
    color: '#FFEAA7',
    features: ['Text-based content', 'Note-taking', 'Written exercises', 'Reading materials']
  }
];

export default function LearningStyleStep({ userData, onNext, onBack, canGoBack }) {
  const [selectedStyle, setSelectedStyle] = useState(userData.learningStyle || null);

  const handleStyleSelect = (style) => {
    setSelectedStyle(style);
  };

  const handleContinue = () => {
    if (selectedStyle) {
      onNext({ learningStyle: selectedStyle });
    }
  };

  return (
    <View style={styles.container} className="learning-style-container">
      <View style={styles.header} className="step-header">
        <Text style={styles.title} className="step-title">
          What's Your Learning Style?
        </Text>
        <Text style={styles.subtitle} className="step-subtitle">
          Step 3 of 3 - Choose how you learn best
        </Text>
      </View>

      <ScrollView
        style={styles.stylesContainer}
        className="styles-container"
        showsVerticalScrollIndicator={false}
      >
        {LEARNING_STYLES.map((style) => (
          <LearningStyleCard
            key={style.id}
            style={style}
            isSelected={selectedStyle?.id === style.id}
            onSelect={() => handleStyleSelect(style)}
          />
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
          title="Complete Setup"
          onPress={handleContinue}
          disabled={!selectedStyle}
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
  stylesContainer: {
    flex: 1,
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
