import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import LoginScreen from './LoginScreen';
import SignupScreen from './SignupScreen';
import WelcomeScreen from './WelcomeScreen';

export default function AuthScreen({ onAuthComplete }) {
  const [currentScreen, setCurrentScreen] = useState('login'); // 'login', 'signup', 'welcome'
  const [authenticatedUser, setAuthenticatedUser] = useState(null);

  const handleLoginSuccess = (user) => {
    setAuthenticatedUser(user);
    setCurrentScreen('welcome');
  };

  const handleSignupSuccess = (user) => {
    setAuthenticatedUser(user);
    setCurrentScreen('welcome');
  };

  const handleGetStarted = () => {
    onAuthComplete(authenticatedUser);
  };

  const handleNavigateToSignup = () => {
    setCurrentScreen('signup');
  };

  const handleNavigateToLogin = () => {
    setCurrentScreen('login');
  };

  const renderCurrentScreen = () => {
    switch (currentScreen) {
      case 'login':
        return (
          <LoginScreen
            onLoginSuccess={handleLoginSuccess}
            onNavigateToSignup={handleNavigateToSignup}
          />
        );
      case 'signup':
        return (
          <SignupScreen
            onSignupSuccess={handleSignupSuccess}
            onNavigateToLogin={handleNavigateToLogin}
          />
        );
      case 'welcome':
        return (
          <WelcomeScreen
            user={authenticatedUser}
            onGetStarted={handleGetStarted}
          />
        );
      default:
        return (
          <LoginScreen
            onLoginSuccess={handleLoginSuccess}
            onNavigateToSignup={handleNavigateToSignup}
          />
        );
    }
  };

  return (
    <View style={styles.container}>
      {renderCurrentScreen()}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
