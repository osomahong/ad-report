import type { Metadata } from 'next';
import Link from 'next/link';
import { SignInPanel } from '@/components/auth/signin-panel';

export const metadata: Metadata = {
  title: '로그인 | Meta Ads 실시간 리포트',
  description: 'Google로 인증 후 Meta Ads 실시간 리포트에 즉시 접근하세요.',
};

type SignInPageProps = {
  searchParams?: Record<string, string | string[] | undefined>;
};

const getParamValue = (value?: string | string[]) => {
  if (!value) return undefined;
  return Array.isArray(value) ? value[0] : value;
};

export default function SignInPage({ searchParams }: SignInPageProps) {
  const callbackUrl = getParamValue(searchParams?.callbackUrl) ?? '/reports';
  const errorCode = getParamValue(searchParams?.error);

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden px-6">
      {/* 배경 그라디언트 */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-1/2 h-[40rem] w-[40rem] -translate-x-1/2 -translate-y-1/2 bg-primary/20 blur-[150px]" />
        <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-accent/20 blur-[140px]" />
      </div>

      <div className="relative w-full max-w-md space-y-8">
        {/* 헤더 */}
        <div className="text-center">
          <div className="mb-6 inline-flex items-center gap-3 rounded-full border border-primary/30 bg-primary/10 px-5 py-2 backdrop-blur-xl">
            <div className="h-2 w-2 animate-pulse rounded-full bg-primary shadow-lg shadow-primary/50" />
            <span className="font-display text-xs font-bold uppercase tracking-[0.3em] text-foreground">
              Secure Login
            </span>
          </div>
          <h1 className="mb-3 bg-gradient-to-br from-foreground via-foreground/95 to-foreground/80 bg-clip-text font-display text-5xl font-black tracking-tighter text-transparent">
            로그인
          </h1>
          <p className="text-muted-foreground">
            Google 계정으로 안전하게 인증하세요
          </p>
        </div>

        {/* 로그인 패널 */}
        <div className="relative overflow-hidden rounded-3xl border border-border/30 bg-gradient-to-br from-card via-card to-card/50 p-8 shadow-2xl shadow-black/20 backdrop-blur-xl">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5" />
          <div className="absolute -inset-px rounded-3xl bg-gradient-to-br from-primary/10 to-transparent opacity-50 blur-xl" />
          
          <div className="relative">
            <SignInPanel callbackUrl={callbackUrl} errorCode={errorCode} />
          </div>
        </div>

        {/* 뒤로가기 */}
        <Link
          href="/"
          className="group flex items-center justify-center gap-3 rounded-full border border-border/50 bg-card/50 px-6 py-3 backdrop-blur-xl transition-all duration-300 hover:border-primary/50 hover:bg-card/80"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full border border-border/50 bg-secondary text-lg transition-all duration-300 group-hover:border-primary/50 group-hover:bg-primary/10">
            ←
          </span>
          <span className="font-display text-sm font-bold uppercase tracking-wider text-foreground">
            메인으로
          </span>
        </Link>
      </div>
    </main>
  );
}
