import React from 'react';
import { TouchableOpacity, Text, View, StyleSheet } from 'react-native';

export default function LanguageCard({ language, isSelected, onSelect }) {
  return (
    <TouchableOpacity
      style={[
        styles.card,
        isSelected ? styles.cardSelected : styles.cardUnselected
      ]}
      className={`language-card ${isSelected ? 'language-card-selected' : 'language-card-unselected'}`}
      onPress={onSelect}
      activeOpacity={0.8}
    >
      <View style={styles.flagContainer} className="flag-container">
        <Text style={styles.flag} className="flag">
          {language.flag}
        </Text>
      </View>

      <View style={styles.textContainer} className="text-container">
        <Text
          style={[
            styles.languageName,
            isSelected ? styles.languageNameSelected : styles.languageNameUnselected
          ]}
          className={`language-name ${isSelected ? 'language-name-selected' : 'language-name-unselected'}`}
        >
          {language.name}
        </Text>
        <Text
          style={[
            styles.nativeName,
            isSelected ? styles.nativeNameSelected : styles.nativeNameUnselected
          ]}
          className={`native-name ${isSelected ? 'native-name-selected' : 'native-name-unselected'}`}
        >
          {language.native}
        </Text>
      </View>

      {isSelected && (
        <View style={styles.checkmark} className="checkmark">
          <Text style={styles.checkmarkIcon}>✓</Text>
        </View>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '48%',
    marginBottom: 12,
    borderRadius: 12,
    borderWidth: 2,
    padding: 16,
    alignItems: 'center',
    position: 'relative',
    minHeight: 100,
  },
  cardUnselected: {
    backgroundColor: '#ffffff',
    borderColor: '#e5e7eb',
  },
  cardSelected: {
    backgroundColor: '#F0FDFC',
    borderColor: '#4ECDC4',
    shadowColor: '#4ECDC4',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 3,
  },
  flagContainer: {
    marginBottom: 8,
  },
  flag: {
    fontSize: 32,
  },
  textContainer: {
    alignItems: 'center',
  },
  languageName: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 2,
  },
  languageNameUnselected: {
    color: '#374151',
  },
  languageNameSelected: {
    color: '#0D9488',
  },
  nativeName: {
    fontSize: 14,
  },
  nativeNameUnselected: {
    color: '#6b7280',
  },
  nativeNameSelected: {
    color: '#4ECDC4',
  },
  checkmark: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#4ECDC4',
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkmarkIcon: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: 'bold',
  },
});
