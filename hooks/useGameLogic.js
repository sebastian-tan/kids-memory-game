import { useState, useCallback, useRef, useEffect } from 'react';
import { playFlipSound, playMatchSound, playMismatchSound, playWinSound } from '../utils/sounds';

const DEFAULT_EMOJIS = ['🐶', '🐱', '🐸', '🦊', '🐼', '🐨', '🦁', '🐮'];

function createCards(emojis, pairCount) {
  const selected = emojis.slice(0, pairCount);
  const pairs = [...selected, ...selected];
  return pairs
    .sort(() => Math.random() - 0.5)
    .map((emoji, index) => ({ id: index, emoji }));
}

export default function useGameLogic(emojis = DEFAULT_EMOJIS, pairCount = 8) {
  const [cards, setCards] = useState(() => createCards(emojis, pairCount));
  const [flippedIds, setFlippedIds] = useState([]);
  const [matchedIds, setMatchedIds] = useState([]);
  const [pairsFound, setPairsFound] = useState(0);
  const [moves, setMoves] = useState(0);
  const [time, setTime] = useState(0);
  const [gameStarted, setGameStarted] = useState(false);
  const [gameWon, setGameWon] = useState(false);
  const lockRef = useRef(false);

  useEffect(() => {
    if (!gameStarted || gameWon) return;
    const interval = setInterval(() => setTime((t) => t + 1), 1000);
    return () => clearInterval(interval);
  }, [gameStarted, gameWon]);

  useEffect(() => {
    if (pairsFound === pairCount) {
      setGameWon(true);
      playWinSound();
    }
  }, [pairsFound, pairCount]);

  const handlePress = useCallback((id) => {
    if (lockRef.current || gameWon) return;
    if (flippedIds.includes(id) || matchedIds.includes(id)) return;

    if (!gameStarted) setGameStarted(true);

    playFlipSound();
    const newFlipped = [...flippedIds, id];
    setFlippedIds(newFlipped);

    if (newFlipped.length === 2) {
      lockRef.current = true;
      setMoves((m) => m + 1);
      const [firstId, secondId] = newFlipped;
      const firstCard = cards.find((c) => c.id === firstId);
      const secondCard = cards.find((c) => c.id === secondId);

      if (firstCard.emoji === secondCard.emoji) {
        playMatchSound();
        setMatchedIds((prev) => [...prev, firstId, secondId]);
        setPairsFound((prev) => prev + 1);
        setFlippedIds([]);
        lockRef.current = false;
      } else {
        setTimeout(() => playMismatchSound(), 400);
        setTimeout(() => {
          setFlippedIds([]);
          lockRef.current = false;
        }, 1000);
      }
    }
  }, [flippedIds, matchedIds, cards, gameStarted, gameWon]);

  const isCardVisible = (id) => flippedIds.includes(id) || matchedIds.includes(id);

  const resetGame = useCallback(() => {
    setCards(createCards(emojis, pairCount));
    setFlippedIds([]);
    setMatchedIds([]);
    setPairsFound(0);
    setMoves(0);
    setTime(0);
    setGameStarted(false);
    setGameWon(false);
    lockRef.current = false;
  }, [emojis, pairCount]);

  return { cards, pairsFound, totalPairs: pairCount, moves, time, gameWon, handlePress, isCardVisible, resetGame };
}
