import { Play, Pause, RotateCcw, Focus } from 'lucide-react';
import { useTimer, type TimerMode } from './hooks/useTimer';
import { useUser } from './hooks/useUser';
import { useAudio } from './hooks/useAudio';
import { SoundSelector } from './components/SoundSelector';
import { UserPanel } from './components/UserPanel';
import './App.css';

const RADIUS = 140;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

function App() {
  const user = useUser();

  const {
    mode,
    isRunning,
    progress,
    formattedTime,
    switchMode,
    toggleTimer,
    resetTimer,
  } = useTimer(user.settings);

  const audio = useAudio(isRunning);

  const strokeDashoffset = CIRCUMFERENCE * progress;

  const modeLabels: Record<TimerMode, string> = {
    'pomodoro': 'Focus',
    'short-break': 'Short Break',
    'long-break': 'Long Break',
  };

  return (
    <div className={`app-container ${isRunning ? 'is-running' : ''}`}>
      <div className={`ambient-bg ${mode}`} />
      
      <div className="layout-grid">
        {/* Left Column - Main Timer & Sounds */}
        <div className="left-column">
          <SoundSelector 
            activeSound={audio.activeSound}
            setActiveSound={audio.setActiveSound}
            isPlaying={audio.isPlaying}
          />

          <main className="main-content glass-panel" style={{ borderRadius: '32px' }}>
            <div className="brand">
              <Focus size={20} />
              <span>Premium Pomodoro</span>
            </div>

            <div className="mode-selector glass-panel">
              {(['pomodoro', 'short-break', 'long-break'] as TimerMode[]).map((m) => (
                <button
                  key={m}
                  className={`mode-btn ${mode === m ? 'active' : ''}`}
                  onClick={() => switchMode(m)}
                >
                  {modeLabels[m]}
                </button>
              ))}
            </div>

            <div className="timer-container">
              <svg className="timer-svg" viewBox="0 0 320 320">
                <circle
                  className="timer-circle-bg"
                  cx="160"
                  cy="160"
                  r={RADIUS}
                />
                <circle
                  className={`timer-circle-progress ${mode}`}
                  cx="160"
                  cy="160"
                  r={RADIUS}
                  style={{
                    strokeDasharray: CIRCUMFERENCE,
                    strokeDashoffset: strokeDashoffset,
                  }}
                />
              </svg>

              <div className="timer-text-container">
                <div className="timer-time">{formattedTime}</div>
                <div className="timer-status">{isRunning ? 'Running' : 'Paused'}</div>
              </div>
            </div>

            <div className="controls">
              <button className="btn-icon" onClick={resetTimer} title="Reset Timer">
                <RotateCcw size={24} />
              </button>
              
              <button className={`btn-primary ${mode}`} onClick={toggleTimer}>
                {isRunning ? <Pause size={32} /> : <Play size={32} style={{ marginLeft: '4px' }} />}
              </button>
              
              <button className="btn-icon" style={{ opacity: 0, pointerEvents: 'none' }}>
                <RotateCcw size={24} />
              </button>
            </div>
          </main>
        </div>

        {/* Right Column - User & Settings */}
        <div className="right-column">
          <UserPanel 
            profile={user.profile}
            settings={user.settings}
            todos={user.todos}
            saveProfile={user.saveProfile}
            logout={user.logout}
            updateSettings={user.updateSettings}
            addTodo={user.addTodo}
            toggleTodo={user.toggleTodo}
            deleteTodo={user.deleteTodo}
            currentMode={mode}
          />
        </div>
      </div>
    </div>
  );
}

export default App;
