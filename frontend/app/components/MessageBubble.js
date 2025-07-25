import React from 'react';

export default function MessageBubble({ type, text }) {
  const isUser = type === 'user';

  return (
    <div className={`message-bubble-wrapper ${isUser ? 'align-right' : 'align-left'}`}>
      <div className={`message-bubble ${isUser ? 'user' : 'agent'}`}>
        {text}
      </div>
    </div>
  );
}