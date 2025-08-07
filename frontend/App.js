import React, { useState, useEffect } from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View, SafeAreaView } from 'react-native';
import authService from './app/services/authService';
import AuthScreen from './app/screens/auth/AuthScreen';
import OnboardingScreen from './app/screens/onboarding/OnboardingScreen';
import DashboardScreen from './app/screens/dashboard/DashboardScreen';
import LessonDetailScreen from './app/screens/lessons/LessonDetailScreen';
import ModulesScreen from './app/screens/modules/ModulesScreen';
import ClassroomScreen from './app/screens/ClassroomScreen';
import ProfileScreen from './app/screens/profile/ProfileScreen';
import BottomNavigation from './app/components/navigation/BottomNavigation';

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(null);
  const [isOnboardingCompleted, setIsOnboardingCompleted] = useState(null);
  const [userProfile, setUserProfile] = useState(null);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [selectedCourseId, setSelectedCourseId] = useState(null);

  useEffect(() => {
    initializeApp();
  }, []);

  const initializeApp = async () => {
    try {
      // Initialize auth service
      await authService.initialize();

      // Check if user is authenticated
      const authenticated = authService.isAuthenticated();
      setIsAuthenticated(authenticated);

      if (authenticated) {
        // Get user profile from database
        const userProfile = await authService.getUserProfile();
        setUserProfile(userProfile);

        // Check onboarding status from database
        const completed = await authService.hasCompletedOnboarding();
        setIsOnboardingCompleted(completed);
      } else {
        setIsAuthenticated(false);
        setIsOnboardingCompleted(false);
      }
    } catch (error) {
      console.error('Error initializing app:', error);
      setIsAuthenticated(false);
      setIsOnboardingCompleted(false);
    }
  };

  const handleAuthComplete = async (userData) => {
    try {
      setUserProfile(userData);
      setIsAuthenticated(true);

      // Check if user needs onboarding from database
      const completed = await authService.hasCompletedOnboarding();
      setIsOnboardingCompleted(completed);
    } catch (error) {
      console.error('Error handling auth completion:', error);
    }
  };

  const handleOnboardingComplete = async (userData) => {
    try {
      // Update user profile on backend with onboarding data and onboarding completed flag
      const updateResult = await authService.updateUserProfile({
        ...userData,
        email: userProfile?.email, // Include email for backend identification
        onboardingCompleted: true // Set onboarding completed flag
      });

      if (updateResult.success) {
        // Get updated profile from database to ensure we have latest data
        const updatedProfile = await authService.getUserProfile();
        setUserProfile(updatedProfile);
        setIsOnboardingCompleted(true);

        console.log('Onboarding completed and saved to database successfully:', updatedProfile);
      } else {
        console.error('Failed to update profile on backend:', updateResult.error);
        // Don't complete onboarding if backend update fails
        // This ensures data consistency
        alert('Failed to save onboarding data. Please try again.');
      }
    } catch (error) {
      console.error('Error saving onboarding data:', error);
      alert('An error occurred while saving your data. Please try again.');
    }
  };

  // Show loading state while initializing
  if (isAuthenticated === null) {
    return (
      <View style={styles.loadingContainer}>
        <StatusBar style="auto" />
      </View>
    );
  }

  const handleTabPress = (tabId) => {
    setActiveTab(tabId);
    setSelectedCourseId(null);
  };

  const handleResetOnboarding = () => {
    setIsOnboardingCompleted(false);
    setUserProfile(null);
    setActiveTab('dashboard');
  };

  // Navigation handlers
  const handleCoursePress = (courseId) => {
    setSelectedCourseId(courseId);
    setActiveTab('lessons');
  };

  const handleBackToDashboard = () => {
    setSelectedCourseId(null);
    setActiveTab('dashboard');
  };

  const handleNavigateToClassroom = () => {
    setActiveTab('classroom');
  };

  const renderActiveScreen = () => {
    switch (activeTab) {
      case 'dashboard':
        return <DashboardScreen userProfile={userProfile} onNavigateToClassroom={handleNavigateToClassroom} onCoursePress={handleCoursePress} />;
      case 'lessons':
        return <LessonDetailScreen courseId={selectedCourseId} onNavigateToClassroom={handleNavigateToClassroom} onGoBack={handleBackToDashboard} />;
      case 'modules':
        return <ModulesScreen userProfile={userProfile} onNavigateToClassroom={handleNavigateToClassroom} onModulePress={handleCoursePress} />;
      case 'classroom':
        return <ClassroomScreen userProfile={userProfile} />;
      case 'profile':
        return <ProfileScreen onResetOnboarding={handleResetOnboarding} />;
      default:
        return <DashboardScreen userProfile={userProfile} onNavigateToClassroom={handleNavigateToClassroom} onCoursePress={handleCoursePress} />;
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="auto" />
      {!isAuthenticated ? (
        <AuthScreen onAuthComplete={handleAuthComplete} />
      ) : !isOnboardingCompleted ? (
        <OnboardingScreen onComplete={handleOnboardingComplete} />
      ) : (
        <>
          {renderActiveScreen()}
          <BottomNavigation
            activeTab={activeTab}
            onTabPress={handleTabPress}
          />
        </>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  loadingContainer: {
    flex: 1,
    backgroundColor: '#f8fafc',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
