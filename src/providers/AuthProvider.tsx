import { ClerkProvider, useAuth as useClerkAuth, useSignIn, useSignUp, useUser } from '@clerk/clerk-expo';
import { tokenCache } from '@clerk/clerk-expo/token-cache';
import { useRouter } from 'expo-router';
import React, { createContext, useContext, useState } from 'react';

const publishableKey = process.env.EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY!;

if (!publishableKey) {
  throw new Error(
    'Missing Publishable Key. Please set EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY in your .env'
  );
}

// Auth Context
interface AuthContextType {
  signUp: (email: string, password: string, role: 'VOLUNTEER' | 'USER') => Promise<void>;
  signIn: (email: string, password: string) => Promise<void>;
  signOut: () => Promise<void>;
  user: any;
  isLoading: boolean;
  isSignedIn: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Custom hook to use auth context
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

// Auth Provider Component
function AuthProviderInner({ children }: { children: React.ReactNode }) {
  const { signUp: clerkSignUp, isLoaded: signUpLoaded, setActive: setActiveSignUp } = useSignUp();
  const { signIn: clerkSignIn, isLoaded: signInLoaded, setActive: setActiveSignIn } = useSignIn();
  const { signOut: clerkSignOut, isSignedIn } = useClerkAuth();
  const { user } = useUser();
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const signUp = async (email: string, password: string, role: 'VOLUNTEER' | 'USER') => {
    if (!signUpLoaded) return;
    
    setIsLoading(true);
    try {
      // Create the sign-up attempt
      const signUpAttempt = await clerkSignUp.create({
        emailAddress: email,
        password,
      });

      // Send verification email
      await clerkSignUp.prepareEmailAddressVerification({ strategy: 'email_code' });
      
      // For demo purposes, we'll auto-verify. In production, you'd handle the verification flow
      // Here you would typically navigate to a verification screen
      console.log('Sign up initiated, verification email sent');
      
    } catch (error) {
      console.error('Sign up error:', error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const signIn = async (email: string, password: string) => {
    if (!signInLoaded) return;
    
    setIsLoading(true);
    try {
      const signInAttempt = await clerkSignIn.create({
        identifier: email,
        password,
      });

      if (signInAttempt.status === 'complete') {
        await setActiveSignIn({ session: signInAttempt.createdSessionId });
        router.replace('/(tabs)');
      } else {
        console.error('Sign in not complete:', signInAttempt);
      }
    } catch (error) {
      console.error('Sign in error:', error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const signOut = async () => {
    setIsLoading(true);
    try {
      await clerkSignOut();
      router.replace('/(auth)/sign-in');
    } catch (error) {
      console.error('Sign out error:', error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const value: AuthContextType = {
    signUp,
    signIn,
    signOut,
    user,
    isLoading,
    isSignedIn: !!isSignedIn,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

// Main Auth Provider that wraps with ClerkProvider
export function AuthProvider({ children }: { children: React.ReactNode }) {
  return (
    <ClerkProvider tokenCache={tokenCache} publishableKey={publishableKey}>
      <AuthProviderInner>
        {children}
      </AuthProviderInner>
    </ClerkProvider>
  );
}
