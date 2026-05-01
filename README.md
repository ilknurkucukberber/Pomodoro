# 🍅 Premium Pomodoro

A modern, full-featured Pomodoro productivity dashboard with a cinematic dark UI, ambient soundscapes, and smart session management. Designed to feel like a premium SaaS product — minimal, focused, and beautiful.

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-6.0-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8.0-646CFF?logo=vite&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-green)

---

## ✨ Features

| Feature | Description |
|---------|-------------|
| **Pomodoro Timer** | Focus, Short Break, and Long Break modes with a smooth circular progress ring |
| **Ambient Sounds** | Rain, Forest, and Water Stream — loops seamlessly during active sessions |
| **Bell Alert** | Plays a bell sound when any session (focus or break) completes |
| **To-Do Tracking** | Add, complete, and delete tasks alongside your focus sessions |
| **User Profiles** | Personalized greeting, daily goals, full localStorage persistence |
| **Custom Durations** | Adjust focus & break lengths via a custom stepper with keyboard, button, and scroll input |
| **Glassmorphic UI** | Dark-mode-first design with frosted glass panels, neon accents, and micro-animations |
| **Responsive** | Fully adaptive layout for desktop and tablet viewports |

---

## 🏗 Architecture

The app follows a **hooks-based architecture** — all business logic lives in custom React hooks, keeping components thin and presentation-focused.

```
src/
├── hooks/                  # Business logic layer
│   ├── useTimer.ts         # Timer state machine (mode, countdown, bell)
│   ├── useAudio.ts         # Ambient sound engine (play/pause synced to timer)
│   └── useUser.ts          # Profile, settings, todos (localStorage persistence)
│
├── components/             # Presentation layer
│   ├── SoundSelector.tsx   # Ambient sound picker with status indicator
│   ├── UserPanel.tsx       # Profile, todos, settings dashboard
│   └── NumberStepper.tsx   # Custom numeric input (buttons + keyboard + scroll)
│
├── App.tsx                 # Root layout — wires hooks to components
├── App.css                 # Component-level styles
├── index.css               # Design tokens, resets, glass utilities
└── main.tsx                # React DOM entry point

public/
└── sounds/                 # Audio assets (ambient loops + bell)
```

### Data Flow

```
┌─────────────┐     ┌──────────────┐     ┌───────────────┐
│  useUser()  │────▶│  useTimer()  │────▶│  useAudio()   │
│  profile    │     │  mode        │     │  ambient sound│
│  settings   │     │  isRunning   │     │  synced to    │
│  todos      │     │  timeLeft    │     │  isRunning    │
└─────────────┘     └──────────────┘     └───────────────┘
       │                    │                     │
       ▼                    ▼                     ▼
┌─────────────────────────────────────────────────────────┐
│                      App.tsx                            │
│  Composes all hooks, passes state to components         │
└─────────────────────────────────────────────────────────┘
       │                    │                     │
       ▼                    ▼                     ▼
  UserPanel          Timer Ring UI          SoundSelector
```

### State Management

All state is managed through React hooks + `localStorage` — no external state library needed.

| State | Hook | Persistence |
|-------|------|-------------|
| User profile & daily goal | `useUser` | `localStorage` |
| Timer settings (durations) | `useUser` | `localStorage` |
| To-do items | `useUser` | `localStorage` |
| Sound preference | `useAudio` | `localStorage` |
| Timer countdown & mode | `useTimer` | In-memory only |
| Audio playback | `useAudio` | Synced to timer |

---

## 🎨 Design System

The UI is built on a **custom CSS design system** with HSL-based tokens:

- **Color Modes**: Each timer mode (Focus / Short Break / Long Break) has its own accent color with matching neon glow effects
- **Glassmorphism**: Frosted glass panels via `backdrop-filter: blur(16px)` with subtle borders
- **Typography**: [Inter](https://fonts.google.com/specimen/Inter) for body text, [Outfit](https://fonts.google.com/specimen/Outfit) for display/headings
- **Dark Theme**: Pure dark background (`#050505`) with layered surface elevations

---

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm 9+

### Installation

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/pomodoro.git
cd pomodoro

# Install dependencies
npm install

# Start the development server
npm run dev
```

The app will be available at `http://localhost:5173`

### Build for Production

```bash
npm run build
npm run preview
```

---

## 🛠 Tech Stack

| Technology | Purpose |
|-----------|---------|
| **React 19** | UI framework with hooks-based architecture |
| **TypeScript 6** | Type safety across the entire codebase |
| **Vite 8** | Fast dev server & optimized production builds |
| **Lucide React** | Lightweight, tree-shakeable icon library |
| **CSS (Vanilla)** | Custom design system — no utility framework dependency |
| **Web Audio API** | Native `<audio>` elements for ambient sounds & bell |

---

## 📁 Key Design Decisions

1. **No external state library** — React hooks + localStorage provide sufficient state management for a single-page productivity app, keeping the bundle lean.

2. **Audio synced to timer** — Ambient sounds automatically start/stop with the timer rather than requiring manual play/pause, creating a seamless focus flow.

3. **Custom NumberStepper** — The native `<input type="number">` has poor UX on many browsers. A custom component provides keyboard input, click buttons, and mouse wheel support.

4. **CSS over Tailwind** — A handcrafted design system gives full control over the glassmorphic aesthetic and neon glow effects that define the visual identity.

5. **Hooks as business logic layer** — All logic (timer, audio, persistence) is encapsulated in custom hooks, making components purely presentational and easy to test.

---

## 📄 License

This project is licensed under the MIT License.
