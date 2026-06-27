import { StyleSheet, Text, View, TouchableOpacity, ScrollView } from 'react-native';
import { useState, useEffect } from 'react';
import { getScores } from '../utils/storage';

const TABS = ['easy', 'medium', 'hard'];

export default function HighScoresScreen({ navigation }) {
  const [scores, setScores] = useState({ easy: [], medium: [], hard: [] });
  const [activeTab, setActiveTab] = useState('easy');

  useEffect(() => {
    getScores().then(setScores);
  }, []);

  const list = scores[activeTab] || [];

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🏆 High Scores</Text>

      <View style={styles.tabs}>
        {TABS.map((tab) => (
          <TouchableOpacity
            key={tab}
            style={[styles.tab, activeTab === tab && styles.tabActive]}
            onPress={() => setActiveTab(tab)}
          >
            <Text style={[styles.tabText, activeTab === tab && styles.tabTextActive]}>
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <ScrollView style={styles.list}>
        {list.length === 0 ? (
          <Text style={styles.empty}>No scores yet — go play!</Text>
        ) : (
          list.map((score, index) => (
            <View key={index} style={styles.row}>
              <Text style={styles.rank}>#{index + 1}</Text>
              <View style={styles.details}>
                <Text style={styles.name}>{score.playerName}</Text>
                <Text style={styles.stat}>
                  {score.moves} moves · {Math.floor(score.time / 60)}:{(score.time % 60).toString().padStart(2, '0')}
                </Text>
              </View>
              <Text style={styles.date}>{score.date}</Text>
            </View>
          ))
        )}
      </ScrollView>

      <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
        <Text style={styles.backText}>← Back</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F0F4F8',
    paddingTop: 60,
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#2C3E50',
    textAlign: 'center',
    marginBottom: 20,
  },
  tabs: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 8,
    marginBottom: 20,
  },
  tab: {
    paddingVertical: 8,
    paddingHorizontal: 20,
    borderRadius: 20,
    backgroundColor: '#FFF',
    borderWidth: 2,
    borderColor: '#DDD',
  },
  tabActive: {
    borderColor: '#4A90D9',
    backgroundColor: '#E8F0FE',
  },
  tabText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#888',
  },
  tabTextActive: {
    color: '#4A90D9',
  },
  list: {
    flex: 1,
  },
  empty: {
    textAlign: 'center',
    fontSize: 16,
    color: '#999',
    marginTop: 40,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF',
    borderRadius: 12,
    padding: 14,
    marginBottom: 10,
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  rank: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#4A90D9',
    width: 40,
  },
  details: {
    flex: 1,
  },
  name: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2C3E50',
  },
  stat: {
    fontSize: 13,
    color: '#888',
    marginTop: 2,
  },
  date: {
    fontSize: 12,
    color: '#AAA',
  },
  backButton: {
    paddingVertical: 16,
    alignItems: 'center',
  },
  backText: {
    fontSize: 16,
    color: '#4A90D9',
    fontWeight: '600',
  },
});
