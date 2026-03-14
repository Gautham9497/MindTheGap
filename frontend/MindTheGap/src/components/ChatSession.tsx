import React, { useState } from 'react';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';
import AudioRecorder from './AudioRecorder';
import './ChatSession.css';

interface ChatSessionProps {
  onNext: () => void;
  onFinish: () => void;
  onBack: () => void;
}

const PLACEHOLDER_QUESTIONS = [
  "You said garbage collection frees unused memory. Can you explain *how* the runtime decides a variable is \"no longer used\"?",
  "What's the difference between stack and heap memory? How does a garbage collector interact with each?",
];

const ChatSession: React.FC<ChatSessionProps> = ({ onFinish, onBack }) => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [isRecording, setIsRecording] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);

  const handleRecordStart = () => setIsRecording(true);

  const handleRecordStop = () => {
    setIsRecording(false);
    setIsAnimating(true);
    setTimeout(() => {
      if (currentQuestion < PLACEHOLDER_QUESTIONS.length - 1) {
        setCurrentQuestion(prev => prev + 1);
      } else {
        onFinish();
      }
      setIsAnimating(false);
    }, 380);
  };

  return (
    <div className="flashcard-wrapper">

      {/* Top row: back button */}
      <div className="fc-top-row">
        <button className="fc-back-btn glass-panel" onClick={onBack}>
          <ArrowLeft size={18} /> Home
        </button>
      </div>

      {/* Animating question card - fills remaining space */}
      <div className={`question-card glass-panel ${isAnimating ? 'card-exit' : 'card-enter'}`}>
        <p className="question-text">{PLACEHOLDER_QUESTIONS[currentQuestion]}</p>
      </div>

      {/* Bottom controls: Mic + End Session */}
      <div className="flashcard-controls">
        <AudioRecorder
          isRecording={isRecording}
          onStart={handleRecordStart}
          onStop={handleRecordStop}
        />
        <button className="end-session-btn glass-panel" onClick={onFinish}>
          <CheckCircle2 size={18} /> End Session
        </button>
      </div>
    </div>
  );
};

export default ChatSession;
