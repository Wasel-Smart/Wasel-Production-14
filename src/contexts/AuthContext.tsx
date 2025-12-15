import { createContext, useContext, useEffect, useState } from 'react';
import { User as SupabaseUser, Session, AuthChangeEvent } from '@supabase/supabase-js';
import { supabase, auth } from '../lib/supabase';
import { logger } from '../lib/logger';
import type { User } from '../types';



interface AuthContextType {
  user: User | null;
  session: Session | null;
  loading: boolean;
  isBackendConnected: boolean;
  authError: string | null;
  signUp: (email: string, password: string, userData: { name: string; phone?: string }) => Promise<{ success: boolean; error?: string }>;
  signIn: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  signInWithGoogle: () => Promise<{ success: boolean; error?: string }>;
  signInWithFacebook: () => Promise<{ success: boolean; error?: string }>;
  signOut: () => Promise<{ success: boolean; error?: string }>;
  updateProfile: (updates: Partial<User>) => Promise<{ success: boolean; error?: string }>;
  clearAuthError: () => void;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  session: null,
  loading: true,
  isBackendConnected: false,
  authError: null,
  signUp: async () => ({ success: false }),
  signIn: async () => ({ success: false }),
  signInWithGoogle: async () => ({ success: false }),
  signInWithFacebook: async () => ({ success: false }),
  signOut: async () => ({ success: false }),
  updateProfile: async () => ({ success: false }),
  clearAuthError: () => {},
});

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: React.ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);
  const [isBackendConnected, setIsBackendConnected] = useState(true);
  const [authError, setAuthError] = useState<string | null>(null);

  // Fetch user profile from database
  const fetchUserProfile = async (userId: string): Promise<User | null> => {
    try {
      const { data, error } = await supabase
        .from('users')
        .select('*')
        .eq('id', userId)
        .single();

      if (error) {
        logger.error('Failed to fetch user profile', error);
        return null;
      }

      return {
        id: data.id,
        email: data.email,
        name: data.name,
        phone: data.phone,
        avatar: data.avatar,
        isVerified: data.is_verified,
        createdAt: data.created_at,
        updatedAt: data.updated_at,
      };
    } catch (error) {
      logger.error('Error fetching user profile', error as Error);
      return null;
    }
  };

  // Create user profile in database
  const createUserProfile = async (authUser: SupabaseUser): Promise<User | null> => {
    try {
      const { data, error } = await supabase
        .from('users')
        .insert({
          id: authUser.id,
          email: authUser.email || '',
          name: authUser.user_metadata?.name || 'User',
          phone: authUser.user_metadata?.phone,
          avatar: authUser.user_metadata?.avatar_url,
        })
        .select()
        .single();

      if (error) {
        logger.error('Failed to create user profile', error);
        return null;
      }

      return {
        id: data.id,
        email: data.email,
        name: data.name,
        phone: data.phone,
        avatar: data.avatar,
        isVerified: data.is_verified,
        createdAt: data.created_at,
        updatedAt: data.updated_at,
      };
    } catch (error) {
      logger.error('Error creating user profile', error as Error);
      return null;
    }
  };

  // Initialize auth state
  useEffect(() => {
    const initializeAuth = async () => {
      try {
        // Get initial session
        const { data: { session }, error } = await supabase.auth.getSession();
        
        if (error) {
          logger.error('Failed to get session', error);
          setIsBackendConnected(false);
          setLoading(false);
          return;
        }

        setSession(session);
        
        if (session?.user) {
          // Fetch or create user profile
          let userProfile = await fetchUserProfile(session.user.id);
          
          if (!userProfile) {
            // Create profile if it doesn't exist
            userProfile = await createUserProfile(session.user);
          }
          
          setUser(userProfile);
          
          if (userProfile) {
            logger.setUserId(userProfile.id);
            logger.logUserAction('session_restored');
          }
        }
      } catch (error) {
        logger.error('Auth initialization failed', error as Error);
        setIsBackendConnected(false);
      } finally {
        setLoading(false);
      }
    };

    initializeAuth();

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event: AuthChangeEvent, session: Session | null) => {
        logger.info('Auth state changed', { event });
        
        setSession(session);
        
        if (session?.user) {
          // Fetch or create user profile
          let userProfile = await fetchUserProfile(session.user.id);
          
          if (!userProfile) {
            userProfile = await createUserProfile(session.user);
          }
          
          setUser(userProfile);
          
          if (userProfile) {
            logger.setUserId(userProfile.id);
            logger.logUserAction('auth_state_changed', { event });
          }
        } else {
          setUser(null);
          logger.logUserAction('user_signed_out');
        }
        
        setLoading(false);
      }
    );

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  // Sign up
  const signUp = async (email: string, password: string, userData: { name: string; phone?: string }) => {
    try {
      setAuthError(null);
      const data = await auth.signUp(email, password, userData);
      logger.logUserAction('sign_up_success', { email });
      return { success: true };
    } catch (error: any) {
      const errorMessage = error.message || 'Sign up failed';
      setAuthError(errorMessage);
      logger.error('Sign up failed', error, { email });
      return { success: false, error: errorMessage };
    }
  };

  // Sign in
  const signIn = async (email: string, password: string) => {
    try {
      setAuthError(null);
      const data = await auth.signIn(email, password);
      logger.logUserAction('sign_in_success', { email });
      return { success: true };
    } catch (error: any) {
      const errorMessage = error.message || 'Sign in failed';
      setAuthError(errorMessage);
      logger.error('Sign in failed', error, { email });
      return { success: false, error: errorMessage };
    }
  };

  // Sign in with Google
  const signInWithGoogle = async () => {
    try {
      setAuthError(null);
      const data = await auth.signInWithGoogle();
      logger.logUserAction('google_sign_in_success');
      return { success: true };
    } catch (error: any) {
      const errorMessage = error.message || 'Google sign in failed';
      setAuthError(errorMessage);
      logger.error('Google sign in failed', error);
      return { success: false, error: errorMessage };
    }
  };

  // Sign in with Facebook
  const signInWithFacebook = async () => {
    try {
      setAuthError(null);
      const data = await auth.signInWithFacebook();
      logger.logUserAction('facebook_sign_in_success');
      return { success: true };
    } catch (error: any) {
      const errorMessage = error.message || 'Facebook sign in failed';
      setAuthError(errorMessage);
      logger.error('Facebook sign in failed', error);
      return { success: false, error: errorMessage };
    }
  };



  // Sign out
  const signOut = async () => {
    try {
      setAuthError(null);
      await auth.signOut();
      setUser(null);
      setSession(null);
      logger.logUserAction('sign_out_success');
      return { success: true };
    } catch (error: any) {
      const errorMessage = error.message || 'Sign out failed';
      setAuthError(errorMessage);
      logger.error('Sign out failed', error);
      return { success: false, error: errorMessage };
    }
  };

  // Update profile
  const updateProfile = async (updates: Partial<User>) => {
    if (!user) {
      return { success: false, error: 'No user logged in' };
    }

    try {
      const { data, error } = await supabase
        .from('users')
        .update({
          name: updates.name,
          phone: updates.phone,
          avatar: updates.avatar,
          updated_at: new Date().toISOString(),
        })
        .eq('id', user.id)
        .select()
        .single();

      if (error) {
        logger.error('Failed to update profile', error);
        return { success: false, error: error.message };
      }

      // Update local user state
      setUser({
        ...user,
        name: data.name,
        phone: data.phone,
        avatar: data.avatar,
        updatedAt: data.updated_at,
      });

      logger.logUserAction('profile_updated');
      return { success: true };
    } catch (error: any) {
      logger.error('Update profile error', error);
      return { success: false, error: error.message };
    }
  };

  const value = {
    user,
    session,
    loading,
    isBackendConnected,
    authError,
    signUp,
    signIn,
    signInWithGoogle,
    signInWithFacebook,
    signOut,
    updateProfile,
    clearAuthError: () => setAuthError(null),
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
