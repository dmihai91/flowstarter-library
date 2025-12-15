import { createClerkClient } from '@clerk/backend';

const clerkClient = createClerkClient({
  secretKey: process.env.CLERK_SECRET_KEY || '',
  publishableKey: process.env.CLERK_PUBLISHABLE_KEY || ''
});

export interface AuthContext {
  userId: string | null;
  sessionId: string | null;
  isAuthenticated: boolean;
  user?: any;
}

/**
 * Verify a Clerk session token and return authentication context
 */
export async function verifyAuth(sessionToken: string | undefined): Promise<AuthContext> {
  if (!sessionToken) {
    return {
      userId: null,
      sessionId: null,
      isAuthenticated: false
    };
  }

  try {
    // Verify the session token
    const session = await clerkClient.sessions.verifySession(sessionToken, sessionToken);
    
    if (!session || session.status !== 'active') {
      return {
        userId: null,
        sessionId: null,
        isAuthenticated: false
      };
    }

    // Get user information
    const user = await clerkClient.users.getUser(session.userId);

    return {
      userId: session.userId,
      sessionId: session.id,
      isAuthenticated: true,
      user: {
        id: user.id,
        email: user.emailAddresses[0]?.emailAddress,
        firstName: user.firstName,
        lastName: user.lastName,
        imageUrl: user.imageUrl
      }
    };
  } catch (error) {
    console.error('Authentication error:', error);
    return {
      userId: null,
      sessionId: null,
      isAuthenticated: false
    };
  }
}

/**
 * Check if authentication is required based on environment
 */
export function isAuthRequired(): boolean {
  return process.env.CLERK_SECRET_KEY !== undefined && 
         process.env.CLERK_SECRET_KEY !== '';
}

/**
 * Get Clerk client for additional operations
 */
export function getClerkClient() {
  return clerkClient;
}
