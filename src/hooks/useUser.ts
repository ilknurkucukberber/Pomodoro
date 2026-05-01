import { useState, useEffect } from 'react';

export interface UserProfile {
  firstName: string;
  lastName: string;
  dailyGoal: string;
}

export interface TimerSettings {
  pomodoro: number;
  'short-break': number;
  'long-break': number;
}

export interface TodoItem {
  id: string;
  text: string;
  completed: boolean;
}

export interface UserState {
  profile: UserProfile | null;
  settings: TimerSettings;
  todos: TodoItem[];
}

const DEFAULT_SETTINGS: TimerSettings = {
  pomodoro: 25,
  'short-break': 5,
  'long-break': 15,
};

export function useUser() {
  const [profile, setProfile] = useState<UserProfile | null>(() => {
    const saved = localStorage.getItem('pomodoro_user');
    return saved ? JSON.parse(saved) : null;
  });

  const [settings, setSettings] = useState<TimerSettings>(() => {
    const saved = localStorage.getItem('pomodoro_settings');
    return saved ? JSON.parse(saved) : DEFAULT_SETTINGS;
  });

  const [todos, setTodos] = useState<TodoItem[]>(() => {
    const saved = localStorage.getItem('pomodoro_todos');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    if (profile) {
      localStorage.setItem('pomodoro_user', JSON.stringify(profile));
    } else {
      localStorage.removeItem('pomodoro_user');
    }
  }, [profile]);

  useEffect(() => {
    localStorage.setItem('pomodoro_settings', JSON.stringify(settings));
  }, [settings]);

  useEffect(() => {
    localStorage.setItem('pomodoro_todos', JSON.stringify(todos));
  }, [todos]);

  const saveProfile = (newProfile: UserProfile | null) => {
    setProfile(newProfile);
  };

  const logout = () => {
    setProfile(null);
    setSettings(DEFAULT_SETTINGS);
    setTodos([]);
    localStorage.removeItem('pomodoro_user');
    localStorage.removeItem('pomodoro_settings');
    localStorage.removeItem('pomodoro_todos');
    localStorage.removeItem('pomodoro_sound');
    localStorage.removeItem('pomodoro_playing');
  };

  const updateSettings = (newSettings: TimerSettings) => {
    setSettings(newSettings);
  };

  const addTodo = (text: string) => {
    if (!text.trim()) return;
    setTodos(prev => [...prev, { id: crypto.randomUUID(), text: text.trim(), completed: false }]);
  };

  const toggleTodo = (id: string) => {
    setTodos(prev => prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const deleteTodo = (id: string) => {
    setTodos(prev => prev.filter(t => t.id !== id));
  };

  return { 
    profile, 
    settings, 
    todos, 
    saveProfile, 
    logout, 
    updateSettings, 
    addTodo, 
    toggleTodo, 
    deleteTodo 
  };
}
