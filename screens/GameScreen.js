import { useEffect, useRef } from 'react';
import { StyleSheet, Text, View, FlatList, TouchableOpacity } from 'react-native';
import Card from '../components/Card';
import ScoreBar from '../components/ScoreBar';
import WinModal from '../components/WinModal';
import useGameLogic from '../hooks/useGameLogic';
import { THEMES, DIFFICULTIES } from '../data/themes';
import { saveScore } from '../utils/storage';

export default function GameScreen({ route, navigation }) {
  const { themeId, difficultyId, playerName = 'Player' } = route.params;
  const theme = THEMES.find((t) => t.id === themeId);
  const difficulty = DIFFICULTIES.find((d) => d.id === difficultyId);
  const scoreSaved = useRef(false);

  const { cards, pairsFound, totalPairs, moves, time, gameWon, handlePress, isCardVisible, resetGame } =
    useGameLogic(theme.emojis, difficulty.pairs);

  useEffect(() => {
    if (gameWon && !scoreSaved.current) {
      scoreSaved.current = true;
      saveScore(difficultyId, moves, time, playerName);
    }
  }, [gameWon]);

  const handlePlayAgain = () => {
    scoreSaved.current = false;
    resetGame();
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Text style={styles.backText}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.title}>{theme.name}</Text>
      </View>
      <ScoreBar moves={moves} time={time} pairsFound={pairsFound} totalPairs={totalPairs} />
      <FlatList
        data={cards}
        numColumns={difficulty.columns}
        key={difficulty.columns}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.grid}
        renderItem={({ item }) => (
          <Card
            emoji={item.emoji}
            isFlipped={isCardVisible(item.id)}
            onPress={() => handlePress(item.id)}
          />
        )}
      />
      <WinModal
        visible={gameWon}
        moves={moves}
        time={time}
        onPlayAgain={handlePlayAgain}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F0F4F8',
    paddingTop: 50,
    paddingHorizontal: 10,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    paddingHorizontal: 4,
  },
  backButton: {
    paddingVertical: 6,
    paddingRight: 12,
  },
  backText: {
    fontSize: 16,
    color: '#4A90D9',
    fontWeight: '600',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2C3E50',
    flex: 1,
    textAlign: 'center',
    marginRight: 40,
  },
  grid: {
    paddingBottom: 20,
  },
});
