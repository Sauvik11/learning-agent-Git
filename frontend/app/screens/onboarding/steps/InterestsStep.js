import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { colors, typography, spacing, borderRadius } from '../../../styles/designTokens';
import Button from '../../../components/common/Button';

const INTERESTS = [
  { id: 'sports', name: 'Sports' },
  { id: 'fashion', name: 'Fashion and Retail' },
  { id: 'technology', name: 'Technology and Innovation' },
];

export default function InterestsStep({ userData, onNext, onBack, canGoBack, navigation }) {
  const [selectedInterests, setSelectedInterests] = useState(userData.interests?.split(',') || []);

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

  const handleContinue = (isSkip) => {
    onNext({ interests: isSkip ? "general" : selectedInterests?.map(item => item.id).join(',') });
  };

  const isInterestSelected = (interestId) => {
    return selectedInterests.some(item => item.id === interestId);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Choose Your Interests</Text>
        <Text style={styles.subtitle}>Step 3 of 3</Text>
        <Text style={styles.description}>
          What are you most interested in? We'll customise lesson examples based on things you like.
        </Text>
      </View>

      <View style={styles.interestsContainer}>
        {INTERESTS.map((interest) => (
          <TouchableOpacity
            key={interest.id}
            style={[
              styles.interestButton,
              isInterestSelected(interest.id) && styles.interestButtonSelected
            ]}
            onPress={() => handleInterestToggle(interest)}
            activeOpacity={0.8}
          >
            <Text style={[
              styles.interestText,
              isInterestSelected(interest.id) && styles.interestTextSelected
            ]}>
              {interest.name}
            </Text>
            {isInterestSelected(interest.id) && (
              <View style={styles.selectedIndicator}>
                <Text style={styles.selectedIndicatorText}>✓</Text>
              </View>
            )}
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.buttonContainer}>
        {canGoBack && (
          <Button
            title="Back"
            onPress={onBack}
            variant="secondary"
            style={styles.backButton}
          />
        )}

        <Button
          title="Skip"
          onPress={() => handleContinue(true)}
          variant="secondary"
          style={styles.skipButton}
        />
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
    marginBottom: 16,
  },
  description: {
    fontSize: 16,
    color: '#6b7280',
    textAlign: 'center',
    lineHeight: 24,
  },
  interestsContainer: {
    flex: 1,
    marginBottom: 30,
  },
  interestButton: {
    backgroundColor: '#4ECDC4',
    borderRadius: 25,
    paddingVertical: 16,
    paddingHorizontal: 24,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    marginBottom: 12,
  },
  interestButtonSelected: {
    backgroundColor: '#4ECDC4',
  },
  interestText: {
    fontSize: 16,
    fontWeight: '500',
    color: '#ffffff',
    textAlign: 'center',
  },
  interestTextSelected: {
    color: '#ffffff',
  },
  selectedIndicator: {
    position: 'absolute',
    right: 16,
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#FF6B6B',
    alignItems: 'center',
    justifyContent: 'center',
  },
  selectedIndicatorText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: 'bold',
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
