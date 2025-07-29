import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors, typography, spacing, borderRadius, shadows } from '../styles/designTokens';

export default function MessageBubble({ type, text }) {
  const isUser = type === 'user';

  return (
    <View style={[styles.messageBubbleWrapper, isUser ? styles.alignRight : styles.alignLeft]}>
      <View style={[styles.messageBubble, isUser ? styles.userBubble : styles.agentBubble]}>
        <Text style={[styles.messageText, isUser ? styles.userText : styles.agentText]}>
          {text}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  messageBubbleWrapper: {
    marginBottom: spacing.sm,
    paddingHorizontal: spacing.lg,
  },
  alignLeft: {
    alignItems: 'flex-start',
  },
  alignRight: {
    alignItems: 'flex-end',
  },
  messageBubble: {
    maxWidth: '85%',
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    borderRadius: borderRadius.lg,
    ...shadows.sm,
  },
  agentBubble: {
    backgroundColor: colors.primary[500],
    borderBottomLeftRadius: borderRadius.sm,
  },
  userBubble: {
    backgroundColor: colors.accent.green,
    borderBottomRightRadius: borderRadius.sm,
  },
  messageText: {
    fontSize: typography.fontSize.base,
    lineHeight: typography.lineHeight.normal * typography.fontSize.base,
  },
  agentText: {
    color: colors.text.inverse,
  },
  userText: {
    color: colors.text.inverse,
  },
});