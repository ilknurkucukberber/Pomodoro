import { useState, useEffect } from 'react';
import type { UserProfile, TimerSettings, TodoItem } from '../hooks/useUser';
import { LogOut, Settings, Save, CheckCircle2, Circle, Trash2, Plus, Edit3 } from 'lucide-react';
import { NumberStepper } from './NumberStepper';

interface UserPanelProps {
  profile: UserProfile | null;
  settings: TimerSettings;
  todos: TodoItem[];
  saveProfile: (p: UserProfile | null) => void;
  logout: () => void;
  updateSettings: (s: TimerSettings) => void;
  addTodo: (text: string) => void;
  toggleTodo: (id: string) => void;
  deleteTodo: (id: string) => void;
  currentMode: string;
}

export function UserPanel({ 
  profile, 
  settings, 
  todos, 
  saveProfile, 
  logout,
  updateSettings, 
  addTodo, 
  toggleTodo, 
  deleteTodo, 
  currentMode 
}: UserPanelProps) {
  const [isEditingSettings, setIsEditingSettings] = useState(false);
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  
  // Login / Profile Form State
  const [firstName, setFirstName] = useState(profile?.firstName || '');
  const [lastName, setLastName] = useState(profile?.lastName || '');
  const [goal, setGoal] = useState(profile?.dailyGoal || '');

  // Todo Form State
  const [newTaskText, setNewTaskText] = useState('');

  // Settings Form State
  const [pomodoro, setPomodoro] = useState(settings.pomodoro);
  const [shortBreak, setShortBreak] = useState(settings['short-break']);
  const [longBreak, setLongBreak] = useState(settings['long-break']);

  // Reset form fields when profile changes (e.g. after logout)
  useEffect(() => {
    setFirstName(profile?.firstName || '');
    setLastName(profile?.lastName || '');
    setGoal(profile?.dailyGoal || '');
    setIsEditingProfile(false);
  }, [profile]);

  const handleProfileSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!firstName.trim() || !lastName.trim()) return;
    saveProfile({ firstName: firstName.trim(), lastName: lastName.trim(), dailyGoal: goal.trim() });
    setIsEditingProfile(false);
  };

  const handleSaveSettings = () => {
    updateSettings({
      pomodoro: Number(pomodoro),
      'short-break': Number(shortBreak),
      'long-break': Number(longBreak)
    });
    setIsEditingSettings(false);
  };

  const handleAddTodo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskText.trim()) return;
    addTodo(newTaskText);
    setNewTaskText('');
  };

  const getMotivation = () => {
    if (currentMode === 'pomodoro') {
      const messages = ["Deep work creates real progress.", "One focused session can change your day."];
      return messages[Math.floor(Date.now() / 60000) % messages.length]; 
    }
    if (currentMode === 'short-break') return "A short reset is part of good work.";
    return "You've earned this longer pause.";
  };

  // If no profile exists OR user is actively editing their profile
  if (!profile || isEditingProfile) {
    return (
      <div className="user-panel glass-panel">
        <h2 className="panel-title">{isEditingProfile ? "Edit Profile" : "Welcome"}</h2>
        <p className="panel-subtitle">{isEditingProfile ? "Update your details below" : "Set up your workspace for a productive day"}</p>
        
        <form onSubmit={handleProfileSubmit} className="login-form">
          <div className="form-group">
            <label>First Name</label>
            <input type="text" value={firstName} onChange={e => setFirstName(e.target.value)} required placeholder="e.g. Alex" />
          </div>
          <div className="form-group">
            <label>Last Name</label>
            <input type="text" value={lastName} onChange={e => setLastName(e.target.value)} required placeholder="e.g. Johnson" />
          </div>
          <div className="form-group">
            <label>Daily Goal (Optional)</label>
            <input type="text" value={goal} onChange={e => setGoal(e.target.value)} placeholder="e.g. Finish 3 focus sessions" />
          </div>
          <div className="form-actions">
            <button type="submit" className="btn-primary-form">{isEditingProfile ? "Save Profile" : "Continue"}</button>
            {isEditingProfile && (
              <button type="button" className="btn-secondary-form" onClick={() => setIsEditingProfile(false)}>Cancel</button>
            )}
          </div>
        </form>
      </div>
    );
  }

  // Dashboard View
  return (
    <div className="user-panel glass-panel dashboard-view">
      <div className="panel-header">
        <div className="user-greeting">
          <h2>Hi, {profile.firstName} 👋</h2>
          {profile.dailyGoal ? (
            <p className="goal-text">Today's Goal: {profile.dailyGoal}</p>
          ) : (
            <p className="goal-text">Ready for a focused session?</p>
          )}
        </div>
        <div className="header-actions">
          <button onClick={() => setIsEditingProfile(true)} className="btn-icon-small" title="Edit Profile"><Edit3 size={16} /></button>
          <button onClick={logout} className="btn-icon-small" title="Log Out"><LogOut size={16} /></button>
        </div>
      </div>

      <div className="motivation-card">
        <p>"{getMotivation()}"</p>
      </div>

      <div className="todo-section">
        <div className="section-header">
          <h3>To-Do List</h3>
        </div>
        <form onSubmit={handleAddTodo} className="todo-form">
          <input 
            type="text" 
            placeholder="Add a new task..." 
            value={newTaskText} 
            onChange={(e) => setNewTaskText(e.target.value)} 
          />
          <button type="submit" className="btn-add-todo" disabled={!newTaskText.trim()}>
            <Plus size={18} />
          </button>
        </form>
        <div className="todo-list">
          {todos.length === 0 ? (
            <p className="empty-state">No tasks yet. Add one above.</p>
          ) : (
            todos.map(todo => (
              <div key={todo.id} className={`todo-item ${todo.completed ? 'completed' : ''}`}>
                <button className="todo-check" onClick={() => toggleTodo(todo.id)}>
                  {todo.completed ? <CheckCircle2 size={18} /> : <Circle size={18} />}
                </button>
                <span className="todo-text">{todo.text}</span>
                <button className="todo-delete" onClick={() => deleteTodo(todo.id)}>
                  <Trash2 size={16} />
                </button>
              </div>
            ))
          )}
        </div>
      </div>

      <div className="settings-section">
        <div className="section-header">
          <h3>Timer Settings</h3>
          <button className="btn-icon-small" onClick={() => setIsEditingSettings(!isEditingSettings)}>
            <Settings size={16} />
          </button>
        </div>

        {isEditingSettings ? (
          <div className="settings-form">
            <div className="form-group-row">
              <NumberStepper label="Focus (min)" value={pomodoro} onChange={setPomodoro} min={1} max={120} />
              <NumberStepper label="Short (min)" value={shortBreak} onChange={setShortBreak} min={1} max={60} />
              <NumberStepper label="Long (min)" value={longBreak} onChange={setLongBreak} min={1} max={60} />
            </div>
            <button className="btn-primary-form" onClick={handleSaveSettings}>
              <Save size={16} style={{ marginRight: '8px' }} /> Save
            </button>
          </div>
        ) : (
          <div className="settings-preview">
            <div className="setting-badge">Focus: {settings.pomodoro}m</div>
            <div className="setting-badge">Short: {settings['short-break']}m</div>
            <div className="setting-badge">Long: {settings['long-break']}m</div>
          </div>
        )}
      </div>
    </div>
  );
}
