# PacePal - Personal Habit & Routine Builder

A full-stack MERN application for managing personal habits, tracking daily completion, building consistency, and monitoring streaks.

## Features

- 🎯 Create and manage personal habits
- ✅ Track daily habit completion
- 🔥 Monitor current and best streaks
- 📊 View weekly progress analytics
- 🔄 Create morning/evening routines
- 👤 User authentication with JWT
- 📈 Analyze personal productivity

## Tech Stack

### Frontend
- React.js
- Vite
- React Router
- Fetch API
- CSS3

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- bcryptjs

## Project Structure

```
PacePal/
├── README.md
├── client/                 # React Frontend
│   ├── package.json
│   ├── index.html
│   └── src/
│       ├── main.jsx
│       ├── App.jsx
│       ├── api.js
│       ├── styles.css
│       ├── components/
│       ├── context/
│       └── pages/
└── server/                # Express Backend
    ├── package.json
    ├── server.js
    ├── .env.example
    ├── middleware/
    ├── models/
    └── routes/
```

## Installation

### Backend Setup

1. Navigate to server directory:
```bash
cd server
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file from example:
```bash
cp .env.example .env
```

4. Configure your MongoDB URI in `.env`

5. Start the server:
```bash
npm run dev
```

Expected output:
```
PacePal server running on http://localhost:5000
```

### Frontend Setup

1. Navigate to client directory:
```bash
cd client
```

2. Install dependencies:
```bash
npm install
```

3. Start development server:
```bash
npm run dev
```

Expected output:
```
Local: http://localhost:5173
```

4. Open browser and visit `http://localhost:5173`

## Prerequisites

- Node.js (v14+)
- MongoDB running locally or MongoDB Atlas connection string
- npm or yarn

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user

### Habits
- `GET /api/habits` - Get all habits
- `POST /api/habits` - Create new habit
- `PUT /api/habits/:id` - Update habit
- `DELETE /api/habits/:id` - Delete habit
- `POST /api/habits/:id/toggle` - Toggle habit completion

### Routines
- `GET /api/routines` - Get all routines
- `POST /api/routines` - Create new routine
- `DELETE /api/routines/:id` - Delete routine

## Usage

1. Register a new account
2. Login with your credentials
3. Create habits with categories, targets, and icons
4. Mark habits complete daily
5. Track your streak and progress
6. Create routines for your morning/evening
7. View analytics and 7-day activity chart

## Example Habits

- 💧 Drink 8 glasses of water
- 📚 Read for 30 minutes
- 🏃 Exercise
- 🧘 Meditation
- 💻 Practice coding

## Future Features

- AI Habit Coach
- Smart Reminders
- Advanced Analytics with Calendar
- Gamification (Badges, Points, Achievements)
- Dark Mode
- Habit Notes with Mood Tracking
- Google Calendar Integration

## License

MIT
