import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  Image,
  TouchableOpacity,
} from 'react-native';
import { colors, typography, spacing, borderRadius, shadows } from '../../styles/designTokens';
import Button from '../../components/common/Button';
import ArdenLogo from '../../components/common/ArdenLogo';

export default function WelcomeScreen({ user, onGetStarted }) {
  // Default user data if not provided
  const userData = user || {
    name: 'Student',
  };

  const firstName = userData.name ? userData.name.split(' ')[0] : 'Student';

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        {/* Logo and Header */}
        <View style={styles.header}>
          <ArdenLogo size="large" />
          <Text style={styles.subtitle}>Personalised Learning Portal</Text>
        </View>

        {/* User Profile Section */}
        <View style={styles.profileSection}>
          <View style={styles.profileImageContainer}>
            {userData.avatar?.image ?
              <Image
                source={{
                  uri: userData.avatar?.image || 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face'
                }}
                style={styles.profileImage}
                defaultSource={{
                  uri: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face'
                }}
              /> :
              <Image
                source={require('../../assets/avatars/avatar-sportsman.png')}
                style={styles.profileImage}
                defaultSource={{
                  uri: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face'
                }}
              />
            }
            {userData.avatar?.image &&
              <View style={styles.profileImageBorder} />
            }
          </View>

          <Text style={styles.welcomeText}>Welcome {firstName}</Text>
        </View>

        {/* Get Started Button */}
        <View style={styles.buttonContainer}>
          <Button
            title="Get Started"
            onPress={onGetStarted}
            style={styles.getStartedButton}
            size="large"
          />
        </View>

        {/* Additional Info */}
        <View style={styles.infoSection}>
          <Text style={styles.infoText}>
            Ready to begin your personalized learning journey?
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background.secondary,
  },
  content: {
    flex: 1,
    paddingHorizontal: spacing['3xl'],
    paddingVertical: spacing['2xl'],
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  header: {
    alignItems: 'center',
    marginTop: spacing['2xl'],
  },

  subtitle: {
    fontSize: typography.fontSize.lg,
    color: colors.text.secondary,
    textAlign: 'center',
    fontWeight: typography.fontWeight.medium,
  },
  profileSection: {
    alignItems: 'center',
    flex: 1,
    justifyContent: 'center',
  },
  profileImageContainer: {
    position: 'relative',
    marginBottom: spacing['2xl'],
  },
  profileImage: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: colors.background.tertiary,
  },
  profileImageBorder: {
    position: 'absolute',
    top: -4,
    left: -4,
    right: -4,
    bottom: -4,
    borderRadius: 64,
    borderWidth: 3,
    borderColor: colors.primary[400],
    backgroundColor: 'transparent',
  },
  welcomeText: {
    fontSize: typography.fontSize['3xl'],
    fontWeight: typography.fontWeight.bold,
    color: colors.text.primary,
    textAlign: 'center',
    marginBottom: spacing.md,
  },
  buttonContainer: {
    width: '100%',
    paddingHorizontal: spacing.lg,
  },
  getStartedButton: {
    backgroundColor: '#1e3a8a', // Navy blue to match the image
    marginBottom: spacing['2xl'],
  },
  infoSection: {
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
  },
  infoText: {
    fontSize: typography.fontSize.base,
    color: colors.text.secondary,
    textAlign: 'center',
    lineHeight: typography.lineHeight.relaxed * typography.fontSize.base,
  },
});
