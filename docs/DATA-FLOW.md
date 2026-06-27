# Data Flow

## Screen Navigation Flow

```
┌──────────────┐    playerName     ┌──────────────┐   themeId, difficultyId   ┌──────────────┐
│              │ ───────────────→  │              │  ────────────────────────→ │              │
│  TitleScreen │                   │  HomeScreen  │        playerName          │  GameScreen  │
│              │                   │              │ ←──── "← Back" ──────────  │              │
└──────┬───────┘                   └──────────────┘                           └──────┬───────┘
       │                                                                             │
       │  "High Scores"                                                    game won  │
       │                                                                             ▼
       │                                                                     ┌──────────────┐
       │                                                                     │   WinModal   │
       │                                                                     │  Play Again  │
       │                                                                     └──────┬───────┘
       ▼                                                                            │
┌──────────────────┐                                                    saveScore() │
│                  │                                                                ▼
│ HighScoresScreen │ ◄──── reads ──── AsyncStorage ◄──── writes ──────────── storage.js
│                  │
└──────────────────┘
```

## AppNavigator State

The navigator manages all routing with three state variables:

```
screen:   "Title" | "Home" | "Game" | "HighScores"
params:   { playerName?, themeId?, difficultyId? }
history:  [ { screen, params }, ... ]     ← stack for back navigation
```

- `navigate(name, params)` — pushes current state to history, switches screen
- `goBack()` — pops last entry from history, restores that screen

## Props Flow Between Components

```
AppNavigator
  │
  ├─→ TitleScreen
  │     props: navigation { navigate, goBack }
  │     local state: playerName (TextInput)
  │     calls: navigate("Home", { playerName })
  │            navigate("HighScores")
  │
  ├─→ HomeScreen
  │     props: navigation, playerName
  │     local state: selectedTheme, selectedDifficulty
  │     calls: navigate("Game", { themeId, difficultyId, playerName })
  │
  ├─→ GameScreen
  │     props: route.params { themeId, difficultyId, playerName }, navigation
  │     uses: useGameLogic(theme.emojis, difficulty.pairs)
  │     calls: saveScore(difficultyId, moves, time, playerName) on win
  │     renders:
  │       ├─→ ScoreBar        props: moves, time, pairsFound, totalPairs
  │       ├─→ Card (×N)       props: emoji, isFlipped, onPress
  │       └─→ WinModal        props: visible, moves, time, onPlayAgain
  │
  └─→ HighScoresScreen
        props: navigation
        loads: getScores() from AsyncStorage on mount
        local state: activeTab ("easy" | "medium" | "hard"), scores
```

## useGameLogic Hook — Internal State

```
┌─────────────────────────────────────────────────────┐
│  useGameLogic(emojis, pairCount)                    │
│                                                     │
│  State:                                             │
│    cards       → [ { id, emoji }, ... ]  (shuffled) │
│    flippedIds  → [ id, id? ]  (max 2 at a time)     │
│    matchedIds  → [ id, id, ... ]  (matched pairs)   │
│    pairsFound  → number                             │
│    moves       → number  (increments per 2-card try)│
│    time        → seconds (starts on first tap)      │
│    gameStarted → boolean                            │
│    gameWon     → boolean                            │
│                                                     │
│  Ref:                                               │
│    lockRef     → prevents taps during mismatch delay│
│                                                     │
│  Returns:                                           │
│    cards, pairsFound, totalPairs, moves, time,      │
│    gameWon, handlePress, isCardVisible, resetGame   │
└─────────────────────────────────────────────────────┘
```

## Storage Schema

AsyncStorage key: `memory_game_scores`

```json
{
  "easy": [
    { "moves": 5, "time": 23, "playerName": "Alice", "date": "6/27/2026" },
    { "moves": 7, "time": 30, "playerName": "Bob",   "date": "6/27/2026" }
  ],
  "medium": [],
  "hard": []
}
```

- Max 5 entries per difficulty
- Sorted by fewest moves, then fastest time
- `date` is formatted via `new Date().toLocaleDateString()`

## Sound System

```
sounds.js
  │
  ├── getContext()         → creates/reuses Web AudioContext (web only)
  ├── playFlipSound()      → 600Hz sine, 0.1s
  ├── playMatchSound()     → 3-note rising: C5→E5→G5
  ├── playMismatchSound()  → 200Hz square, 0.3s
  └── playWinSound()       → 8-note ascending scale C5→C6
```

Called from `useGameLogic`: flip on every card tap, match/mismatch after pair comparison, win when all pairs found. Returns silently (no-op) on non-web platforms.
