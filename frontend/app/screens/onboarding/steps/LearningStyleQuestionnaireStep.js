import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Dimensions } from 'react-native';

const { width, height } = Dimensions.get('window');
import Button from '../../../components/common/Button';

const questions = [
  {
    id: 1,
    question: "When learning something new, you prefer to:",
    options: [
      { text: "Read detailed explanations and take notes", style: "visual" },
      { text: "Listen to explanations and discuss with others", style: "auditory" },
      { text: "Try it out hands-on and learn by doing", style: "kinesthetic" },
      { text: "Work through examples step by step", style: "logical" }
    ]
  },
  {
    id: 2,
    question: "In a classroom setting, you learn best when:",
    options: [
      { text: "The teacher uses diagrams, charts, and visual aids", style: "visual" },
      { text: "There are group discussions and verbal explanations", style: "auditory" },
      { text: "You can participate in activities and experiments", style: "kinesthetic" },
      { text: "Information is presented in a structured, logical order", style: "logical" }
    ]
  },
  {
    id: 3,
    question: "When solving problems, you tend to:",
    options: [
      { text: "Draw diagrams or make lists to organize your thoughts", style: "visual" },
      { text: "Talk through the problem with someone else", style: "auditory" },
      { text: "Jump in and try different approaches", style: "kinesthetic" },
      { text: "Break it down into logical steps", style: "logical" }
    ]
  },
  {
    id: 4,
    question: "You remember information best when:",
    options: [
      { text: "You can see it written down or in pictures", style: "visual" },
      { text: "You hear it explained or discuss it", style: "auditory" },
      { text: "You practice or apply it yourself", style: "kinesthetic" },
      { text: "It follows a clear, logical sequence", style: "logical" }
    ]
  },
  {
    id: 5,
    question: "When studying, you prefer to:",
    options: [
      { text: "Use highlighters, mind maps, and visual organizers", style: "visual" },
      { text: "Read aloud or listen to recordings", style: "auditory" },
      { text: "Take frequent breaks and move around", style: "kinesthetic" },
      { text: "Create outlines and follow a systematic approach", style: "logical" }
    ]
  }
];

const learningStyles = {
  visual: {
    name: "Visual Learner",
    description: "You learn best through seeing and visualizing information",
    color: "#4ECDC4",
    icon: "👁️",
    features: [
      "Prefers charts, diagrams, and visual aids",
      "Benefits from color-coding and highlighting",
      "Remembers faces better than names"
    ]
  },
  auditory: {
    name: "Auditory Learner",
    description: "You learn best through listening and verbal communication",
    color: "#45B7B8",
    icon: "👂",
    features: [
      "Learns well from lectures and discussions",
      "Benefits from reading aloud",
      "Remembers names better than faces"
    ]
  },
  kinesthetic: {
    name: "Kinesthetic Learner",
    description: "You learn best through hands-on experience and movement",
    color: "#96CEB4",
    icon: "✋",
    features: [
      "Prefers hands-on activities",
      "Benefits from taking breaks to move",
      "Learns by doing and practicing"
    ]
  },
  logical: {
    name: "Logical Learner",
    description: "You learn best through structured, step-by-step approaches",
    color: "#FFEAA7",
    icon: "🧠",
    features: [
      "Prefers organized, systematic information",
      "Benefits from clear sequences and patterns",
      "Enjoys problem-solving and analysis"
    ]
  }
};

