'use client';

import { useEffect } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { useRouter } from 'next/navigation';
import styles from './mypage.module.css';

export default function MyPage() {
  const { user } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!user) {
      router.push('/auth/login');
    }
  }, [user, router]);

  if (!user) return null;

  return (
    <main className={styles.mypageContainer}>
      <h1>마이페이지</h1>
      
      <div className={styles.profileSection}>
        <div className={styles.profileCard}>
          <h2>내 정보</h2>
          <div className={styles.infoRow}>
            <span className={styles.label}>이름:</span>
            <span className={styles.value}>{user.name}</span>
          </div>
          <div className={styles.infoRow}>
            <span className={styles.label}>이메일:</span>
            <span className={styles.value}>{user.email}</span>
          </div>
          <div className={styles.infoRow}>
            <span className={styles.label}>보유 포인트:</span>
            <span className={`${styles.value} ${styles.points}`}>{user.points} P</span>
          </div>
        </div>
      </div>

      <div className={styles.purchaseSection}>
        <h2>구매한 굿즈</h2>
        <div className={styles.purchaseList}>
          {user.purchasedGoods && user.purchasedGoods.length > 0 ? (
            user.purchasedGoods.map((goodsId, index) => (
              <div key={index} className={styles.purchaseItem}>
                <span>굿즈 ID: {goodsId}</span>
              </div>
            ))
          ) : (
            <div className={styles.emptyState}>
              <p>아직 구매한 굿즈가 없습니다.</p>
            </div>
          )}
        </div>
      </div>

      <div className={styles.attendanceSection}>
        <h2>출석 현황</h2>
        <div className={styles.attendanceGrid}>
          {user.attendance && user.attendance.length > 0 ? (
            user.attendance.map((date, index) => (
              <div key={index} className={styles.attendanceDay}>
                {new Date(date).toLocaleDateString('ko-KR', { month: 'short', day: 'numeric' })}
              </div>
            ))
          ) : (
            <div className={styles.emptyState}>
              <p>출석 기록이 없습니다.</p>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
