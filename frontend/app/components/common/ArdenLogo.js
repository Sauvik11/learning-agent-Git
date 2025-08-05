import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors, typography, borderRadius } from '../../styles/designTokens';

export default function ArdenLogo({ size = 'medium', style }) {
  const logoSize = size === 'large' ? 100 : size === 'small' ? 60 : 80;
  const textSize = size === 'large' ? 28 : size === 'small' ? 18 : 24;
  const subtextSize = size === 'large' ? 14 : size === 'small' ? 10 : 12;

  return (
    <View style={[styles.container, style]}>
      <View style={[styles.logoContainer, { width: logoSize, height: logoSize }]}>
        <Text style={[styles.logoText, { fontSize: logoSize * 0.45 }]}>A</Text>
        <View style={styles.logoDecoration} />
      </View>
      <Text style={[styles.universityText, { fontSize: textSize }]}>ARDEN</Text>
      <Text style={[styles.universitySubtext, { fontSize: subtextSize }]}>UNIVERSITY</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
  },
  logoContainer: {
    backgroundColor: colors.primary[400],
    borderRadius: borderRadius.lg,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
    position: 'relative',
    // Add some visual elements to make it look more like the Arden logo
    shadowColor: colors.primary[600],
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 4,
  },
  logoText: {
    fontWeight: typography.fontWeight.bold,
    color: colors.text.inverse,
  },
  logoDecoration: {
    position: 'absolute',
    top: 10,
    right: 10,
    width: 20,
    height: 20,
    backgroundColor: colors.primary[200],
    borderRadius: borderRadius.sm,
    opacity: 0.7,
  },
  universityText: {
    fontWeight: typography.fontWeight.bold,
    color: colors.primary[600],
    letterSpacing: 2,
  },
  universitySubtext: {
    fontWeight: typography.fontWeight.medium,
    color: colors.text.secondary,
    letterSpacing: 1,
  },
});
