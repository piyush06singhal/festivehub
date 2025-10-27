# 🪔 Deepavali Festival Website

Interactive Diwali celebration website with games, traditions, and cultural content.

## Features

- **Home** - Animated landing with fireworks
- **Traditions** - Cultural significance and rituals
- **Timeline** - 5-day festival schedule
- **Wishes** - Send personalized greetings
- **Rangoli Generator** - Create AI-generated patterns (6 color palettes, 3 complexity levels)
- **Games** - Diya Catch & Advanced Firecracker Show
- **Recipes** - Traditional sweet recipes
- **Diya Ceremony** - Interactive lighting experience (5 patterns)

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:3001](https://festivehub.vercel.app/)

## Tech Stack

- React 18 + Vite
- Framer Motion (animations)
- Three.js + React Three Fiber (3D)
- Zustand (state management)
- Tailwind CSS

## Controls

- **Mute/Unmute** - Speaker icon (top-right navbar)
- **Navigation** - Auto-highlights on scroll
- **Games** - Mouse/touch controls

## Project Structure

```
src/
├── components/
│   ├── Home/
│   ├── Traditions/
│   ├── Timeline/
│   ├── Wishes/
│   ├── Rangoli/
│   ├── Games/
│   ├── Recipes/
│   ├── VirtualPuja/
│   ├── Navbar/
│   └── shared/
├── store/
└── App.jsx
```

## Build

```bash
npm run build
npm run preview
```

## License

MIT
