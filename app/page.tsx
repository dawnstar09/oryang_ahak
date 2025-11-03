'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/hooks/useAuth';

export default function HomePage() {
  const { user } = useAuth();
  const [flippedCards, setFlippedCards] = useState<number[]>([]);

  const todayWords = [
    { word: '청유하다', meaning: '남에게 같이 하자고 권유하다' },
    { word: '고전하다', meaning: '어떤 일을 하는 데 어려움을 겪으며 애쓰다' },
    { word: '고수하다', meaning: '차지한 물건이나 형세 따위를 굳게 지키다' },
    { word: '별첨하다', meaning: '따로 덧붙여 첨부하다' },
  ];

  const toggleCard = (index: number) => {
    setFlippedCards(prev => 
      prev.includes(index) 
        ? prev.filter(i => i !== index)
        : [...prev, index]
    );
  };

  return (
    <main className="figma-main-bg">
      <div className="figma-title-area">
        <div className="figma-live-box">
          <span className="figma-live-btn active">실시간 랭킹</span>
          <span className="figma-live-btn">강원우</span>
          <span className="figma-live-btn">고진용</span>
          <span className="figma-live-btn">정재욱</span>
        </div>
        <h2 className="figma-main-title">
          <div className="title-line">
            어렵기만한 어휘
            <img src="/daeshin-logo.png" alt="대전대신고등학교 마크" className="school-logo" style={{height: '1.2em', verticalAlign: 'middle', marginLeft: '0.3em'}} />
          </div>
          <div className="subtitle-line">오량어학사전에서</div>
        </h2>
        <div className="figma-today-title">오늘의 단어</div>
        <div className="figma-hint">*카드를 클릭해서 뒤집어보세요!</div>
      </div>
      <div className="figma-cards-container">
        {todayWords.map((item, index) => (
          <div 
            key={index} 
            className={`figma-card ${flippedCards.includes(index) ? 'flipped' : ''}`}
            onClick={() => toggleCard(index)}
          >
            <div className="figma-card-inner">
              <div className="figma-card-front">{item.word}</div>
              <div className="figma-card-back">
                <div className="figma-card-meaning">{item.meaning}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
