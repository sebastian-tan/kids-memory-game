import { View, Text, StyleSheet } from 'react-native';

export default function ScoreBar({ moves, time, pairsFound, totalPairs }) {
  const minutes = Math.floor(time / 60);
  const seconds = time % 60;

  return (
    <View style={styles.container}>
      <View style={styles.stat}>
        <Text style={styles.label}>Moves</Text>
        <Text style={styles.value}>{moves}</Text>
      </View>
      <View style={styles.stat}>
        <Text style={styles.label}>Pairs</Text>
        <Text style={styles.value}>{pairsFound} / {totalPairs}</Text>
      </View>
      <View style={styles.stat}>
        <Text style={styles.label}>Time</Text>
        <Text style={styles.value}>
          {minutes}:{seconds.toString().padStart(2, '0')}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: '#FFF',
    borderRadius: 12,
    padding: 12,
    marginBottom: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.15,
    shadowRadius: 3,
  },
  stat: {
    alignItems: 'center',
  },
  label: {
    fontSize: 13,
    color: '#888',
    marginBottom: 2,
  },
  value: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2C3E50',
  },
});
