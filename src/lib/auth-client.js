

import { createAuthClient } from "better-auth/react";

export const authClient = createAuthClient({
//   baseURL: process.env.NEXT_PUBLIC_SOCIAL_DEVELOPMENT_SERVER_BASE_URL,
  baseURL: process.env.BETTER_AUTH_URL,
});

export const { signIn, signUp, useSession, signOut } = authClient;