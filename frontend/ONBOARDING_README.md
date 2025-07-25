# Onboarding System Documentation

## Overview

This React Native application includes a comprehensive onboarding system that works seamlessly on both web and mobile platforms. The onboarding flow collects user preferences to personalize the learning experience.

## Features

### 🌍 Multi-Platform Support
- **Web**: Responsive design with CSS media queries
- **Mobile**: Native React Native components with platform-specific styling
- **Shared Components**: Reusable components that work across platforms

### 📱 Onboarding Flow
1. **Language Selection**: Choose preferred learning language
2. **Learning Style Assessment**: Visual, Auditory, Kinesthetic, or Reading/Writing
3. **Interest Selection**: Pick topics of interest from various categories
4. **Welcome & Name Input**: Personalized welcome with name collection

### 🎨 Design System
- **Responsive Layout**: Adapts to different screen sizes
- **Consistent Styling**: Shared design tokens and components
- **Smooth Animations**: CSS transitions and React Native animations
- **Accessibility**: Proper focus management and screen reader support

## Folder Structure

```
frontend/app/
├── screens/
│   ├── onboarding/
│   │   ├── OnboardingScreen.js          # Main onboarding container
│   │   └── steps/
│   │       ├── LanguageSelectionStep.js  # Language selection
│   │       ├── LearningStyleStep.js      # Learning style assessment
│   │       ├── InterestsStep.js          # Interest selection
│   │       └── WelcomeStep.js            # Final welcome step
│   └── ClassroomScreen.js               # Main app screen
├── components/
│   ├── common/
│   │   └── Button.js                    # Reusable button component
│   ├── onboarding/
│   │   ├── ProgressIndicator.js         # Progress bar and dots
│   │   ├── LanguageCard.js              # Language selection card
│   │   ├── LearningStyleCard.js         # Learning style card
│   │   └── InterestChip.js              # Interest selection chip
│   └── demo/
│       └── OnboardingDemo.js            # Demo component showing results
├── styles/
│   ├── common/
│   │   └── Button.css                   # Button styles for web
│   └── onboarding/
│       ├── OnboardingScreen.css         # Main onboarding styles
│       ├── LanguageSelectionStep.css    # Language step styles
│       ├── LearningStyleStep.css        # Learning style styles
│       ├── InterestsStep.css            # Interests step styles
│       ├── WelcomeStep.css              # Welcome step styles
│       ├── ProgressIndicator.css        # Progress indicator styles
│       ├── LanguageCard.css             # Language card styles
│       ├── LearningStyleCard.css        # Learning style card styles
│       └── InterestChip.css             # Interest chip styles
└── utils/
    └── storage.js                       # Cross-platform storage utility
```

## Key Components

### OnboardingScreen
Main container that manages the multi-step flow with:
- Step navigation
- Progress tracking
- Data collection and persistence
- Completion callback

### Step Components
Each step is a self-contained component with:
- Form validation
- Navigation controls
- Responsive design
- Smooth transitions

### Shared Components
- **Button**: Configurable button with multiple variants
- **ProgressIndicator**: Visual progress tracking
- **Cards/Chips**: Interactive selection components

## Data Flow

1. **User Interaction**: User makes selections in each step
2. **State Management**: Data is collected in the main onboarding state
3. **Persistence**: Completed data is saved to local storage
4. **App Navigation**: App switches to main interface after completion

## Storage

The app uses a custom storage utility that:
- Uses localStorage on web
- Falls back to in-memory storage on mobile (can be extended with AsyncStorage)
- Provides consistent API across platforms

## Responsive Design

### Breakpoints
- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

### Adaptive Features
- Grid layouts adjust to screen size
- Typography scales appropriately
- Touch targets are optimized for mobile
- Hover states work on desktop

## Customization

### Adding New Steps
1. Create a new step component in `steps/`
2. Add corresponding CSS file
3. Update the `ONBOARDING_STEPS` array in `OnboardingScreen.js`

### Styling
- Modify CSS files for web-specific styling
- Update StyleSheet objects for React Native styling
- Use consistent design tokens across components

### Data Collection
- Extend the `userData` object structure
- Update storage keys as needed
- Modify the completion callback to handle new data

## Testing

To test the onboarding flow:
1. Run `npm start` in the frontend directory
2. Open web browser or mobile simulator
3. Complete the onboarding flow
4. Use the demo component to view collected data
5. Reset onboarding to test again

## Future Enhancements

- Add form validation
- Implement skip options
- Add more learning style assessments
- Include accessibility improvements
- Add analytics tracking
- Implement A/B testing for different flows
