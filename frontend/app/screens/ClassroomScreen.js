import React, { useState } from 'react';
import Avatar from '../components/Avatar';
import MessageBubble from '../components/MessageBubble';
import '../styles/ClassroomScreen.css'; // basic styling

const dummyDialogue = [
  { type: 'agent', text: 'Welcome to the lesson on Photosynthesis!' },
  { type: 'agent', text: 'Let’s break it down into small bites.' },
  { type: 'agent', text: 'Here’s a quick image to help you visualize it.' },
  { type: 'media', url: '/sample-image.jpg', mediaType: 'image' },
  { type: 'agent', text: 'Now tell me — what do plants need to make food?' }
];

export default function ClassroomScreen() {
  const [messages, setMessages] = useState(dummyDialogue);
  const [input, setInput] = useState('');

  const handleSubmit = () => {
    if (input.trim() === '') return;
    setMessages([...messages, { type: 'user', text: input }]);
    setInput('');
    // later: trigger next byte from agent
  };

  const lastMediaIndex = [...messages].reverse().findIndex(msg => msg.type === 'media');
  const hasMedia = lastMediaIndex !== -1;

  return (
    <div className="classroom-screen">
      {/* Topic Header */}
      <div className="topic-header">🌱 Photosynthesis Basics</div>

      {/* Main Media/Avatar Area */}
      <div className="main-area">
        {hasMedia ? (
          <div className="media-container">
            <img src="/sample-image.jpg" alt="Lesson Visual" className="lesson-media" />
            <div className="mini-avatar"><Avatar size="small" /></div>
          </div>
        ) : (
          <div className="center-avatar"><Avatar /></div>
        )}
      </div>

      {/* Dialogue / Message Feed */}
      <div className="chat-area">
        {messages.map((msg, idx) => (
          msg.type !== 'media' && <MessageBubble key={idx} type={msg.type} text={msg.text} />
        ))}
      </div>

      {/* Input Field */}
      <div className="input-area">
        <input
          type="text"
          value={input}
          placeholder="Type your answer..."
          onChange={(e) => setInput(e.target.value)}
        />
        <button onClick={handleSubmit}>Send</button>
      </div>
    </div>
  );
}
