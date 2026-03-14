import { useState } from 'react';
import './App.css';
import { Brain, Activity, Clock } from 'lucide-react';
import AudioRecorder from './components/AudioRecorder.tsx';
import ChatSession from './components/ChatSession.tsx';
import DiagnosticReport from './components/DiagnosticReport.tsx';
import SessionHistory from './components/SessionHistory.tsx';

// Define the core application states
export type AppState = 'landing' | 'recording' | 'loading' | 'chatting' | 'report' | 'history';

function App() {
  const [appState, setAppState] = useState<AppState>('landing');
  
  // Dummy session data for the placeholder
  const dummyReport = {
    mastery_score: 65,
    weak_concepts: ['Memory Management', 'Garbage Collection Cycles'],
    breakpoints: ['Failed to explain how heap memory relates to the stack', 'Confused reference counting with tracing GC'],
    concept_map: [
      { concept: 'Stack Allocation', strength: 'strong' as const },
      { concept: 'Heap Allocation', strength: 'strong' as const },
      { concept: 'Reference Counting', strength: 'weak' as const },
      { concept: 'Mark and Sweep', strength: 'weak' as const },
    ]
  };

  const handleStartRecording = () => {
    setAppState('recording');
  };

  const handleStopRecording = () => {
    setAppState('loading');
    
    // Simulate backend processing
    setTimeout(() => {
      // For testing, cycle through states based on some dummy logic or just go to chatting first
      // In a real flow, if it's the first question, go to 'chatting'
      setAppState('chatting');
    }, 2000);
  };

  return (
    <div className="app-container">
      {/* Background ambient elements */}
      <div className="ambient-blob blob-1"></div>
      <div className="ambient-blob blob-2"></div>
      
      <main className="main-content">
        {/* Header Area */}
        {appState === 'landing' && (
          <header className="app-header">
             <Brain size={32} className="logo-icon" />
             <h1 className="text-gradient">MindTheGap</h1>
          </header>
        )}

        {appState === 'landing' && (
          <button 
            className="history-icon-btn glass-panel" 
            onClick={() => setAppState('history')}
            title="Session History"
          >
            <Clock size={24} />
          </button>
        )}

        {/* Dynamic State Machine Renderer */}
        <div className="state-container">
          {appState === 'landing' && (
            <div className="landing-view animate-slide-up">
              <h2 className="title">Explain a concept.</h2>
              <p className="subtitle">Speak freely. Uncover the gaps in your understanding.</p>
              
              <div className="mic-container">
                <AudioRecorder 
                   isRecording={false} 
                   onStart={handleStartRecording} 
                   onStop={handleStopRecording} 
                />
                <p className="mic-hint">Tap to begin your explanation</p>
              </div>
            </div>
          )}

          {appState === 'recording' && (
            <div className="recording-view animate-slide-up">
              <div className="mic-container">
                 <AudioRecorder 
                   isRecording={true} 
                   onStart={handleStartRecording} 
                   onStop={handleStopRecording} 
                 />
                 <p className="mic-hint">Tap to stop recording</p>
              </div>
            </div>
          )}

          {appState === 'loading' && (
            <div className="loading-view animate-slide-up">
               <Activity size={48} className="spinner-icon" />
               <h2>Analyzing your reasoning...</h2>
               <p className="subtitle text-gradient">Looking for conceptual gaps</p>
            </div>
          )}

          {appState === 'chatting' && (
            <div className="chatting-view animate-slide-up">
               <ChatSession 
                 onNext={() => setAppState('recording')} 
                 onFinish={() => setAppState('report')}
                 onBack={() => setAppState('landing')}
               />
            </div>
          )}

          {appState === 'report' && (
            <div className="report-view animate-slide-up">
               <DiagnosticReport data={dummyReport} />
               <button className="reset-btn glass-panel" onClick={() => setAppState('landing')}>
                 New Session
               </button>
            </div>
          )}

          {appState === 'history' && (
             <SessionHistory onBack={() => setAppState('landing')} />
          )}
        </div>
      </main>
    </div>
  );
}

export default App;
