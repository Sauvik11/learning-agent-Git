import React, { useState, useEffect, useRef } from 'react';
import Avatar from '../components/Avatar';
import MessageBubble from '../components/MessageBubble';
import OnboardingDemo from '../components/demo/OnboardingDemo';

export default function ClassroomScreen({ userProfile }) {
  const [messages, setMessages] = useState([]);
  const [bytes, setBytes] = useState([]);
  const [currentByteIndex, setCurrentByteIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [input, setInput] = useState('');
  const [audioInstance, setAudioInstance] = useState(null);
  const [hasInteracted, setHasInteracted] = useState(false);

  // Fetch byte data from backend
  useEffect(() => {
    const fetchBytes = async () => {
      try {
        const res = await fetch("http://127.0.0.1:5000/course/bytes");
        const data = await res.json();
        setBytes(data);
      } catch (err) {
        console.error("Failed to fetch bytes:", err);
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
          setMessages(prev => [...prev, { type: 'agent', text: lines[lineIndex] }]);
          lineIndex++;
          setTimeout(revealLines, 4500); // Adjust timing (ms) as needed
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
    <div className="classroom-screen">
      {/* Topic Header */}
      <div className="topic-header">📘 Interactive Lesson</div>

      {/* Main Content Area */}
      <div className="video-container">
        <div className="avatar-container">
          <Avatar size="small" />
        </div>
        <div className="subtitle-box">
          {messages.length > 0 && (
            <MessageBubble
              message={messages[messages.length - 1].text}
              isUser={messages[messages.length - 1].type === 'user'}
            />
          )}
        </div>
      </div>

      {/* Bottom Chat Container */}
      <div className="bottom-chat-container">
        <textarea
          ref={textareaRef}
          className="chat-history"
          value={messages.map((msg) => (msg.type === 'agent' ? msg.text : `👤 ${msg.text}`)).join('\n')}
          readOnly
        />
        <div className="chat-input-area">
          <div className="input-container">
            <input
              type="text"
              value={input}
              placeholder="Type your answer..."
              onChange={(e) => setInput(e.target.value)}
            />
            <button onClick={handleSubmit}>✈️</button>
          </div>
        </div>
      </div>

      {/* Start Lesson Button */}
      {!hasInteracted && (
        <div className="start-lesson-overlay">
          <button
            onClick={handleUserInteraction}
            className="px-6 py-3 text-white bg-indigo-600 rounded-lg text-xl shadow-lg hover:bg-indigo-700"
          >
            ▶️ Start Lesson
          </button>
        </div>
      )}
    </div>
  );
}
