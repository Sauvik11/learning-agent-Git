import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function ProgressIndicator({ currentStep, totalSteps }) {
  const progress = ((currentStep + 1) / totalSteps) * 100;

  const renderStepDots = () => {
    return Array.from({ length: totalSteps }, (_, index) => (
      <View
        key={index}
        style={[
          styles.stepDot,
          index <= currentStep ? styles.stepDotActive : styles.stepDotInactive
        ]}
        className={`step-dot ${index <= currentStep ? 'step-dot-active' : 'step-dot-inactive'}`}
      />
    ));
  };

  return (
    <View style={styles.container} className="progress-indicator">
      {/* Progress Bar */}
      <View style={styles.progressBarContainer} className="progress-bar-container">
        <View style={styles.progressBarBackground} className="progress-bar-background">
          <View
            style={[styles.progressBarFill, { width: `${progress}%` }]}
            className="progress-bar-fill"
          />
        </View>
      </View>

      {/* Step Counter */}
      <View style={styles.stepCounter} className="step-counter">
        <Text style={styles.stepText} className="step-text">
          Step {currentStep + 1} of {totalSteps}
        </Text>
      </View>

      {/* Step Dots */}
      <View style={styles.stepDotsContainer} className="step-dots-container">
        {renderStepDots()}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: '#ffffff',
    borderBottomWidth: 1,
    borderBottomColor: '#f3f4f6',
  },
  progressBarContainer: {
    marginBottom: 12,
  },
  progressBarBackground: {
    height: 6,
    backgroundColor: '#f3f4f6',
    borderRadius: 3,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: '#4ECDC4',
    borderRadius: 3,
    transition: 'width 0.3s ease-in-out',
  },
  stepCounter: {
    alignItems: 'center',
    marginBottom: 12,
  },
  stepText: {
    fontSize: 14,
    color: '#6b7280',
    fontWeight: '500',
  },
  stepDotsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },
  stepDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  stepDotActive: {
    backgroundColor: '#4ECDC4',
  },
  stepDotInactive: {
    backgroundColor: '#d1d5db',
  },
});