export default function LearningStyleQuestionnaireStep({ userData, onNext, onBack, canGoBack, navigation }) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [showResult, setShowResult] = useState(false);
  const [determinedStyle, setDeterminedStyle] = useState(null);

  const handleAnswerSelect = (styleType) => {
    const newAnswers = {
      ...answers,
      [currentQuestion]: styleType
    };
    setAnswers(newAnswers);

    if (currentQuestion < questions.length - 1) {
      // Move to next question
      setTimeout(() => {
        setCurrentQuestion(currentQuestion + 1);
      }, 300);
    } else {
      // All questions answered, determine learning style
      determineLearningStyle(newAnswers);
    }
  };

  const determineLearningStyle = (allAnswers) => {
    const styleCounts = {};

    Object.values(allAnswers).forEach(style => {
      styleCounts[style] = (styleCounts[style] || 0) + 1;
    });

    const dominantStyle = Object.keys(styleCounts).reduce((a, b) =>
      styleCounts[a] > styleCounts[b] ? a : b
    );

    setDeterminedStyle(learningStyles[dominantStyle]);
    setShowResult(true);
  };

  const handleContinue = () => {
    onNext({ learningStyle: determinedStyle });
  };

  const handlePrevious = () => {
    if (showResult) {
      setShowResult(false);
      setCurrentQuestion(questions.length - 1);
    } else if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    } else if (canGoBack) {
      onBack();
    }
  };

  if (showResult) {
    return (
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.title}>Your Learning Style</Text>
          <Text style={styles.subtitle}>
            Based on your responses, we've identified your learning preference
          </Text>
        </View>

        <View style={[styles.resultCard, { borderColor: determinedStyle.color }]}>
          <View style={styles.resultHeader}>
            <View style={[styles.resultIconContainer, { backgroundColor: `${determinedStyle.color}20` }]}>
              <Text style={styles.resultIcon}>{determinedStyle.icon}</Text>
            </View>
            <View style={styles.resultTitleContainer}>
              <Text style={styles.resultName}>{determinedStyle.name}</Text>
              <Text style={styles.resultDescription}>{determinedStyle.description}</Text>
            </View>
          </View>

          <View style={styles.featuresContainer}>
            <Text style={styles.featuresTitle}>Key characteristics:</Text>
            {determinedStyle.features.map((feature, index) => (
              <View key={index} style={styles.featureItem}>
                <View style={[styles.featureDot, { backgroundColor: determinedStyle.color }]} />
                <Text style={styles.featureText}>{feature}</Text>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.buttonContainer}>
          <Button
            title="Back"
            variant="outline"
            onPress={handlePrevious}
            style={styles.backButton}
          />
          <Button
            title="Continue"
            onPress={handleContinue}
            style={styles.continueButton}
          />
        </View>
      </View>
    );
  }

  const question = questions[currentQuestion];

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Learning Style Assessment</Text>
        <Text style={styles.subtitle}>
          Step 3 of 4 • Question {currentQuestion + 1} of {questions.length}
        </Text>

        {/* Progress bar for questions */}
        <View style={styles.questionProgress}>
          <View style={styles.questionProgressBar}>
            <View
              style={[
                styles.questionProgressFill,
                { width: `${((currentQuestion + 1) / questions.length) * 100}%` }
              ]}
            />
          </View>
          <Text style={styles.questionProgressText}>
            {currentQuestion + 1} of {questions.length}
          </Text>
        </View>
      </View>

      <View style={styles.questionCard}>
        <View style={styles.questionHeader}>
          <Text style={styles.questionNumber}>Q{currentQuestion + 1}</Text>
          <Text style={styles.questionText}>{question.question}</Text>
        </View>

        <View style={styles.optionsContainer}>
          {question.options.map((option, index) => (
            <TouchableOpacity
              key={index}
              style={styles.optionButton}
              onPress={() => handleAnswerSelect(option.style)}
              activeOpacity={0.7}
            >
              <View style={styles.optionContent}>
                <View style={styles.optionIndicator}>
                  <Text style={styles.optionLetter}>
                    {String.fromCharCode(65 + index)}
                  </Text>
                </View>
                <Text style={styles.optionText}>{option.text}</Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <View style={styles.buttonContainer}>
        <Button
          title="Back"
          variant="outline"
          onPress={handlePrevious}
          style={styles.backButton}
          disabled={currentQuestion === 0 && !canGoBack}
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
  header: {
    marginBottom: height < 700 ? 20 : 32,
  },
  title: {
    fontSize: width < 400 ? 22 : 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 8,
    color: '#1f2937',
  },
  subtitle: {
    fontSize: width < 400 ? 14 : 16,
    textAlign: 'center',
    color: '#6b7280',
    marginBottom: 20,
    paddingHorizontal: 10,
  },
  questionProgress: {
    alignItems: 'center',
  },
  questionProgressBar: {
    width: '100%',
    height: 6,
    backgroundColor: '#e5e7eb',
    borderRadius: 3,
    marginBottom: 8,
  },
  questionProgressFill: {
    height: '100%',
    backgroundColor: '#4ECDC4',
    borderRadius: 3,
    transition: 'width 0.3s ease-in-out',
  },
  questionProgressText: {
    fontSize: 14,
    color: '#6b7280',
    fontWeight: '500',
  },
  questionCard: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: width < 400 ? 16 : 24,
    marginBottom: height < 700 ? 20 : 32,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 4,
  },
  questionHeader: {
    marginBottom: width < 400 ? 16 : 24,
  },
  questionNumber: {
    fontSize: width < 400 ? 12 : 14,
    fontWeight: 'bold',
    color: '#4ECDC4',
    marginBottom: 8,
    textAlign: 'center',
  },
  questionText: {
    fontSize: width < 400 ? 16 : 20,
    fontWeight: '600',
    color: '#1f2937',
    textAlign: 'center',
    lineHeight: width < 400 ? 22 : 28,
    paddingHorizontal: 5,
  },
  optionsContainer: {
    gap: 16,
  },
  optionButton: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 18,
    borderWidth: 2,
    borderColor: '#e2e8f0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
    transform: [{ scale: 1 }],
  },
  optionContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  optionIndicator: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#4ECDC4',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  optionLetter: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  optionText: {
    fontSize: 16,
    color: '#374151',
    flex: 1,
    lineHeight: 22,
  },
  resultCard: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 24,
    marginBottom: 32,
    borderWidth: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 5,
  },
  resultHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 24,
  },
  resultIconContainer: {
    width: 60,
    height: 60,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  resultIcon: {
    fontSize: 28,
  },
  resultTitleContainer: {
    flex: 1,
  },
  resultName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: 8,
  },
  resultDescription: {
    fontSize: 16,
    color: '#4b5563',
    lineHeight: 22,
  },
  featuresContainer: {
    gap: 12,
  },
  featuresTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1f2937',
    marginBottom: 8,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  featureDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginTop: 8,
  },
  featureText: {
    fontSize: 15,
    color: '#4b5563',
    flex: 1,
    lineHeight: 22,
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
});
