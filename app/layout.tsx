import type { Metadata } from 'next';
import { AuthProvider } from '@/hooks/useAuth';
import Navigation from '@/components/Navigation';
import './globals.css';

export const metadata: Metadata = {
  title: '오량 어학사전',
  description: '대전대신고등학교 어휘 학습 플랫폼',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko">
      <body>
        <AuthProvider>
          <Navigation />
          {children}
        </AuthProvider>
      </body>
    </html>
  );
}
