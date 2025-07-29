import React, { useState, useEffect, useRef } from 'react';
import { View, Text, StyleSheet, ScrollView, TextInput, TouchableOpacity, SafeAreaView, Dimensions } from 'react-native';
import Avatar from '../components/Avatar';
import MessageBubble from '../components/MessageBubble';
import { colors, typography, spacing, borderRadius, shadows, gradients } from '../styles/designTokens';

export default function ClassroomScreen({ userProfile }) {
  const [messages, setMessages] = useState([]);
  const [bytes, setBytes] = useState([]);
  const [currentByteIndex, setCurrentByteIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [input, setInput] = useState('');
  const [audioInstance, setAudioInstance] = useState(null);
  const [hasInteracted, setHasInteracted] = useState(false);
  const [lessonProgress, setLessonProgress] = useState(0);
  const [isTyping, setIsTyping] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // Fetch byte data from backend
  useEffect(() => {
    const fetchBytes = async () => {
      try {
        setIsLoading(true);
        const res = await fetch("http://127.0.0.1:5000/course/bytes");
        const data = await res.json();
        setBytes(data);
      } catch (err) {
        console.error("Failed to fetch bytes:", err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchBytes();
  }, []);

  // Play bytes sequentially
  useEffect(() => {
    if (
      hasInteracted &&
      bytes.length > 0 &&
      currentByteIndex < bytes.length &&
      !isPlaying
    ) {
      const currentByte = bytes[currentByteIndex];
      const lines = currentByte.content.split('\n').filter(line => line.trim() !== '');
      let lineIndex = -1;

      const revealLines = () => {
        if (lineIndex < lines.length) {
          // Show typing indicator before revealing message
          setIsTyping(true);
          setTimeout(() => {
            setMessages(prev => [...prev, { type: 'agent', text: lines[lineIndex] }]);
            setIsTyping(false);
            lineIndex++;
            setTimeout(revealLines, 4500); // Adjust timing (ms) as needed
          }, 1000); // Typing delay
        }
      };

      revealLines();
      setIsPlaying(true);

      const audio = new Audio(`http://127.0.0.1:5000${currentByte.audio_url}`);
      setAudioInstance(audio);

      audio.play().catch((err) => {
        console.error('Audio playback failed:', err);
        setIsPlaying(false);
      });

      audio.onended = () => {
        setIsPlaying(false);
        setCurrentByteIndex((prev) => prev + 1);
        // Update lesson progress
        setLessonProgress(((currentByteIndex + 1) / bytes.length) * 100);
      };
    }
  }, [bytes, currentByteIndex, isPlaying, hasInteracted]);

  const textareaRef = useRef(null);

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.scrollTop = textareaRef.current.scrollHeight;
    }
  }, [messages]);

  const handleUserInteraction = () => {
    setHasInteracted(true);
  };

  const handleSubmit = () => {
    if (input.trim() === '') return;
    setMessages(prev => [...prev, { type: 'user', text: input }]);
    setInput('');
    // future: send input to backend or use it to influence next content
  };



  return (
    <SafeAreaView style={styles.container}>
      {/* Topic Header */}
      <View style={styles.topicHeader}>
        <Text style={styles.topicHeaderText}>Interactive Lesson</Text>
      </View>

      {/* Lesson Progress */}
      {hasInteracted && bytes.length > 0 && (
        <View style={styles.lessonProgress}>
          <View style={styles.progressBar}>
            <View
              style={[styles.progressFill, { width: `${lessonProgress}%` }]}
            />
          </View>
          <Text style={styles.progressText}>
            Lesson {currentByteIndex + 1} of {bytes.length} • {Math.round(lessonProgress)}% Complete
          </Text>
        </View>
      )}

      {/* Main Content Area */}
      <View style={styles.videoContainer}>
        <View style={styles.avatarContainer}>
          <Avatar size="small" />
        </View>
        {/* <View style={styles.subtitleBox}>
          {isTyping ? (
            <View style={styles.typingIndicator}>
              <Text style={styles.typingText}>AI is typing</Text>
              <View style={styles.typingDots}>
                <View style={styles.dot} />
                <View style={styles.dot} />
                <View style={styles.dot} />
              </View>
            </View>
          ) : messages.length > 0 && (
            <MessageBubble
              type={messages[messages.length - 1].type}
              text={messages[messages.length - 1].text}
            />
          )}
        </View> */}
      </View>

      {/* Bottom Chat Container */}
      <View style={styles.bottomChatContainer}>
        <ScrollView
          ref={textareaRef}
          style={styles.chatHistory}
          showsVerticalScrollIndicator={false}
        >
          <Text style={styles.chatHistoryText}>
            {messages.map((msg) => (
              msg.type === 'agent' ? msg.text : `👤 ${msg.text}`
            )).join('\n')}
          </Text>
        </ScrollView>
        <View style={styles.chatInputArea}>
          <View style={styles.inputContainer}>
            <TextInput
              style={styles.textInput}
              value={input}
              placeholder="Type your answer..."
              placeholderTextColor="rgba(255, 255, 255, 0.6)"
              onChangeText={setInput}
              onSubmitEditing={handleSubmit}
              multiline={false}
            />
            <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
              <Text style={styles.submitButtonText}>✈️</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>

      {/* Start Lesson Button */}
      {!hasInteracted && (
        <View style={styles.startLessonOverlay}>
          <TouchableOpacity
            style={[styles.startLessonButton, isLoading && styles.disabledButton]}
            onPress={handleUserInteraction}
            disabled={isLoading}
          >
            <Text style={styles.startLessonButtonText}>
              {isLoading ? 'Loading...' : '▶️ Start Lesson'}
            </Text>
          </TouchableOpacity>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background.secondary,
  },
  topicHeader: {
    backgroundColor: colors.background.primary,
    paddingTop: spacing['2xl'],
    paddingHorizontal: spacing['2xl'],
    paddingBottom: spacing.lg,
    borderBottomLeftRadius: borderRadius['2xl'],
    borderBottomRightRadius: borderRadius['2xl'],
    ...shadows.md,
  },
  topicHeaderText: {
    color: colors.text.primary,
    fontSize: typography.fontSize['3xl'],
    fontWeight: typography.fontWeight.bold,
    textAlign: 'center',
  },
  lessonProgress: {
    marginHorizontal: spacing.lg,
    marginTop: spacing.sm,
    backgroundColor: colors.background.primary,
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    ...shadows.sm,
  },
  progressBar: {
    width: '100%',
    height: 6,
    backgroundColor: colors.border.light,
    borderRadius: borderRadius.sm,
    marginBottom: spacing.sm,
  },
  progressFill: {
    height: '100%',
    backgroundColor: colors.primary[500],
    borderRadius: borderRadius.sm,
  },
  progressText: {
    fontSize: typography.fontSize.xs,
    color: colors.text.secondary,
    textAlign: 'center',
    fontWeight: typography.fontWeight.medium,
  },
  videoContainer: {
    height: 280,
    backgroundColor: colors.background.primary,
    margin: spacing.lg,
    marginBottom: spacing.sm,
    borderRadius: borderRadius['2xl'],
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
    ...shadows.lg,
  },
  avatarContainer: {
    position: 'absolute',
    backgroundColor: colors.secondary[600],
    padding: spacing.md,
    borderRadius: borderRadius.full,
    borderWidth: 3,
    borderColor: colors.primary[200],
    ...shadows.md,
  },
  subtitleBox: {
    position: 'absolute',
    bottom: spacing.lg,
    left: spacing.lg,
    right: spacing.lg,
    backgroundColor: colors.background.primary,
    padding: spacing.md,
    borderRadius: borderRadius.lg,
    alignItems: 'center',
    ...shadows.lg,
  },
  typingIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  typingText: {
    fontSize: 14,
    color: '#6b7280',
    fontStyle: 'italic',
  },
  typingDots: {
    flexDirection: 'row',
    gap: 4,
  },
  dot: {
    width: 6,
    height: 6,
    backgroundColor: '#6b7280',
    borderRadius: 3,
  },
  bottomChatContainer: {
    flex: 1,
    backgroundColor: colors.background.primary,
    padding: spacing.lg,
    borderTopLeftRadius: borderRadius['2xl'],
    borderTopRightRadius: borderRadius['2xl'],
    ...shadows.xl,
  },
  chatHistory: {
    maxHeight: 120,
    backgroundColor: colors.background.tertiary,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    marginBottom: spacing.lg,
  },
  chatHistoryText: {
    flex: 1,
    fontSize: typography.fontSize.sm,
    color: colors.text.primary,
    lineHeight: typography.lineHeight.normal * typography.fontSize.sm,
  },
  chatInputArea: {
    width: '100%',
  },
  inputContainer: {

    position: 'relative',
    width: '100%',
  },
  textInput: {
    width: '100%',
    padding: spacing.lg,
    paddingRight: 60,
    fontSize: typography.fontSize.base,
    borderRadius: borderRadius.lg,
    borderWidth: 1,
    borderColor: colors.border.light,
    backgroundColor: colors.background.secondary,
    color: colors.text.primary,
  },
  submitButton: {
    position: 'absolute',
    right: spacing.sm,
    top: spacing.sm,
    bottom: spacing.sm,
    width: 40,
    backgroundColor: colors.primary[500],
    borderRadius: borderRadius.lg,
    justifyContent: 'center',
    alignItems: 'center',
    ...shadows.sm,
  },
  submitButtonText: {
    color: colors.text.inverse,
    fontSize: typography.fontSize.lg,
  },
  startLessonOverlay: {
    position: 'absolute',
    bottom: '25%',
    left: 0,
    right: 0,
    alignItems: 'center',
    padding: spacing.lg,
  },
  startLessonButton: {
    backgroundColor: colors.primary[500],
    paddingHorizontal: spacing['2xl'],
    paddingVertical: spacing.md,
    borderRadius: borderRadius.lg,
    ...shadows.md,
  },
  startLessonButtonText: {
    color: colors.text.inverse,
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.bold,
  },
  disabledButton: {
    opacity: 0.6,
  },
});
