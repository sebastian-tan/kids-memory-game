import { useState } from 'react';
import TitleScreen from '../screens/TitleScreen';
import HomeScreen from '../screens/HomeScreen';
import GameScreen from '../screens/GameScreen';
import HighScoresScreen from '../screens/HighScoresScreen';

export default function AppNavigator() {
  const [screen, setScreen] = useState('Title');
  const [params, setParams] = useState({});
  const [history, setHistory] = useState([]);

  const navigate = (name, newParams) => {
    setHistory((prev) => [...prev, { screen, params }]);
    setParams(newParams || {});
    setScreen(name);
  };

  const goBack = () => {
    const prev = history[history.length - 1];
    if (prev) {
      setHistory((h) => h.slice(0, -1));
      setScreen(prev.screen);
      setParams(prev.params);
    } else {
      setScreen('Title');
      setParams({});
    }
  };

  const nav = { navigate, goBack };

  switch (screen) {
    case 'Title':
      return <TitleScreen navigation={nav} />;
    case 'Home':
      return <HomeScreen navigation={nav} playerName={params.playerName} />;
    case 'Game':
      return <GameScreen route={{ params }} navigation={nav} />;
    case 'HighScores':
      return <HighScoresScreen navigation={nav} />;
    default:
      return <TitleScreen navigation={nav} />;
  }
}
