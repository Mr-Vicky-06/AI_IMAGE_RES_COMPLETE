import React, { createContext, useContext, useState, useEffect } from 'react';
import { supabase } from '../supabase';
import type { User, Session } from '@supabase/supabase-js';

interface AuthContextType {
  token: string | null;
  user: User | null;
  loginWithGoogle: () => void;
  loginWithGooglePopup: () => Promise<void>;
  logout: () => void;
  isAuthenticated: boolean;
  loading: boolean;
}

const AuthContext = createContext<AuthContextType | null>(null);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setLoading(false);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });

    return () => subscription.unsubscribe();
  }, []);

  const loginWithGoogle = async () => {
    await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: window.location.origin,
      }
    });
  };

  const loginWithGooglePopup = async () => {
    const { data, error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        skipBrowserRedirect: true,
        redirectTo: window.location.origin + '/oauth-callback',
      }
    });

    if (error) {
      console.error("Popup OAuth Error:", error.message);
      return;
    }

    if (data?.url) {
      const width = 500;
      const height = 600;
      const left = (window.screen.width / 2) - (width / 2);
      const top = (window.screen.height / 2) - (height / 2);
      
      window.open(
        data.url,
        'Google OAuth',
        `width=${width},height=${height},left=${left},top=${top},status=yes,scrollbars=yes`
      );
    }
  };

  const logout = async () => {
    await supabase.auth.signOut();
  };

  const token = session?.access_token || null;
  const user = session?.user || null;
  const isAuthenticated = !!token;

  return (
    <AuthContext.Provider value={{ token, user, loginWithGoogle, loginWithGooglePopup, logout, isAuthenticated, loading }}>
      {!loading && children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
};
