'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { loadWordsFromCSV } from '@/lib/utils';
import styles from './dictionary.module.css';

export default function DictionaryPage() {
  const [words, setWords] = useState<any[]>([]);
  const [filteredWords, setFilteredWords] = useState<any[]>([]);
  const [selectedWord, setSelectedWord] = useState<any>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [categories, setCategories] = useState<string[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('전체');

  useEffect(() => {
    loadDictionary();
  }, []);

  const loadDictionary = async () => {
    const data = await loadWordsFromCSV();
    setWords(data);
    setFilteredWords(data);
    
    // 카테고리 추출
    const uniqueCategories = ['전체', ...new Set(data.map((w: any) => w.category).filter(Boolean))];
    setCategories(uniqueCategories);
  };

  const handleSearch = () => {
    let filtered = words;
    
    if (selectedCategory !== '전체') {
      filtered = filtered.filter(w => w.category === selectedCategory);
    }
    
    if (searchQuery) {
      filtered = filtered.filter(w => 
        w.word?.includes(searchQuery) || w.meaning?.includes(searchQuery)
      );
    }
    
    setFilteredWords(filtered);
  };

  const handleCategoryClick = (category: string) => {
    setSelectedCategory(category);
    let filtered = words;
    
    if (category !== '전체') {
      filtered = filtered.filter(w => w.category === category);
    }
    
    if (searchQuery) {
      filtered = filtered.filter(w => 
        w.word?.includes(searchQuery) || w.meaning?.includes(searchQuery)
      );
    }
    
    setFilteredWords(filtered);
  };

  return (
    <main className={styles.dictionaryContainer}>
      <div className={styles.searchSection}>
        <div className={styles.searchBox}>
          <input 
            type="text" 
            placeholder="단어나 의미를 검색하세요..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
          />
          <button onClick={handleSearch}>검색</button>
        </div>
      </div>

      <div className={styles.filterSection}>
        <div className={styles.filterButtons}>
          {categories.map((cat, idx) => (
            <button 
              key={idx}
              className={selectedCategory === cat ? styles.active : ''}
              onClick={() => handleCategoryClick(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className={styles.dictionaryContent}>
        <div className={styles.wordList}>
          <div className={styles.wordListHeader}>
            <h2>단어 목록 <span>총 {filteredWords.length}개</span></h2>
          </div>
          <ul>
            {filteredWords.map((word, idx) => (
              <li 
                key={idx}
                className={selectedWord === word ? styles.active : ''}
                onClick={() => setSelectedWord(word)}
              >
                {word.word || word.term}
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.wordDetail}>
          <h2>단어 상세 정보</h2>
          {selectedWord ? (
            <div className={styles.wordDetailContent}>
              <h3>{selectedWord.word || selectedWord.term}</h3>
              <p><strong>의미:</strong> {selectedWord.meaning}</p>
              <p><strong>장르:</strong> {selectedWord.category || '정보 없음'}</p>
              {selectedWord.example && <p><strong>예문:</strong> {selectedWord.example}</p>}
            </div>
          ) : (
            <div className={styles.emptyState}>
              <p>카테고리를 선택하고 단어를 검색해주세요.</p>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
