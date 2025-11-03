'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';
import Image from 'next/image';

export default function Navigation() {
  const pathname = usePathname();
  const { user, logout } = useAuth();

  const handleLogout = async () => {
    await logout();
  };

  return (
    <nav className="banner figma-banner">
      <div className="logo figma-logo">
        <Image src="/daeshin-logo.png" alt="대전대신고등학교 마크" className="school-logo" width={38} height={38} />
        오량 어학사전
      </div>
      <div className="nav-buttons figma-nav">
        <Link href="/" className={`nav-btn ${pathname === '/' ? 'active' : ''}`}>
          홈
        </Link>
        <Link href="/game" className={`nav-btn ${pathname === '/game' ? 'active' : ''}`}>
          게임
        </Link>
        <Link href="/vocabulary-up" className={`nav-btn ${pathname === '/vocabulary-up' ? 'active' : ''}`}>
          어휘업
        </Link>
        <Link href="/dictionary" className={`nav-btn ${pathname === '/dictionary' ? 'active' : ''}`}>
          사전
        </Link>
        <Link href="/goods" className={`nav-btn ${pathname === '/goods' ? 'active' : ''}`}>
          굿즈
        </Link>
        <Link href="/column" className={`nav-btn ${pathname === '/column' ? 'active' : ''}`}>
          칼럼
        </Link>
      </div>
      {user && (
        <div className="welcome-message show">
          {user.name}님 환영합니다!
        </div>
      )}
      {user ? (
        <button className="login-btn figma-login" onClick={handleLogout}>
          로그아웃
        </button>
      ) : (
        <Link href="/auth/login" className="login-btn figma-login">
          로그인
        </Link>
      )}
    </nav>
  );
}
