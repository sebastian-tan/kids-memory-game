import AsyncStorage from '@react-native-async-storage/async-storage';

const SCORES_KEY = 'memory_game_scores';

export async function getScores() {
  try {
    const data = await AsyncStorage.getItem(SCORES_KEY);
    return data ? JSON.parse(data) : { easy: [], medium: [], hard: [] };
  } catch {
    return { easy: [], medium: [], hard: [] };
  }
}

export async function saveScore(difficulty, moves, time, playerName = 'Player') {
  const scores = await getScores();
  const list = scores[difficulty] || [];
  list.push({ moves, time, playerName, date: new Date().toLocaleDateString() });
  list.sort((a, b) => a.moves - b.moves || a.time - b.time);
  scores[difficulty] = list.slice(0, 5);
  await AsyncStorage.setItem(SCORES_KEY, JSON.stringify(scores));
  return scores;
}
