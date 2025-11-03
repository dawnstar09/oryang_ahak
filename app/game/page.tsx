'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';
import styles from './game.module.css';

export default function GamePage() {
  const { user } = useAuth();
  const router = useRouter();
  const [level, setLevel] = useState<'easy' | 'medium' | 'hard'>('easy');
  const [gameStarted, setGameStarted] = useState(false);
  const [timer, setTimer] = useState(0);
  const [board, setBoard] = useState<string[]>([]);
  const [selectedCells, setSelectedCells] = useState<number[]>([]);
  const [completedWords, setCompletedWords] = useState<Set<string>>(new Set());
  const [words, setWords] = useState<{ word: string; meaning: string }[]>([]);

  const config = {
    easy: { size: 5, words: 5 },
    medium: { size: 7, words: 7 },
    hard: { size: 9, words: 9 }
  };

  const wordList = [
    { word: '마라탕', meaning: '중국 쓰촨 러산 지역에서 유래한 매운맛의 탕 요리' },
    { word: '원근쌤', meaning: '대신고 1학년 10반의 담임쌤' },
    { word: '게장', meaning: '게를 간장이나 양념으로 숙성하여 만드는 전라도 요리' },
    { word: '나무', meaning: '줄기나 가지가 목질로 된 여러해살이 식물' },
    { word: '소외감', meaning: '남에게 따돌림을 당하여 멀어진 듯한 느낌' },
    { word: '고라니', meaning: '한국분포하는 사슴과 중 하나로, 소목 사슴과에 속한다' },
    { word: '감나무', meaning: '감이 열리는 나무' },
    { word: '플컴', meaning: '대신고 PT톤 운영 동아리' },
    { word: '선혜쌤', meaning: '6반 고양이 오너' },
    { word: '강원우', meaning: '10반 1번이자 불쌍한 기숙사생' }
  ];

  useEffect(() => {
    if (!user) {
      router.push('/auth/login');
    }
  }, [user, router]);

  const startGame = () => {
    setGameStarted(true);
    setTimer(0);
    generateBoard();
  };

  const generateBoard = () => {
    const currentConfig = config[level];
    const size = currentConfig.size;
    const selectedWords = wordList.slice(0, currentConfig.words);
    setWords(selectedWords);
    
    // 빙고판 생성 로직 (간단한 버전)
    const newBoard = Array(size * size).fill('');
    // 실제로는 단어 배치 로직 구현 필요
    setBoard(newBoard);
  };

  return (
    <main className={styles.gameContainer}>
      {!gameStarted ? (
        <div className={styles.levelSelect}>
          <h2>난이도 선택</h2>
          <div className={styles.levelButtons}>
            <button onClick={() => { setLevel('easy'); startGame(); }}>쉬움 (5x5)</button>
            <button onClick={() => { setLevel('medium'); startGame(); }}>보통 (7x7)</button>
            <button onClick={() => { setLevel('hard'); startGame(); }}>어려움 (9x9)</button>
          </div>
        </div>
      ) : (
        <div className={styles.gameContent}>
          <div className={styles.timer}>
            {Math.floor(timer / 60).toString().padStart(2, '0')}:
            {(timer % 60).toString().padStart(2, '0')}
          </div>
          <div className={`${styles.bingoBoard} ${styles[level]}`}>
            {/* 빙고 보드 렌더링 */}
          </div>
          <div className={styles.wordMeanings}>
            <h3>단어 목록</h3>
            <ul>
              {words.map((w, i) => (
                <li key={i}>{w.meaning}</li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </main>
  );
}
