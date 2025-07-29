import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, KeyboardAvoidingView, Platform } from 'react-native';
import LanguageSelectionStep from './steps/LanguageSelectionStep';
import AvatarSelectionStep from './steps/AvatarSelectionStep';
import LearningStyleQuestionnaireStep from './steps/LearningStyleQuestionnaireStep';
import WelcomeStep from './steps/WelcomeStep';
import StackNavigator from '../../navigation/StackNavigator';
import ProgressIndicator from '../../components/onboarding/ProgressIndicator';
import { colors, spacing } from '../../styles/designTokens';

export default function OnboardingScreen({ onComplete }) {
  const [userData, setUserData] = useState({
    language: null,
    avatar: null,
    learningStyle: null,
    name: '',
  });

  // Create screen components with navigation props
  const createScreenComponent = (StepComponent) => {
    return ({ navigation }) => (
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        className="onboarding-container"
      >
        <ProgressIndicator
          currentStep={navigation.currentIndex}
          totalSteps={navigation.totalScreens}
        />

        <ScrollView
          style={styles.scrollContainer}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.stepContainer} className="step-container">
            <StepComponent
              userData={userData}
              onNext={(stepData) => {
                const updatedUserData = { ...userData, ...stepData };
                setUserData(updatedUserData);

                if (navigation.canGoNext) {
                  navigation.goToNext();
                } else {
                  // Onboarding complete
                  onComplete(updatedUserData);
                }
              }}
              onBack={navigation.goToPrevious}
              canGoBack={navigation.canGoBack}
              isLastStep={!navigation.canGoNext}
              navigation={navigation}
            />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    );
  };

  const screens = [
    createScreenComponent(LanguageSelectionStep),
    createScreenComponent(AvatarSelectionStep),
    createScreenComponent(LearningStyleQuestionnaireStep),
    createScreenComponent(WelcomeStep),
  ];

  return (
    <StackNavigator
      screens={screens}
      initialScreen={0}
    />
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background.secondary,
  },
  scrollContainer: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingBottom: spacing.xl,
  },
  stepContainer: {
    flex: 1,
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.xl,
    maxWidth: 600,
    alignSelf: 'center',
    width: '100%',
    minHeight: 500,
  },
});
