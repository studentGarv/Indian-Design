import { getServerSession } from 'next-auth';
import { authOptions } from './options';

export interface VerifiedSession {
  userId: string;
  name: string;
  email: string;
}

/**
 * Verifies the user's NextAuth session on the server.
 * Never exposes access tokens to client components.
 */
export async function getVerifiedSession(): Promise<VerifiedSession | null> {
  const session = await getServerSession(authOptions);
  if (!session?.user?.email) {
    return null;
  }

  return {
    userId: (session.user as { id?: string }).id || 'user-demo-001',
    name: session.user.name || 'User',
    email: session.user.email,
  };
}
