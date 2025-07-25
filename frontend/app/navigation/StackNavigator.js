import React, { useState, useEffect } from 'react';
import { View, StyleSheet, Animated, Dimensions } from 'react-native';

const { width: screenWidth } = Dimensions.get('window');

export default function StackNavigator({
  screens,
  initialScreen = 0,
  onScreenChange,
  animationDuration = 300
}) {
  const [currentScreenIndex, setCurrentScreenIndex] = useState(initialScreen);
  const [slideAnim] = useState(new Animated.Value(0));
  const [isAnimating, setIsAnimating] = useState(false);

  const navigateToScreen = (screenIndex, direction = 'forward') => {
    if (isAnimating || screenIndex === currentScreenIndex) return;

    setIsAnimating(true);

    const toValue = direction === 'forward' ? -screenWidth : screenWidth;

    Animated.timing(slideAnim, {
      toValue,
      duration: animationDuration,
      useNativeDriver: true,
    }).start(() => {
      setCurrentScreenIndex(screenIndex);
      slideAnim.setValue(direction === 'forward' ? screenWidth : -screenWidth);

      Animated.timing(slideAnim, {
        toValue: 0,
        duration: animationDuration,
        useNativeDriver: true,
      }).start(() => {
        setIsAnimating(false);
        if (onScreenChange) {
          onScreenChange(screenIndex);
        }
      });
    });
  };

  const goToNext = () => {
    if (currentScreenIndex < screens.length - 1) {
      navigateToScreen(currentScreenIndex + 1, 'forward');
    }
  };

  const goToPrevious = () => {
    if (currentScreenIndex > 0) {
      navigateToScreen(currentScreenIndex - 1, 'backward');
    }
  };

  const goToScreen = (index) => {
    if (index >= 0 && index < screens.length) {
      const direction = index > currentScreenIndex ? 'forward' : 'backward';
      navigateToScreen(index, direction);
    }
  };

  const CurrentScreen = screens[currentScreenIndex];

  return (
    <View style={styles.container} className="stack-navigator">
      <Animated.View
        style={[
          styles.screenContainer,
          {
            transform: [{ translateX: slideAnim }]
          }
        ]}
        className="screen-container"
      >
        <CurrentScreen
          navigation={{
            goToNext,
            goToPrevious,
            goToScreen,
            currentIndex: currentScreenIndex,
            totalScreens: screens.length,
            canGoNext: currentScreenIndex < screens.length - 1,
            canGoBack: currentScreenIndex > 0,
            isAnimating
          }}
        />
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    overflow: 'hidden',
  },
  screenContainer: {
    flex: 1,
    width: '100%',
  },
});
