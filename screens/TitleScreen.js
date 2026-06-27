import { StyleSheet, Text, View, TouchableOpacity, TextInput } from 'react-native';
import { useState } from 'react';

export default function TitleScreen({ navigation }) {
  const [playerName, setPlayerName] = useState('');

  const handlePlay = () => {
    navigation.navigate('Home', { playerName: playerName.trim() || 'Player' });
  };

  const handleScores = () => {
    navigation.navigate('HighScores');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.icon}>🃏</Text>
      <Text style={styles.title}>Memory Game</Text>
      <Text style={styles.subtitle}>Find the matching pairs!</Text>

      <TextInput
        style={styles.nameInput}
        placeholder="Enter your name..."
        placeholderTextColor="#999"
        value={playerName}
        onChangeText={setPlayerName}
        maxLength={15}
      />

      <TouchableOpacity style={styles.playButton} onPress={handlePlay}>
        <Text style={styles.playText}>Start Game</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.scoresButton} onPress={handleScores}>
        <Text style={styles.scoresText}>🏆 High Scores</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F0F4F8',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 30,
  },
  icon: {
    fontSize: 80,
    marginBottom: 10,
  },
  title: {
    fontSize: 42,
    fontWeight: 'bold',
    color: '#2C3E50',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 18,
    color: '#777',
    marginBottom: 30,
  },
  nameInput: {
    backgroundColor: '#FFF',
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#DDD',
    paddingVertical: 12,
    paddingHorizontal: 20,
    fontSize: 18,
    width: '100%',
    maxWidth: 300,
    textAlign: 'center',
    marginBottom: 24,
    color: '#2C3E50',
  },
  playButton: {
    backgroundColor: '#4A90D9',
    paddingVertical: 16,
    paddingHorizontal: 60,
    borderRadius: 16,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    marginBottom: 16,
  },
  playText: {
    color: '#FFF',
    fontSize: 24,
    fontWeight: 'bold',
  },
  scoresButton: {
    paddingVertical: 12,
    paddingHorizontal: 30,
  },
  scoresText: {
    fontSize: 18,
    color: '#4A90D9',
    fontWeight: '600',
  },
});
