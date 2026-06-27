# Kids Memory Game

A fun memory card matching game built with React Native and Expo. Built as a parent-child learning project to explore mobile app development.

## Features

- 4 emoji themes: Animals, Food, Space, Sports
- 3 difficulty levels: Easy (3 pairs), Medium (6 pairs), Hard (8 pairs)
- Move counter and timer
- Sound effects (flip, match, mismatch, win fanfare)
- Persistent high scores (top 5 per difficulty)
- Player name entry

## Prerequisites

- [Node.js](https://nodejs.org) v18 or later
- npm (comes with Node.js)

## Getting Started

```bash
# Install dependencies
cd kids-memory-game
npm install

# Start the app in web browser
npx expo start --web
```

The game will open in your default browser at `http://localhost:8081`.

## How to Play

1. Enter your name on the title screen
2. Pick an emoji theme and difficulty level
3. Tap cards to flip them — find all matching pairs!
4. Try to finish with the fewest moves and fastest time
5. Check the high scores to see your best runs

## Project Structure

```
kids-memory-game/
├── App.js                  # App entry point
├── navigation/
│   └── AppNavigator.js     # Screen routing
├── screens/
│   ├── TitleScreen.js      # Name entry + menu
│   ├── HomeScreen.js       # Theme & difficulty picker
│   ├── GameScreen.js       # Main game board
│   └── HighScoresScreen.js # Leaderboard
├── components/
│   ├── Card.js             # Individual card
│   ├── ScoreBar.js         # Moves / pairs / time display
│   └── WinModal.js         # Victory popup
├── hooks/
│   └── useGameLogic.js     # Game state & mechanics
├── data/
│   └── themes.js           # Theme & difficulty config
├── utils/
│   ├── sounds.js           # Web Audio sound effects
│   └── storage.js          # Score persistence
└── docs/                   # Project documentation
```

## Documentation

- [Architecture](docs/ARCHITECTURE.md) — tech stack, component tree, design decisions
- [Data Flow](docs/DATA-FLOW.md) — navigation, state management, storage
- [Game Design](docs/GAME-DESIGN.md) — mechanics, themes, scoring
- [Publishing](docs/PUBLISHING.md) — how to deploy to web and Google Play

## License

This project was built for learning purposes.
