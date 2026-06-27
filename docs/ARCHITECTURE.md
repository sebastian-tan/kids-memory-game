# Architecture

## Tech Stack

| Technology | Version | Role |
|-----------|---------|------|
| React Native | 0.85.3 | UI framework (cross-platform) |
| Expo SDK | 56 | Build toolchain, dev server, platform APIs |
| React | 19.2.3 | Component model and hooks |
| react-native-web | 0.21.2 | Translates React Native components to HTML/CSS |
| AsyncStorage | 3.1.1 | Local key-value persistence for high scores |
| Web Audio API | (built-in) | Synthesized sound effects (browser only) |

## Component Tree

```
App
 └── AppNavigator                    ← custom state-based router
      │
      ├── TitleScreen                ← name input, Start / High Scores buttons
      │
      ├── HomeScreen                 ← theme picker, difficulty picker, Play button
      │
      ├── GameScreen                 ← main game screen
      │    ├── ScoreBar              ← moves, pairs found, timer
      │    ├── FlatList of Card      ← the card grid (3 or 4 columns)
      │    └── WinModal              ← victory overlay with stats + Play Again
      │
      └── HighScoresScreen           ← tabbed leaderboard (easy/medium/hard)
```

## File Structure

```
kids-memory-game/
│
├── App.js                     Mounts AppNavigator
├── index.js                   Expo entry point
├── app.json                   Expo configuration
│
├── navigation/
│   └── AppNavigator.js        Screen switching via useState + history stack
│
├── screens/
│   ├── TitleScreen.js         Entry screen — player name, navigation
│   ├── HomeScreen.js          Configuration — theme & difficulty selection
│   ├── GameScreen.js          Game board — renders cards, tracks win, saves score
│   └── HighScoresScreen.js    Leaderboard — reads from AsyncStorage
│
├── components/
│   ├── Card.js                Single card — shows "?" or emoji based on isFlipped
│   ├── ScoreBar.js            Stats bar — moves, pairs, formatted time
│   └── WinModal.js            Modal overlay — celebration + stats + replay
│
├── hooks/
│   └── useGameLogic.js        Core game engine — card state, matching, timer
│
├── data/
│   └── themes.js              Theme arrays (4) and difficulty configs (3)
│
├── utils/
│   ├── sounds.js              Web Audio oscillator-based sound effects
│   └── storage.js             AsyncStorage wrapper — getScores, saveScore
│
└── assets/
    ├── icon.png               App icon
    ├── splash-icon.png        Splash screen icon
    └── favicon.png            Browser tab icon
```

## Design Decisions

### Custom Navigator Instead of React Navigation
The app uses a simple `useState`-based screen switcher in `AppNavigator.js` instead of React Navigation's stack navigator. React Navigation's `native-stack` depends on `react-native-screens`, which caused loading failures on web. The custom navigator is ~30 lines and supports forward navigation with params and back navigation with a history stack.

### Web Audio Instead of Sound Files
Sound effects are generated programmatically using the Web Audio API (oscillators + gain nodes) rather than loading `.mp3`/`.wav` files. This avoids file management, download issues, and licensing concerns. Each sound is a simple tone or sequence of tones. This only works on web — native platforms would need `expo-av`.

### No Global State Management
All game state lives in the `useGameLogic` hook, scoped to `GameScreen`. Screen-to-screen data (player name, theme, difficulty) passes through the navigator's `params` object. High scores persist via AsyncStorage. This keeps the app simple — no Redux, Context, or other state libraries needed.
