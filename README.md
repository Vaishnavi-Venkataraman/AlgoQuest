# ⚔️ AlgoQuest — Master DSA Through Epic Adventures

A full-stack web application that teaches Data Structures & Algorithms through immersive storytelling, gamification, and interactive challenges.

---

## 🗂️ Project Structure

```
algoquest/
├── client/              # React frontend
│   └── src/
│       ├── context/     # Auth context (global user state)
│       ├── pages/       # AuthPage, Dashboard, ChapterPage, Leaderboard
│       ├── utils/       # All chapter/quest content data
│       └── styles/      # Global CSS (dark theme, design system)
├── server/              # Node.js + Express backend
│   ├── models/          # Mongoose User model
│   ├── routes/          # auth, progress, leaderboard, users
│   └── middleware/      # JWT auth middleware
└── package.json         # Root scripts (runs both together)
```

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- MongoDB (local install or [MongoDB Atlas](https://www.mongodb.com/atlas) free tier)
- npm

### 1. Install all dependencies
```bash
npm run install:all
```

### 2. Configure the server
```bash
cd server
cp .env.example .env
```

Edit `server/.env`:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/algoquest
JWT_SECRET=change_this_to_a_long_random_secret
CLIENT_URL=http://localhost:3000
```

> **MongoDB Atlas (cloud):** Replace `MONGODB_URI` with your Atlas connection string.

### 3. Run in development
```bash
# From the root folder — starts both client (port 3000) and server (port 5000)
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## 🎮 Features

### Learning Content (10 chapters)
| Chapter | Topic | Difficulty |
|---|---|---|
| The Array Archipelago | Arrays & Dynamic Arrays | Beginner |
| The Linked Labyrinth | Linked Lists | Beginner |
| The Stack & Queue Citadel | Stacks, Queues, Deques | Beginner |
| The Hashing Halls | Hash Maps & Hash Sets | Intermediate |
| The Forest of Trees | Binary Trees & BST | Intermediate |
| The Graph Galaxy | Graphs, BFS & DFS | Intermediate |
| The Sorting Sanctum | Sorting Algorithms | Intermediate |
| The Heap Highlands | Heaps & Priority Queues | Advanced |
| The DP Dungeon | Dynamic Programming | Advanced |
| The Complexity Colosseum | Time & Space Complexity | Advanced |

### Gamification
- **XP & Levels** — earn XP per chapter, level up every 500 XP
- **10 Badges** — First Blood, Array Master, Tree Whisperer, DP Sage, On Fire, Unstoppable, Rising Star, Legend, Perfectionist, Completionist
- **Titles** — 7 progressive titles from "Apprentice Coder" → "DSA Master"
- **Daily Streaks** — tracks consecutive days of activity
- **Leaderboard** — ranked by XP, streak, or chapters completed

### Auth & Progress
- JWT-based authentication (register / login)
- Persistent progress stored in MongoDB
- Badge auto-award on the backend
- Token stored in localStorage, auto-restored on reload

---

## 🏗️ Tech Stack

| Layer | Tech |
|---|---|
| Frontend | React 18, React Router v6, Framer Motion, Axios |
| Backend | Node.js, Express 4 |
| Database | MongoDB + Mongoose |
| Auth | JWT (jsonwebtoken) + bcryptjs |
| Styling | Custom CSS design system (dark theme, CSS variables) |

---

## 📦 Production Build

```bash
# Build React app
cd client && npm run build

# Serve static files from Express (add to server/index.js):
# app.use(express.static(path.join(__dirname, '../client/build')));
# app.get('*', (req, res) => res.sendFile(path.join(__dirname, '../client/build/index.html')));
```

---

## 🔧 Extending the Project

### Adding a new chapter
Edit `client/src/utils/chapters.js` — add a new object to the `CHAPTERS` array following the existing schema:
```js
{
  id: 'my-chapter',
  title: 'The Title',
  subtitle: 'Concept Name',
  icon: '🧩',
  color: '#hexcolor',
  xp: 80,
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced',
  world: 'The Foundations' | 'The Middle Kingdoms' | 'The High Peaks',
  story: 'Narrative HTML string with <span class="c-name">CharacterName</span>',
  concepts: ['concept 1', 'concept 2'],
  questions: [{ story, challenge, type: 'mcq', options: [], answer: index, explanation }]
}
```

Also add the chapter `id` to the matching world in `WORLDS`, and add the corresponding badge + unlock condition in `server/routes/progress.js`.

### Adding a question type
Currently only `mcq` (multiple choice) is implemented. To add code input questions, add a new component in `client/src/pages/ChapterPage.jsx` and handle the new `type` field.

---

## 🌐 Deployment

- **Frontend:** Vercel, Netlify, or any static host — point to `client/build`
- **Backend:** Railway, Render, Heroku, or a VPS — set environment variables
- **Database:** MongoDB Atlas (free M0 cluster is plenty to start)
