# Game Design

## Overview

Memory Game is a classic card-matching game. Cards are laid face-down in a grid. The player flips two cards per turn — if they match, they stay face-up. If not, they flip back. The goal is to find all pairs.

## Game Mechanics

### Turn Sequence

```
1. Player taps a face-down card       → card flips up, flip sound plays
2. Player taps a second face-down card → card flips up, flip sound plays
3a. If emojis match:
      → both cards stay face-up
      → match sound plays (rising 3-note melody)
      → pairs counter increments
      → player can immediately tap next card

3b. If emojis don't match:
      → 0.4s pause, then mismatch sound plays (low buzz)
      → 1.0s pause, then both cards flip back
      → input is locked during this delay (lockRef)

4. When all pairs found:
      → timer stops
      → win sound plays (8-note ascending scale)
      → WinModal appears with stats
      → score is saved to AsyncStorage
```

### Input Locking
A `useRef` (lockRef) prevents the player from tapping additional cards while a mismatched pair is showing. This ensures the game state stays consistent — without it, rapid tapping could flip 3+ cards simultaneously.

### Timer
- Starts on the first card tap (not when the screen loads)
- Counts up in seconds using `setInterval`
- Stops when `gameWon` becomes true
- Displayed as `M:SS` format

## Themes

Each theme provides 10 emojis. The game selects the first N based on difficulty.

| Theme | Emojis |
|-------|--------|
| Animals | 🐶 🐱 🐸 🦊 🐼 🐨 🦁 🐮 🐷 🐵 |
| Food | 🍕 🍔 🍩 🍉 🍓 🌮 🍦 🧁 🍪 🍫 |
| Space | 🚀 🌍 🌙 ⭐ 🛸 ☄️ 🪐 👽 🌞 🔭 |
| Sports | ⚽ 🏀 🏈 ⚾ 🎾 🏐 🏓 🥊 🎯 🏆 |

Adding a new theme: add an object to the `THEMES` array in `data/themes.js` with `id`, `name`, and `emojis` (10 items).

## Difficulty Levels

| Level | Pairs | Cards | Grid | Emojis Used |
|-------|-------|-------|------|-------------|
| Easy | 3 | 6 | 3 columns | first 3 from theme |
| Medium | 6 | 12 | 4 columns | first 6 from theme |
| Hard | 8 | 16 | 4 columns | first 8 from theme |

### Card Shuffling
Cards are duplicated (to create pairs) then shuffled using `Array.sort(() => Math.random() - 0.5)`. Each card gets a unique `id` (its array index) so React can track them.

## Scoring

### What Gets Recorded
- **Moves**: number of 2-card attempts (not individual taps)
- **Time**: seconds from first tap to final match
- **Player name**: entered on the title screen (defaults to "Player")
- **Date**: the date the game was completed

### Ranking
Scores are ranked by:
1. Fewest moves (primary)
2. Fastest time (tiebreaker)

Top 5 scores are kept per difficulty level. Scores persist between sessions via AsyncStorage.

## Visual Design

### Card States
- **Face-down**: Blue square (#4A90D9) with "?" text
- **Face-up**: White square with blue border, showing the emoji
- **Matched**: Same as face-up (stays revealed permanently)

### Color Palette
- Background: #F0F4F8 (light gray-blue)
- Cards: #4A90D9 (blue) / #FFF (white when flipped)
- Accent: #4A90D9 (buttons, selected options)
- Text: #2C3E50 (dark blue-gray)
