import React, { useState, useEffect } from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View, SafeAreaView } from 'react-native';
import storage from './app/utils/storage';
import OnboardingScreen from './app/screens/onboarding/OnboardingScreen';
import DashboardScreen from './app/screens/dashboard/DashboardScreen';
import ModulesScreen from './app/screens/modules/ModulesScreen';
import ClassroomScreen from './app/screens/ClassroomScreen';
import ProfileScreen from './app/screens/profile/ProfileScreen';
import BottomNavigation from './app/components/navigation/BottomNavigation';

const ONBOARDING_COMPLETED_KEY = '@onboarding_completed';

export default function App() {
  const [isOnboardingCompleted, setIsOnboardingCompleted] = useState(null);
  const [userProfile, setUserProfile] = useState(null);
  const [activeTab, setActiveTab] = useState('dashboard');

  useEffect(() => {
    checkOnboardingStatus();
  }, []);

  const checkOnboardingStatus = async () => {
    try {
      const completed = await storage.getItem(ONBOARDING_COMPLETED_KEY);
      const profile = await storage.getItem('@user_profile');

      setIsOnboardingCompleted(completed === 'true');
      if (profile) {
        setUserProfile(JSON.parse(profile));
      }
    } catch (error) {
      console.error('Error checking onboarding status:', error);
      setIsOnboardingCompleted(false);
    }
  };

  const handleOnboardingComplete = async (userData) => {
    try {
      await storage.setItem(ONBOARDING_COMPLETED_KEY, 'true');
      await storage.setItem('@user_profile', JSON.stringify(userData));

      setUserProfile(userData);
      setIsOnboardingCompleted(true);
    } catch (error) {
      console.error('Error saving onboarding data:', error);
    }
  };

  // Show loading state while checking onboarding status
  if (isOnboardingCompleted === null) {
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
      {!isOnboardingCompleted ? (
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
