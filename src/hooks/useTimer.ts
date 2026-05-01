import { useState, useEffect, useCallback, useRef } from 'react';
import type { TimerSettings } from './useUser';

export type TimerMode = 'pomodoro' | 'short-break' | 'long-break';

export function useTimer(settings: TimerSettings) {
  const [mode, setMode] = useState<TimerMode>('pomodoro');
  const [timeLeft, setTimeLeft] = useState(settings['pomodoro'] * 60);
  const [isRunning, setIsRunning] = useState(false);

  // Bell sound ref — created once
  const bellRef = useRef<HTMLAudioElement | null>(null);
  if (!bellRef.current && typeof Audio !== 'undefined') {
    bellRef.current = new Audio('/sounds/bell.wav');
  }

  // Re-sync timeLeft when settings change (if timer is stopped and it's full time)
  useEffect(() => {
    if (!isRunning) {
      setTimeLeft(settings[mode] * 60);
    }
  }, [settings, mode, isRunning]);

  const switchMode = useCallback((newMode: TimerMode) => {
    setMode(newMode);
    setTimeLeft(settings[newMode] * 60);
    setIsRunning(false);
  }, [settings]);

  const toggleTimer = useCallback(() => {
    setIsRunning(prev => !prev);
  }, []);

  const resetTimer = useCallback(() => {
    setTimeLeft(settings[mode] * 60);
    setIsRunning(false);
  }, [mode, settings]);

  useEffect(() => {
    let intervalId: ReturnType<typeof setInterval>;

    if (isRunning && timeLeft > 0) {
      intervalId = setInterval(() => {
        setTimeLeft(prev => prev - 1);
      }, 1000);
    } else if (timeLeft === 0 && isRunning) {
      setIsRunning(false);
      // Play bell sound when timer completes
      if (bellRef.current) {
        bellRef.current.currentTime = 0;
        bellRef.current.play().catch(err => {
          console.warn('[Bell] Playback blocked:', err);
        });
      }
    }

    return () => {
      if (intervalId) clearInterval(intervalId);
    };
  }, [isRunning, timeLeft]);

  const progress = 1 - timeLeft / (settings[mode] * 60);

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const formattedTime = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;

  return {
    mode,
    timeLeft,
    isRunning,
    progress,
    formattedTime,
    switchMode,
    toggleTimer,
    resetTimer,
  };
}
