# Session Log

A chronological record of decisions, actions, and lessons learned while building the Kids Memory Game.

---

## Session 1 — 2026-06-27

### Decisions Made

| Decision | Choice | Why |
|----------|--------|-----|
| Game type | Memory / Matching | Visual, fun to build progressively, good for 8-10 year old |
| Framework | React Native + Expo | JavaScript-based, easy local testing with Expo, cross-platform |
| Template | Expo blank template | Minimal starting point, learn by adding features |
| Testing method | Web browser (not Expo Go) | Expo Go on Play Store was incompatible with SDK 56 |
| Navigation | Custom state-based router | React Navigation's native-stack broke on web |
| Sound approach | Web Audio API (generated tones) | No sound files needed, avoids download/licensing issues |
| Publishing targets | Web (GitHub Pages) + Google Play Store | Web is free and instant; Play Store for learning |

### Phases Completed

| Phase | What was built | Key files created |
|-------|---------------|-------------------|
| 1 | Tappable card grid (4×4, emojis) | `App.js`, `components/Card.js` |
| 2 | Flip animation + match logic | `hooks/useGameLogic.js` |
| 3 | Score bar, timer, win modal, play again | `components/ScoreBar.js`, `components/WinModal.js` |
| 4 | Sound effects (flip, match, mismatch, win) | `utils/sounds.js` |
| 5 | Home screen, 4 themes, 3 difficulty levels | `screens/HomeScreen.js`, `screens/GameScreen.js`, `data/themes.js`, `navigation/AppNavigator.js` |
| 6 | Title screen, player name, persistent high scores | `screens/TitleScreen.js`, `screens/HighScoresScreen.js`, `utils/storage.js` |

### Issues Encountered & Resolved

| Issue | Cause | Fix |
|-------|-------|-----|
| Expo Go "incompatible version" error | SDK 56 too new for Play Store Expo Go | Switched to web browser (`npx expo start --web`) |
| Web dependencies install TLS error | Network certificate issue | Used `--use-system-ca` flag and `--legacy-peer-deps` |
| Phase 5 screen not loading | `react-native-screens` doesn't work on web | Replaced React Navigation with custom state-based navigator |
| `git remote origin already exists` | Remote was already configured | Used `git remote set-url origin` instead of `git remote add` |

### Documentation Created

| Document | Purpose |
|----------|---------|
| `README.md` | Project overview, setup, how to play |
| `docs/ARCHITECTURE.md` | Tech stack, component tree, design decisions |
| `docs/DATA-FLOW.md` | Navigation flow, state management, storage schema |
| `docs/GAME-DESIGN.md` | Game mechanics, themes, scoring rules |
| `docs/PUBLISHING.md` | Step-by-step guide: Git → GitHub Pages → Google Play |

### Publishing Progress

- [x] Git initialized and code pushed to GitHub
- [x] GitHub Actions workflow created (`.github/workflows/deploy.yml`)
- [x] Game deployed to GitHub Pages
- [ ] Google Play Developer account ($25)
- [ ] EAS Build setup
- [ ] Play Store listing and submission

---

## How to Use This Log

After each session, add a new section with:
1. **Date** of the session
2. **Decisions made** — what you chose and why
3. **What was built** — features or files added
4. **Issues & fixes** — problems encountered and how they were solved
5. **Next steps** — what to work on in the next session

This log helps you pick up where you left off, remember why decisions were made, and track your learning journey.
