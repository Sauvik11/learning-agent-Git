import React, { useState, useEffect } from 'react';
import Avatar from '../components/Avatar';
import MessageBubble from '../components/MessageBubble';
import '../styles/ClassroomScreen.css';

export default function ClassroomScreen() {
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
      setMessages((prev) => [...prev, { type: 'agent', text: currentByte.content }]);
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

      {/* Main Avatar or Media */}
      <div className="main-area">
        <div className="media-container">
          {/* For now, no media. Show full avatar */}
          <div className="center-avatar">
            <Avatar />
          </div>
        </div>
      </div>
  {!hasInteracted && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-70 z-50">
          <button
            onClick={handleUserInteraction}
            className="px-6 py-3 text-white bg-indigo-600 rounded-lg text-xl shadow-lg hover:bg-indigo-700"
          >
            ▶️ Start Lesson
          </button>
        </div>
      )}
      {/* Chat Feed */}
      <div className="chat-area">
        {messages.map((msg, idx) => (
          <MessageBubble key={idx} type={msg.type} text={msg.text} />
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
