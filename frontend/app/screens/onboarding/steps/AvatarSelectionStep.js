import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image, Dimensions } from 'react-native';

const { width, height } = Dimensions.get('window');
import Button from '../../../components/common/Button';

const avatarOptions = [
  {
    id: 'historical',
    title: 'Your favourite historical figure',
    subtitle: 'Your guide for big ideas and fresh thinking',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop&crop=face',
    type: 'Historical Figure',
    description: 'Learn from the wisdom of great minds throughout history'
  },
  {
    id: 'actor',
    title: 'Your favourite actor',
    subtitle: 'Your mentor for mastering complexity with confidence',
    image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=300&h=300&fit=crop&crop=face',
    type: 'Actor/Actress',
    description: 'Bring creativity and expression to your learning journey'
  },
  {
    id: 'sportsperson',
    title: 'Your favourite sportsperson',
    subtitle: 'Your coach for building skills and discipline',
    image: 'https://images.unsplash.com/photo-1566753323558-f4e0952af115?w=300&h=300&fit=crop&crop=face',
    type: 'Sports Coach',
    description: 'Learn with the determination and focus of champions'
  }
];

export default function AvatarSelectionStep({ userData, onNext, onBack, canGoBack, navigation }) {
  const [selectedAvatar, setSelectedAvatar] = useState(userData.avatar || null);
  const [showOptions, setShowOptions] = useState({});

  const handleAvatarSelect = (avatar) => {
    setSelectedAvatar(avatar);
  };

  const handleContinue = () => {
    if (selectedAvatar) {
      onNext({ avatar: selectedAvatar });
    }
  };

  const toggleOptions = (avatarId) => {
    setShowOptions(prev => ({
      ...prev,
      [avatarId]: !prev[avatarId]
    }));
  };

  const handleCustomize = (avatar) => {
    // In a real app, this would open a customization modal
    alert(`Customize ${avatar.title} - This feature would allow you to personalize your tutor's appearance and personality.`);
  };

  const handlePreview = (avatar) => {
    // In a real app, this would show a preview of the tutor
    alert(`Preview ${avatar.title} - This would show you how your tutor will interact and teach.`);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Choose Your Tutor</Text>
      <Text style={styles.subtitle}>
        Step 2 of 4
      </Text>
      <Text style={styles.description}>
        Select your tutor to guide you on your learning journey.
      </Text>

      <ScrollView
        style={styles.avatarContainer}
        showsVerticalScrollIndicator={false}
      >
        {avatarOptions.map((avatar) => (
          <View key={avatar.id} style={styles.avatarCard}>
            <TouchableOpacity
              style={[
                styles.avatarOption,
                selectedAvatar?.id === avatar.id && styles.avatarSelected
              ]}
              onPress={() => handleAvatarSelect(avatar)}
              activeOpacity={0.8}
            >
              <View style={styles.avatarImageContainer}>
                <Image
                  source={{ uri: avatar.image }}
                  style={styles.avatarImage}
                  resizeMode="cover"
                />
                {selectedAvatar?.id === avatar.id && (
                  <View style={styles.selectedOverlay}>
                    <Text style={styles.checkmark}>✓</Text>
                  </View>
                )}
              </View>

              <View style={styles.avatarInfo}>
                <View style={styles.avatarTextContainer}>
                  <Text style={styles.avatarTitle}>{avatar.title}</Text>
                  <Text style={styles.avatarSubtitle}>{avatar.subtitle}</Text>
                </View>

                <TouchableOpacity
                  style={styles.optionsButton}
                  onPress={() => toggleOptions(avatar.id)}
                >
                  <Text style={styles.optionsButtonText}>Options</Text>
                </TouchableOpacity>
              </View>
            </TouchableOpacity>

            {showOptions[avatar.id] && (
              <View style={styles.optionsPanel}>
                <Text style={styles.optionsPanelTitle}>About this tutor type:</Text>
                <Text style={styles.optionsPanelDescription}>{avatar.description}</Text>
                <View style={styles.optionsPanelButtons}>
                  <TouchableOpacity
                    style={styles.customizeButton}
                    onPress={() => handleCustomize(avatar)}
                  >
                    <Text style={styles.customizeButtonText}>Customize</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={styles.previewButton}
                    onPress={() => handlePreview(avatar)}
                  >
                    <Text style={styles.previewButtonText}>Preview</Text>
                  </TouchableOpacity>
                </View>
              </View>
            )}
          </View>
        ))}
      </ScrollView>

      <View style={styles.buttonContainer}>
        <Button
          title="Back"
          variant="outline"
          onPress={onBack}
          style={styles.backButton}
          disabled={!canGoBack}
        />
        <Button
          title="Confirm Avatar"
          onPress={handleContinue}
          style={[
            styles.continueButton,
            !selectedAvatar && styles.continueButtonDisabled
          ]}
          disabled={!selectedAvatar}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: width < 400 ? 16 : 24,
  },
  title: {
    fontSize: width < 400 ? 24 : 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 8,
    color: '#1f2937',
  },
  subtitle: {
    fontSize: width < 400 ? 14 : 16,
    textAlign: 'center',
    color: '#6b7280',
    marginBottom: 8,
  },
  description: {
    fontSize: width < 400 ? 14 : 16,
    textAlign: 'center',
    color: '#4b5563',
    marginBottom: height < 700 ? 20 : 32,
    lineHeight: 22,
    paddingHorizontal: 10,
  },
  avatarContainer: {
    flex: 1,
    marginBottom: 20,
  },
  avatarCard: {
    marginBottom: 16,
  },
  avatarOption: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 0,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
    borderWidth: 2,
    borderColor: 'transparent',
    overflow: 'hidden',
  },
  avatarSelected: {
    borderColor: '#4ECDC4',
    shadowColor: '#4ECDC4',
    shadowOpacity: 0.2,
    elevation: 5,
  },
  avatarImageContainer: {
    position: 'relative',
    height: 200,
    backgroundColor: '#f3f4f6',
  },
  avatarImage: {
    width: '100%',
    height: '100%',
  },
  selectedOverlay: {
    position: 'absolute',
    top: 12,
    right: 12,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#4ECDC4',
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkmark: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  avatarInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    padding: 20,
  },
  avatarTextContainer: {
    flex: 1,
    marginRight: 12,
  },
  avatarTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: 8,
  },
  avatarSubtitle: {
    fontSize: 16,
    color: '#6b7280',
    lineHeight: 22,
  },
  optionsButton: {
    backgroundColor: '#1e40af',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 6,
    alignSelf: 'flex-start',
  },
  optionsButtonText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '600',
  },
  optionsPanel: {
    backgroundColor: '#f8fafc',
    padding: 16,
    borderRadius: 12,
    marginTop: 8,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  optionsPanelTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1f2937',
    marginBottom: 8,
  },
  optionsPanelDescription: {
    fontSize: 14,
    color: '#6b7280',
    lineHeight: 20,
    marginBottom: 16,
  },
  optionsPanelButtons: {
    flexDirection: 'row',
    gap: 12,
  },
  customizeButton: {
    flex: 1,
    backgroundColor: '#4ECDC4',
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  customizeButtonText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '600',
  },
  previewButton: {
    flex: 1,
    backgroundColor: 'transparent',
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 8,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#4ECDC4',
  },
  previewButtonText: {
    color: '#4ECDC4',
    fontSize: 14,
    fontWeight: '600',
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 16,
  },
  backButton: {
    flex: 1,
  },
  continueButton: {
    flex: 2,
  },
  continueButtonDisabled: {
    opacity: 0.5,
  },
});
