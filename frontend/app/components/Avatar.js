import React from 'react';
import { Image, StyleSheet } from 'react-native';

export default function Avatar({ size = 'large' }) {
  // Increased size values
  const avatarSize = size === 'small' ? 220 : 300;

  return (
    <Image
      source={require('../assets/avatars/avatar-sportsman.png')}
      style={[
        styles.avatar,
        { width: avatarSize, height: avatarSize },
      ]}
      resizeMode="cover"
    />
  );
}

const styles = StyleSheet.create({
  avatar: {
    borderRadius: 999, // Circular
  },
});
