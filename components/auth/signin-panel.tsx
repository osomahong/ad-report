'use client';

import { useState } from 'react';
import { signIn } from 'next-auth/react';
import { Button } from '@/components/ui/button';

interface SignInPanelProps {
  callbackUrl: string;
  errorCode?: string;
}

const errorMessages: Record<string, string> = {
  OAuthSignin: 'Google OAuth 연결에 실패했습니다. 잠시 후 다시 시도해주세요.',
  OAuthCallback: 'Google에서 응답을 받지 못했습니다. 새 창에서 다시 진행해주세요.',
  OAuthAccountNotLinked: '허용되지 않은 계정입니다. 담당자에게 접근 권한을 요청해주세요.',
  Callback: '리다이렉션 주소가 잘못되었습니다. 다시 로그인해주세요.',
};

const reassuranceTiles = [
  {
    title: '데이터 보호',
    body: '세션은 JWT로 암호화되고 Edge Proxy를 통해 `/reports` 접근을 통제합니다.',
  },
  {
    title: '1초 온보딩',
    body: 'Google Workspace 인증 후 즉시 Demo 광고 계정에 연결됩니다.',
  },
];

export const SignInPanel = ({ callbackUrl, errorCode }: SignInPanelProps) => {
  const [isLoading, setIsLoading] = useState(false);
  const message = errorCode ? errorMessages[errorCode] ?? '로그인 중 문제가 발생했습니다. 다시 시도해주세요.' : null;

  const handleSignIn = () => {
    setIsLoading(true);
    signIn('google', { callbackUrl }).catch(() => setIsLoading(false));
  };

  return (
    <div className="relative overflow-hidden rounded-3xl border border-black/10 bg-white/90 p-8 shadow-2xl backdrop-blur">
      <div className="absolute inset-x-10 top-0 h-24 rounded-b-[50%] bg-gradient-to-b from-slate-100/80 to-transparent" aria-hidden />
      <div className="relative space-y-6">
        <header className="space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gray-500">Secure Access</p>
          <h2 className="text-3xl font-bold text-gray-900">Googler계정으로 인증하세요.</h2>
          <p className="text-sm text-gray-500">허용된 Workspace 이메일만 승인됩니다. 로그인하면 요청하신 Meta 리포트 탭으로 이동합니다.</p>
        </header>

        {message && (
          <div className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {message}
          </div>
        )}

        <Button
          onClick={handleSignIn}
          disabled={isLoading}
          className="h-12 w-full gap-3 text-base font-semibold"
        >
          <GoogleGlyph />
          Google 계정으로 계속하기
        </Button>

        <p className="text-xs text-gray-500">계정 연결 시 Meta Ads 데이터를 열람하는 것에 동의하게 되며, 모든 액세스 로그는 90일간 보관됩니다.</p>

        <div className="grid gap-4 sm:grid-cols-2">
          {reassuranceTiles.map((tile) => (
            <div key={tile.title} className="rounded-2xl border border-dashed border-black/10 p-4">
              <p className="text-sm font-semibold text-gray-900">{tile.title}</p>
              <p className="mt-1 text-xs text-gray-500">{tile.body}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const GoogleGlyph = () => (
  <svg aria-hidden className="h-5 w-5" viewBox="0 0 24 24" role="img">
    <path fill="#EA4335" d="M12 10.2v3.9h5.4c-.2 1.2-.9 2.3-1.9 3L18.8 20c1.8-1.7 2.9-4.1 2.9-7 0-.7-.1-1.4-.2-2H12z" />
    <path fill="#34A853" d="M6.6 14.3l-.9.7L4 17.8C5.6 20.7 8.6 22.5 12 22.5c2.4 0 4.5-.8 6-2.2l-3.3-2.6c-.9.6-2.1 1-3.5 1-2.7 0-4.9-1.8-5.7-4.4z" />
    <path fill="#4A90E2" d="M4 6.2C3.2 7.6 2.7 9.2 2.7 10.9c0 1.7.5 3.3 1.3 4.7l2.6-2.1c-.2-.6-.4-1.2-.4-1.9s.1-1.3.4-1.9z" />
    <path fill="#FBBC05" d="M12 4.6c1.3 0 2.4.5 3.3 1.4l2.4-2.4C16.5 1.9 14.4 1 12 1 8.6 1 5.6 2.8 4 5.7l2.6 2.1c.8-2.6 3-4.4 5.4-4.4z" />
  </svg>
);
