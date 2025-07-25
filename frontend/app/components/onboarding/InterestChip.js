import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';

export default function InterestChip({ interest, isSelected, onToggle }) {
  return (
    <TouchableOpacity
      style={[
        styles.chip,
        isSelected ? styles.chipSelected : styles.chipUnselected
      ]}
      className={`interest-chip ${isSelected ? 'interest-chip-selected' : 'interest-chip-unselected'}`}
      onPress={onToggle}
      activeOpacity={0.8}
    >
      <Text style={styles.icon} className="interest-icon">
        {interest.icon}
      </Text>
      <Text
        style={[
          styles.text,
          isSelected ? styles.textSelected : styles.textUnselected
        ]}
        className={`interest-text ${isSelected ? 'interest-text-selected' : 'interest-text-unselected'}`}
      >
        {interest.name}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1.5,
    marginRight: 8,
    marginBottom: 8,
    minHeight: 36,
  },
  chipUnselected: {
    backgroundColor: '#ffffff',
    borderColor: '#d1d5db',
  },
  chipSelected: {
    backgroundColor: '#4ECDC4',
    borderColor: '#4ECDC4',
    shadowColor: '#4ECDC4',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 2,
  },
  icon: {
    fontSize: 16,
    marginRight: 6,
  },
  text: {
    fontSize: 14,
    fontWeight: '500',
  },
  textUnselected: {
    color: '#374151',
  },
  textSelected: {
    color: '#ffffff',
  },
});
