import { StyleSheet, Text, View, TouchableOpacity, ScrollView } from 'react-native';
import { useState } from 'react';
import { THEMES, DIFFICULTIES } from '../data/themes';

export default function HomeScreen({ navigation, playerName = 'Player' }) {
  const [selectedTheme, setSelectedTheme] = useState(THEMES[0]);
  const [selectedDifficulty, setSelectedDifficulty] = useState(DIFFICULTIES[0]);

  const startGame = () => {
    navigation.navigate('Game', {
      themeId: selectedTheme.id,
      difficultyId: selectedDifficulty.id,
      playerName,
    });
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>🧠 Memory Game</Text>

      <Text style={styles.sectionTitle}>Pick a Theme</Text>
      <View style={styles.optionsRow}>
        {THEMES.map((theme) => (
          <TouchableOpacity
            key={theme.id}
            style={[styles.option, selectedTheme.id === theme.id && styles.optionSelected]}
            onPress={() => setSelectedTheme(theme)}
          >
            <Text style={styles.optionText}>{theme.name}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={styles.preview}>
        {selectedTheme.emojis.slice(0, 5).join(' ')}
      </Text>

      <Text style={styles.sectionTitle}>Pick Difficulty</Text>
      <View style={styles.optionsRow}>
        {DIFFICULTIES.map((diff) => (
          <TouchableOpacity
            key={diff.id}
            style={[styles.option, selectedDifficulty.id === diff.id && styles.optionSelected]}
            onPress={() => setSelectedDifficulty(diff)}
          >
            <Text style={styles.optionText}>{diff.name}</Text>
            <Text style={styles.optionSub}>{diff.pairs} pairs</Text>
          </TouchableOpacity>
        ))}
      </View>

      <TouchableOpacity style={styles.playButton} onPress={startGame}>
        <Text style={styles.playButtonText}>Play!</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#F0F4F8',
    alignItems: 'center',
    paddingTop: 80,
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  title: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#2C3E50',
    marginBottom: 30,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#555',
    marginBottom: 12,
    marginTop: 10,
  },
  optionsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 10,
    marginBottom: 8,
  },
  option: {
    backgroundColor: '#FFF',
    paddingVertical: 12,
    paddingHorizontal: 18,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#DDD',
    alignItems: 'center',
    minWidth: 100,
  },
  optionSelected: {
    borderColor: '#4A90D9',
    backgroundColor: '#E8F0FE',
  },
  optionText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2C3E50',
  },
  optionSub: {
    fontSize: 12,
    color: '#888',
    marginTop: 2,
  },
  preview: {
    fontSize: 28,
    marginVertical: 10,
  },
  playButton: {
    marginTop: 30,
    backgroundColor: '#4A90D9',
    paddingVertical: 16,
    paddingHorizontal: 60,
    borderRadius: 16,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
  },
  playButtonText: {
    color: '#FFF',
    fontSize: 24,
    fontWeight: 'bold',
  },
});
