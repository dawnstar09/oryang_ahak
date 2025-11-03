'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';
import styles from '../auth.module.css';

export default function SignupPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const { signup } = useAuth();
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    try {
      await signup(email, password, name);
      router.push('/');
    } catch (error: any) {
      if (error.code === 'auth/email-already-in-use') {
        setError('이미 사용 중인 이메일입니다.');
      } else if (error.code === 'auth/weak-password') {
        setError('비밀번호는 최소 6자 이상이어야 합니다.');
      } else if (error.code === 'auth/invalid-email') {
        setError('이메일 형식이 올바르지 않습니다.');
      } else {
        setError('회원가입 중 오류가 발생했습니다.');
      }
    }
  };

  return (
    <div className={styles.authContainer}>
      <form className={styles.authBox} onSubmit={handleSubmit}>
        <div className={styles.authTitle}>회원가입</div>
        <input 
          type="text" 
          className={styles.authInput} 
          placeholder="이름" 
          value={name}
          onChange={(e) => setName(e.target.value)}
          required 
        />
        <input 
          type="email" 
          className={styles.authInput} 
          placeholder="이메일" 
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required 
        />
        <input 
          type="password" 
          className={styles.authInput} 
          placeholder="비밀번호 (6자 이상)" 
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required 
        />
        {error && <div className={styles.authError}>{error}</div>}
        <button type="submit" className={styles.authBtn}>회원가입</button>
        <a href="/auth/login" className={styles.authLink}>이미 회원이신가요?</a>
      </form>
    </div>
  );
}
