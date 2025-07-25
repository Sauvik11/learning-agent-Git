import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, ScrollView, KeyboardAvoidingView, Platform, Dimensions } from 'react-native';

const { width, height } = Dimensions.get('window');
import Button from '../../../components/common/Button';

export default function WelcomeStep({ userData, onNext, onBack, canGoBack, isLastStep }) {
  const [name, setName] = useState(userData.name || '');

  const handleContinue = () => {
    onNext({ name: name.trim() });
  };

  const getPersonalizedMessage = () => {
    const { language, avatar, learningStyle } = userData;

    let message = "Perfect! Based on your preferences:\n\n";

    if (language) {
      message += `• You'll learn in ${language.name}\n`;
    }

    if (avatar) {
      message += `• Your tutor will be ${avatar.title.toLowerCase()}\n`;
    }

    if (learningStyle) {
      message += `• We've identified you as a ${learningStyle.name.toLowerCase()}\n`;
    }

    return message;
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      className="welcome-container"
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.header} className="step-header">
          <Text style={styles.emoji}>🎉</Text>
          <Text style={styles.title} className="step-title">
            You're all set!
          </Text>
          <Text style={styles.subtitle} className="step-subtitle">
            Let's personalize your learning experience
          </Text>
        </View>

        <View style={styles.summaryContainer} className="summary-container">
          <Text style={styles.summaryText} className="summary-text">
            {getPersonalizedMessage()}
          </Text>
        </View>

        <View style={styles.nameInputContainer} className="name-input-container">
          <Text style={styles.nameLabel} className="name-label">
            What should we call you?
          </Text>
          <TextInput
            style={styles.nameInput}
            className="name-input"
            value={name}
            onChangeText={setName}
            placeholder="Enter your name"
            placeholderTextColor="#9ca3af"
            autoCapitalize="words"
            autoCorrect={false}
          />
        </View>

        <View style={styles.motivationContainer} className="motivation-container">
          <Text style={styles.motivationText} className="motivation-text">
            Ready to start your personalized learning journey? Let's make learning fun and effective! 🚀
          </Text>
        </View>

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
            title="Start Learning!"
            onPress={handleContinue}
            disabled={!name.trim()}
            style={styles.continueButton}
            variant="primary"
          />
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: width < 400 ? 16 : 20,
    justifyContent: 'center',
    minHeight: height * 0.8,
  },
  header: {
    alignItems: 'center',
    marginBottom: 40,
  },
  emoji: {
    fontSize: 64,
    marginBottom: 20,
  },
  title: {
    fontSize: 32,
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
  summaryContainer: {
    backgroundColor: '#f0f9ff',
    borderRadius: 12,
    padding: 20,
    marginBottom: 30,
    borderLeftWidth: 4,
    borderLeftColor: '#3b82f6',
  },
  summaryText: {
    fontSize: 16,
    color: '#1e40af',
    lineHeight: 24,
  },
  nameInputContainer: {
    marginBottom: 30,
  },
  nameLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 8,
  },
  nameInput: {
    borderWidth: 2,
    borderColor: '#d1d5db',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    backgroundColor: '#ffffff',
  },
  motivationContainer: {
    alignItems: 'center',
    marginBottom: 40,
  },
  motivationText: {
    fontSize: 16,
    color: '#6b7280',
    textAlign: 'center',
    lineHeight: 24,
    fontStyle: 'italic',
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  backButton: {
    flex: 0.4,
  },
  continueButton: {
    flex: 0.55,
  },
});
