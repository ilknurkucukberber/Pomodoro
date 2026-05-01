import { Volume2, VolumeX, Music } from 'lucide-react';
import { SOUNDS } from '../hooks/useAudio';

interface SoundSelectorProps {
  activeSound: string;
  setActiveSound: (id: string) => void;
  isPlaying: boolean;
}

export function SoundSelector({ activeSound, setActiveSound, isPlaying }: SoundSelectorProps) {
  return (
    <div className="sound-selector glass-panel">
      <div className="sound-header">
        <Music size={16} />
        <span>Ambient Sounds</span>
        {isPlaying && activeSound !== 'none' ? <Volume2 size={16} className="sound-playing-icon" /> : <VolumeX size={16} className="sound-muted-icon" />}
      </div>
      
      <div className="sound-options">
        {SOUNDS.map(sound => (
          <button
            key={sound.id}
            className={`sound-btn ${activeSound === sound.id ? 'active' : ''}`}
            onClick={() => setActiveSound(sound.id)}
          >
            {sound.label}
          </button>
        ))}
      </div>

      <p className="sound-hint">
        {activeSound === 'none' 
          ? 'Select a sound — it will play while the timer runs.' 
          : isPlaying 
            ? '♫ Playing...' 
            : 'Sound will play when the timer starts.'}
      </p>
    </div>
  );
}
