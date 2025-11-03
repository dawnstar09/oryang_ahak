'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { useRouter } from 'next/navigation';

export default function VocabularyUpPage() {
  const { user } = useAuth();
  const router = useRouter();
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    if (!user) {
      router.push('/auth/login');
    }
  }, [user, router]);

  return (
    <div style={{display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: 'calc(100vh - 70px)', padding: '2rem'}}>
      <div style={{textAlign: 'center'}}>
        <h2 style={{color: '#2E7D66', fontSize: '2rem', marginBottom: '1rem'}}>아직 준비 중입니다.</h2>
        <p style={{color: '#666', fontSize: '1.1rem', lineHeight: '1.6'}}>
          어휘업 (골든벨) 기능은 추후 오픈 예정입니다.<br />
          오량어학데이 당일에 각 반에서 경쟁전이 진행됩니다.
        </p>
      </div>
    </div>
  );
}
