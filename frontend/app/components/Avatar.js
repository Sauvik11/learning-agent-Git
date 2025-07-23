import React from 'react';

export default function Avatar({ size = 'large' }) {
  const avatarSize = size === 'small' ? 50 : 120;
  return (
    <img
      src="/avatar-placeholder.png"
      alt="Avatar"
      style={{
        width: avatarSize,
        height: avatarSize,
        borderRadius: '50%',
        objectFit: 'cover',
      }}
    />
  );
}
