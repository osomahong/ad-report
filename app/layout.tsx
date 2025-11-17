import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { AppSessionProvider } from '@/components/providers/session-provider';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Meta Ads 실시간 리포트',
  description: 'Meta Marketing API를 활용한 실시간 광고 리포트 SaaS',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body className={`${inter.className} min-h-screen bg-background text-foreground`}>
        <AppSessionProvider>{children}</AppSessionProvider>
      </body>
    </html>
  );
}
