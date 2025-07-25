import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Dimensions } from 'react-native';

const { width, height } = Dimensions.get('window');
import Button from '../../../components/common/Button';
import LanguageCard from '../../../components/onboarding/LanguageCard';

const LANGUAGES = [
  { code: 'en', name: 'English', flag: '🇺🇸', native: 'English' },
  { code: 'es', name: 'Spanish', flag: '🇪🇸', native: 'Español' },
  { code: 'fr', name: 'French', flag: '🇫🇷', native: 'Français' },
  { code: 'de', name: 'German', flag: '🇩🇪', native: 'Deutsch' },
  { code: 'it', name: 'Italian', flag: '🇮🇹', native: 'Italiano' },
  { code: 'pt', name: 'Portuguese', flag: '🇵🇹', native: 'Português' },
  { code: 'ru', name: 'Russian', flag: '🇷🇺', native: 'Русский' },
  { code: 'ja', name: 'Japanese', flag: '🇯🇵', native: '日本語' },
  { code: 'ko', name: 'Korean', flag: '🇰🇷', native: '한국어' },
  { code: 'zh', name: 'Chinese', flag: '🇨🇳', native: '中文' },
];

export default function LanguageSelectionStep({ userData, onNext, onBack, canGoBack }) {
  const [selectedLanguage, setSelectedLanguage] = useState(userData.language || null);

  const handleLanguageSelect = (language) => {
    setSelectedLanguage(language);
  };

  const handleContinue = () => {
    if (selectedLanguage) {
      onNext({ language: selectedLanguage });
    }
  };

  return (
    <View style={styles.container} className="language-selection-container">
      <View style={styles.header} className="step-header">
        <Text style={styles.title} className="step-title">
          Select your language
        </Text>
        <Text style={styles.subtitle} className="step-subtitle">
          Choose your preferred language for learning
        </Text>
      </View>

      <ScrollView
        style={styles.languageGrid}
        className="language-grid"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.gridContainer}>
          {LANGUAGES.map((language) => (
            <LanguageCard
              key={language.code}
              language={language}
              isSelected={selectedLanguage?.code === language.code}
              onSelect={() => handleLanguageSelect(language)}
            />
          ))}
        </View>
      </ScrollView>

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
          title="Continue"
          onPress={handleContinue}
          disabled={!selectedLanguage}
          style={styles.continueButton}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: width < 400 ? 16 : 20,
  },
  header: {
    marginBottom: height < 700 ? 20 : 30,
    alignItems: 'center',
    paddingTop: 10,
  },
  title: {
    fontSize: width < 400 ? 24 : 28,
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: 8,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: width < 400 ? 14 : 16,
    color: '#6b7280',
    textAlign: 'center',
    lineHeight: 22,
    paddingHorizontal: 10,
  },
  languageGrid: {
    flex: 1,
    marginBottom: 10,
  },
  gridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    paddingBottom: 20,
    paddingHorizontal: 5,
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
