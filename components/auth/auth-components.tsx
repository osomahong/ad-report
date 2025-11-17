'use client';

import { signIn, signOut, useSession } from 'next-auth/react';
import { Button } from '@/components/ui/button';

export const AuthButton = () => {
  const { status } = useSession();
  const isLoading = status === 'loading';
  const isAuthenticated = status === 'authenticated';

  return isAuthenticated ? (
    <Button variant="outline" disabled={isLoading} onClick={() => signOut()}>
      로그아웃
    </Button>
  ) : (
    <Button disabled={isLoading} onClick={() => signIn('google')}>
      Google 로그인
    </Button>
  );
};
