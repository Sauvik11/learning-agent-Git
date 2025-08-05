import React, { useState, useEffect } from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View, SafeAreaView } from 'react-native';
import storage from './app/utils/storage';
import authService from './app/services/authService';
import AuthScreen from './app/screens/auth/AuthScreen';
import OnboardingScreen from './app/screens/onboarding/OnboardingScreen';
import DashboardScreen from './app/screens/dashboard/DashboardScreen';
import ModulesScreen from './app/screens/modules/ModulesScreen';
import ClassroomScreen from './app/screens/ClassroomScreen';
import ProfileScreen from './app/screens/profile/ProfileScreen';
import BottomNavigation from './app/components/navigation/BottomNavigation';

const ONBOARDING_COMPLETED_KEY = '@onboarding_completed';

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(null);
  const [isOnboardingCompleted, setIsOnboardingCompleted] = useState(null);
  const [userProfile, setUserProfile] = useState(null);
  const [activeTab, setActiveTab] = useState('dashboard');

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
        const user = authService.getCurrentUser();
        setUserProfile(user);

        // Check onboarding status for authenticated users
        const completed = await storage.getItem(ONBOARDING_COMPLETED_KEY);
        setIsOnboardingCompleted(completed === 'true');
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

      // Check if user needs onboarding
      const completed = await storage.getItem(ONBOARDING_COMPLETED_KEY);
      setIsOnboardingCompleted(completed === 'true');
    } catch (error) {
      console.error('Error handling auth completion:', error);
    }
  };

  const handleOnboardingComplete = async (userData) => {
    try {
      await storage.setItem(ONBOARDING_COMPLETED_KEY, 'true');

      // Update user profile with onboarding data
      const updatedProfile = { ...userProfile, ...userData };
      setUserProfile(updatedProfile);
      setIsOnboardingCompleted(true);
    } catch (error) {
      console.error('Error saving onboarding data:', error);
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
  };

  const handleResetOnboarding = () => {
    setIsOnboardingCompleted(false);
    setUserProfile(null);
    setActiveTab('dashboard');
  };

  const renderActiveScreen = () => {
    switch (activeTab) {
      case 'dashboard':
        return <DashboardScreen userProfile={userProfile} onNavigateToClassroom={() => setActiveTab('classroom')} />;
      case 'modules':
        return <ModulesScreen onNavigateToClassroom={() => setActiveTab('classroom')} />;
      case 'classroom':
        return <ClassroomScreen userProfile={userProfile} />;
      case 'profile':
        return <ProfileScreen onResetOnboarding={handleResetOnboarding} />;
      default:
        return <DashboardScreen userProfile={userProfile} onNavigateToClassroom={() => setActiveTab('classroom')} />;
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
