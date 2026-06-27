import { TouchableOpacity, Text, StyleSheet } from 'react-native';

export default function Card({ emoji, isFlipped, onPress }) {
  return (
    <TouchableOpacity
      style={[styles.card, isFlipped && styles.cardFlipped]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <Text style={styles.cardText}>{isFlipped ? emoji : '?'}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    aspectRatio: 1,
    margin: 6,
    borderRadius: 12,
    backgroundColor: '#4A90D9',
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
  },
  cardFlipped: {
    backgroundColor: '#FFF',
    borderWidth: 2,
    borderColor: '#4A90D9',
  },
  cardText: {
    fontSize: 32,
  },
});
