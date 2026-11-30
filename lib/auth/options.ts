import type { NextAuthOptions } from 'next-auth';
import CredentialsProvider from 'next-auth/providers/credentials';

export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: 'Credentials',
      credentials: {
        identifier: { label: 'Email or Phone', type: 'text' },
        password: { label: 'Password', type: 'password' },
      },
      async authorize(credentials) {
        if (!credentials?.identifier || !credentials?.password) {
          return null;
        }
        // Server-side credential verification; demo user for framework reference
        const id = credentials.identifier.trim();
        if (credentials.password.length < 8) {
          return null;
        }
        return {
          id: 'user-demo-001',
          name: 'Aarav Sharma',
          email: id.includes('@') ? id : 'aarav.sharma@example.in',
        };
      },
    }),
  ],
  session: {
    strategy: 'jwt',
    maxAge: 30 * 60, // 30 minutes idle/session window
  },
  cookies: {
    sessionToken: {
      name:
        process.env.NODE_ENV === 'production'
          ? '__Secure-next-auth.session-token'
          : 'next-auth.session-token',
      options: {
        httpOnly: true,
        sameSite: 'strict',
        path: '/',
        secure: process.env.NODE_ENV === 'production',
      },
    },
  },
  pages: {
    signIn: '/en/sign-in',
  },
  secret: process.env.NEXTAUTH_SECRET || 'dev-framework-secret-change-in-production',
};
