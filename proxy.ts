import { withAuth } from 'next-auth/middleware';

export const proxy = withAuth({
  pages: {
    signIn: '/auth/signin',
  },
});

export const config = {
  matcher: ['/reports'],
};
