import { useState, useEffect, useRef } from 'react';

export const SOUNDS = [
  { id: 'none', label: 'No Sound', url: '' },
  { id: 'rain', label: 'Rain', url: '/sounds/rain.mp3' },
  { id: 'forest', label: 'Forest', url: '/sounds/forest.mp3' },
  { id: 'water-stream', label: 'Water Stream', url: '/sounds/water-stream.mp3' },
];

export function useAudio(isTimerRunning: boolean) {
  const [activeSound, setActiveSoundState] = useState<string>(() => {
    return localStorage.getItem('pomodoro_sound') || 'none';
  });

  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Initialize audio element only once
  if (!audioRef.current && typeof Audio !== 'undefined') {
    audioRef.current = new Audio();
    audioRef.current.loop = true;
  }

  const setActiveSound = (id: string) => {
    setActiveSoundState(id);
    localStorage.setItem('pomodoro_sound', id);
  };

  // Derived: sound should play when timer is running AND a sound is selected
  const isPlaying = isTimerRunning && activeSound !== 'none';

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    if (activeSound === 'none' || !isTimerRunning) {
      audio.pause();
      if (activeSound === 'none') {
        audio.src = '';
      }
      return;
    }

    const soundObj = SOUNDS.find(s => s.id === activeSound);
    if (!soundObj) return;

    // Only change src if it's different to prevent resetting the track
    if (!audio.src.endsWith(soundObj.url)) {
      audio.src = soundObj.url;
    }

    console.log(`[Audio] Attempting to play ${soundObj.id}`);
    const playPromise = audio.play();
    if (playPromise !== undefined) {
      playPromise.then(() => {
        console.log(`[Audio] Successfully playing ${soundObj.id}`);
      }).catch((error) => {
        console.warn("[Audio] Autoplay blocked by browser:", error);
      });
    }
  }, [activeSound, isTimerRunning]);

  // Clean up on unmount
  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.src = '';
      }
    };
  }, []);

  return { activeSound, setActiveSound, isPlaying };
}
