import React from 'react';
import './SessionHistory.css';
import { ArrowLeft, Clock } from 'lucide-react';

interface SessionHistoryProps {
  onBack: () => void;
}

const SessionHistory: React.FC<SessionHistoryProps> = ({ onBack }) => {
  // Real logic would pass this down from App state, prepending new sessions to the top of the list.
  const historySessions = [
    { id: 3, topic: 'React Reconciliation', date: 'Just now', score: 92 },
    { id: 1, topic: 'Garbage Collection in JavaScript', date: '2 hours ago', score: 85 },
    { id: 4, topic: 'Dependency Injection', date: '1 day ago', score: 45 },
    { id: 2, topic: 'OAuth 2.0 Flow', date: 'Yesterday', score: 60 },
  ];

  const getScoreColor = (score: number) => {
    // Map score 0-100 to Hue 0 (Red) to 120 (Green)
    const hue = Math.max(0, Math.min(120, (score / 100) * 120));
    return `hsl(${hue}, 70%, 40%)`; // Slightly dim for contrast on aesthetic bg
  };

  return (
    <div className="history-wrapper animate-slide-up">
      <div className="history-header">
         <button className="back-btn glass-panel" onClick={onBack}>
           <ArrowLeft size={20} /> Back
         </button>
         <h2><Clock size={24} className="inline-icon"/> Session History</h2>
      </div>

      <div className="history-list">
        {historySessions.map(session => (
          <div key={session.id} className="history-card glass-panel">
            <div className="history-info">
              <h3>{session.topic}</h3>
              <span className="history-date">{session.date}</span>
            </div>
            <div className="history-score">
               <span 
                 className="score-value" 
                 style={{ color: getScoreColor(session.score) }}
               >
                 {session.score}%
               </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SessionHistory;
