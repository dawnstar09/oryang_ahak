'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { useRouter } from 'next/navigation';
import { collection, getDocs, doc, updateDoc, increment } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import styles from './goods.module.css';

interface GoodsItem {
  id: string;
  name: string;
  price: number;
  stock: number;
  imageUrl: string;
  description: string;
}

export default function GoodsPage() {
  const { user } = useAuth();
  const router = useRouter();
  const [goods, setGoods] = useState<GoodsItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      router.push('/auth/login');
    } else {
      loadGoods();
    }
  }, [user, router]);

  const loadGoods = async () => {
    try {
      const querySnapshot = await getDocs(collection(db, 'goods'));
      const goodsData = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      } as GoodsItem));
      setGoods(goodsData);
    } catch (error) {
      console.error('굿즈 로딩 오류:', error);
    } finally {
      setLoading(false);
    }
  };

  const handlePurchase = async (item: GoodsItem) => {
    if (!user) return;
    
    if (user.points < item.price) {
      alert('포인트가 부족합니다!');
      return;
    }
    
    if (item.stock <= 0) {
      alert('재고가 없습니다!');
      return;
    }
    
    if (confirm(`${item.name}을(를) ${item.price} 포인트로 구매하시겠습니까?`)) {
      try {
        // 사용자 포인트 차감 및 구매 기록
        const userRef = doc(db, 'users', user.uid);
        await updateDoc(userRef, {
          points: increment(-item.price),
          purchasedGoods: [...user.purchasedGoods, item.id]
        });
        
        // 재고 감소
        const goodsRef = doc(db, 'goods', item.id);
        await updateDoc(goodsRef, {
          stock: increment(-1)
        });
        
        alert('구매가 완료되었습니다!');
        loadGoods();
      } catch (error) {
        console.error('구매 오류:', error);
        alert('구매 중 오류가 발생했습니다.');
      }
    }
  };

  if (loading) {
    return <div className={styles.loading}>로딩 중...</div>;
  }

  return (
    <main className={styles.goodsContainer}>
      <h1>오량 굿즈 스토어</h1>
      <div className={styles.userPoints}>
        내 포인트: <span>{user?.points || 0}</span>P
      </div>
      
      <div className={styles.goodsGrid}>
        {goods.length > 0 ? goods.map(item => (
          <div key={item.id} className={styles.goodsCard}>
            <div className={styles.goodsImage}>
              {item.imageUrl ? (
                <img src={item.imageUrl} alt={item.name} />
              ) : (
                <div className={styles.noImage}>이미지 없음</div>
              )}
            </div>
            <div className={styles.goodsInfo}>
              <h3>{item.name}</h3>
              <p className={styles.description}>{item.description}</p>
              <div className={styles.priceStock}>
                <span className={styles.price}>{item.price}P</span>
                <span className={styles.stock}>재고: {item.stock}개</span>
              </div>
              <button 
                onClick={() => handlePurchase(item)}
                disabled={item.stock === 0}
                className={item.stock === 0 ? styles.soldOut : ''}
              >
                {item.stock === 0 ? '품절' : '구매하기'}
              </button>
            </div>
          </div>
        )) : (
          <div className={styles.emptyState}>
            <p>현재 판매 중인 굿즈가 없습니다.</p>
          </div>
        )}
      </div>
    </main>
  );
}
