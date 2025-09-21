'use client';

import React, { createContext, useContext, useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { authApi } from '@/lib/api/auth';
import { UserProfile } from '@/lib/api/auth';

interface AuthContextType {
  user: UserProfile | null;
  isLoading: boolean;
  logout: () => void;
  login: (credentials: any) => Promise<{ success: boolean; error?: string }>;
  register: (userData: any) => Promise<{ success: boolean; error?: string }>;
  updateUser: (userData: Partial<UserProfile>) => Promise<{ success: boolean; error?: string }>;
  isSessionActive: boolean;
  lastActivity: number;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [isLoading, setIsLoading] = useState(true); // Start in a loading state
  const init = useRef(false); // Ref to prevent double initialization
  const router = useRouter();
  
  // Session management
  const [lastActivity, setLastActivity] = useState<number>(0);
  const [isSessionActive, setIsSessionActive] = useState(true);
  const sessionTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  
  // Session timeout configuration (30 minutes)
  const SESSION_TIMEOUT = 30 * 60 * 1000; // 30 minutes in milliseconds
  const INACTIVITY_CHECK_INTERVAL = 5 * 60 * 1000; // Check every 5 minutes

  // Session management functions
  const updateActivity = () => {
    setLastActivity(Date.now());
    setIsSessionActive(true);
  };

  const checkSessionTimeout = () => {
    const now = Date.now();
    const timeSinceLastActivity = now - lastActivity;
    
    if (timeSinceLastActivity > SESSION_TIMEOUT && user) {
      console.log('🔐 Session timeout - logging out user');
      logout();
    }
  };

  const logout = () => {
    console.log('🔐 Logging out user');
    authApi.logout();
    setUser(null);
    setIsSessionActive(false);
    setLastActivity(Date.now());
    
    // Clear session timeout
    if (sessionTimeoutRef.current) {
      clearInterval(sessionTimeoutRef.current);
      sessionTimeoutRef.current = null;
    }
  };

  // Activity tracking
  useEffect(() => {
    if (!user) return;

    const handleActivity = () => updateActivity();
    
    // Track various user activities
    const events = ['mousedown', 'mousemove', 'keypress', 'scroll', 'touchstart', 'click'];
    
    events.forEach(event => {
      document.addEventListener(event, handleActivity, true);
    });

    // Set up session timeout checking
    sessionTimeoutRef.current = setInterval(checkSessionTimeout, INACTIVITY_CHECK_INTERVAL);

    return () => {
      events.forEach(event => {
        document.removeEventListener(event, handleActivity, true);
      });
      
      if (sessionTimeoutRef.current) {
        clearInterval(sessionTimeoutRef.current);
      }
    };
  }, [user, lastActivity]);

  // Handle redirect to login when user is logged out
  useEffect(() => {
    if (!isLoading && !user && typeof window !== 'undefined') {
      // Only redirect from authenticated routes, not public routes like landing page
      const publicRoutes = ['/', '/login', '/register', '/forgot-password', '/reset-password', '/pricing', '/contact', '/help'];
      const currentPath = window.location.pathname;
      
      // Also allow help sub-routes
      const isHelpRoute = currentPath.startsWith('/help');
      
      if (!publicRoutes.includes(currentPath) && !isHelpRoute) {
        router.push('/login');
      }
    }
  }, [user, isLoading, router]);

  useEffect(() => {
    // This effect runs only once on component mount
    if (!init.current) {
      init.current = true;
      const initializeAuth = async () => {
        try {
          console.log('🔐 Auth initialization started');
          setIsLoading(true);
          
          // Check if a token exists and is valid
          if (authApi.isAuthenticated()) {
            console.log('🔐 Token found, fetching user profile');
            // If authenticated, fetch the full user profile
            const response = await authApi.getCurrentUser();
            console.log('🔐 User profile response:', response);
            
            if (response.success && response.data) {
              setUser(response.data);
              console.log('🔐 User authenticated successfully');
            } else {
              // If profile fetch fails, the token is likely invalid. Logout.
              console.log('🔐 Profile fetch failed, clearing auth');
              authApi.logout();
              setUser(null);
            }
          } else {
            console.log('🔐 No token found, user not authenticated');
            setUser(null);
          }
        } catch (error) {
          console.error("🔐 Auth initialization error:", error);
          
          // Handle timeout errors gracefully
          if (error instanceof Error && error.message.includes('timed out')) {
            console.log('🔐 Profile fetch timed out - network issue');
            // Don't logout on timeout, just clear user and let them retry
            setUser(null);
          } else {
            // For other errors, logout completely
            authApi.logout();
            setUser(null);
          }
        } finally {
          // This block is guaranteed to run, permanently ending the loading state
          console.log('🔐 Auth initialization completed, setting isLoading to false');
          setIsLoading(false);
        }
      };
      initializeAuth();
    }
  }, []);

  const login = async (credentials: any): Promise<{ success: boolean; error?: string }> => {
    try {
      setIsLoading(true);
      const response = await authApi.login(credentials);
      
      if (response.success && response.data) {
        authApi.setToken(response.data.access_token, response.data.expires_in, credentials.remember_me || false);
        setUser(response.data.user);
        return { success: true };
      } else {
        return { success: false, error: response.message || 'Login failed' };
      }
    } catch (error: any) {
      console.error('Login error:', error);
      
      // Handle timeout errors with user-friendly message
      if (error.message && error.message.includes('timed out')) {
        return { 
          success: false, 
          error: 'Login timed out. Please check your connection and try again.' 
        };
      }
      
      return { 
        success: false, 
        error: error.message || 'An error occurred during login' 
      };
    } finally {
      setIsLoading(false);
    }
  };

  const register = async (userData: any): Promise<{ success: boolean; error?: string }> => {
    try {
      setIsLoading(true);
      const response = await authApi.register(userData);
      
      if (response.success && response.data) {
        authApi.setToken(response.data.access_token, response.data.expires_in);
        setUser(response.data.user);
        return { success: true };
      } else {
        return { success: false, error: response.message || 'Registration failed' };
      }
    } catch (error: any) {
      console.error('Registration error:', error);
      return { 
        success: false, 
        error: error.message || 'An error occurred during registration' 
      };
    } finally {
      setIsLoading(false);
    }
  };


  const updateUser = async (userData: Partial<UserProfile>): Promise<{ success: boolean; error?: string }> => {
    try {
      setIsLoading(true);
      const response = await authApi.updateProfile(userData);
      
      if (response.success && response.data) {
        setUser(response.data);
        return { success: true };
      } else {
        return { success: false, error: response.message || 'Update failed' };
      }
    } catch (error: any) {
      console.error('Update error:', error);
      return { 
        success: false, 
        error: error.message || 'An error occurred during update' 
      };
    } finally {
      setIsLoading(false);
    }
  };

  const value = { user, isLoading, logout, login, register, updateUser, isSessionActive, lastActivity };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

// Loading spinner component
const LoadingSpinner = () => (
  <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
    <div className="text-center">
      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-emerald-600 mx-auto mb-4"></div>
      <p className="text-gray-600 dark:text-gray-400">Loading...</p>
    </div>
  </div>
);

// Protected route component
export const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const { user, isLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && !user) {
      console.log('🔐 No user found, redirecting to login');
      router.push('/login');
    }
  }, [isLoading, user, router]);

  if (isLoading) {
    return <LoadingSpinner />; // Show the full-page loading spinner
  }

  if (user) {
    return <>{children}</>; // If loading is done and user exists, show the app
  }
  
  return null; // Otherwise, return null while redirecting
};