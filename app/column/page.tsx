'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { useRouter } from 'next/navigation';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import styles from './column.module.css';

interface ColumnItem {
  id: string;
  title: string;
  content: string;
  author: string;
  createdAt: Date;
}

export default function ColumnPage() {
  const { user } = useAuth();
  const router = useRouter();
  const [columns, setColumns] = useState<ColumnItem[]>([]);
  const [selectedColumn, setSelectedColumn] = useState<ColumnItem | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadColumns();
  }, []);

  const loadColumns = async () => {
    try {
      const querySnapshot = await getDocs(collection(db, 'columns'));
      const columnsData = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
        createdAt: doc.data().createdAt?.toDate() || new Date()
      } as ColumnItem));
      setColumns(columnsData);
    } catch (error) {
      console.error('칼럼 로딩 오류:', error);
      // 테스트용 더미 데이터
      setColumns([
        {
          id: '1',
          title: '어휘력 향상의 중요성',
          content: '어휘력은 의사소통의 기본이며, 학습과 사고의 도구입니다...',
          author: '오량 편집부',
          createdAt: new Date()
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className={styles.loading}>로딩 중...</div>;
  }

  return (
    <main className={styles.columnContainer}>
      <h1>오량 칼럼</h1>
      <p className={styles.subtitle}>어휘 학습과 관련된 다양한 이야기를 만나보세요</p>
      
      {selectedColumn ? (
        <div className={styles.columnDetail}>
          <button onClick={() => setSelectedColumn(null)} className={styles.backBtn}>
            ← 목록으로
          </button>
          <article>
            <h2>{selectedColumn.title}</h2>
            <div className={styles.meta}>
              <span>{selectedColumn.author}</span>
              <span>{selectedColumn.createdAt.toLocaleDateString('ko-KR')}</span>
            </div>
            <div className={styles.content}>
              {selectedColumn.content}
            </div>
          </article>
        </div>
      ) : (
        <div className={styles.columnGrid}>
          {columns.length > 0 ? columns.map(column => (
            <div 
              key={column.id} 
              className={styles.columnCard}
              onClick={() => setSelectedColumn(column)}
            >
              <h3>{column.title}</h3>
              <p>{column.content.substring(0, 100)}...</p>
              <div className={styles.cardMeta}>
                <span>{column.author}</span>
                <span>{column.createdAt.toLocaleDateString('ko-KR')}</span>
              </div>
            </div>
          )) : (
            <div className={styles.emptyState}>
              <p>현재 등록된 칼럼이 없습니다.</p>
            </div>
          )}
        </div>
      )}
    </main>
  );
}
