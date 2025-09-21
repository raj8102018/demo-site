'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { useAuth } from '@/lib/contexts/auth-context';

export interface OnboardingData {
  primary_motivation: string;
  energy_pattern: 'morning' | 'evening' | 'mixed';
  current_mood: 'excited' | 'focused' | 'calm' | 'motivated' | 'overwhelmed';
  preferred_name?: string;
  main_goal?: string;
  completed: boolean;
}

interface OnboardingContextType {
  isOnboarding: boolean;
  isLoading: boolean;
  onboardingData: OnboardingData | null;
  startOnboarding: () => void;
  completeOnboarding: (data: OnboardingData) => Promise<void>;
  skipOnboarding: () => void;
}

const OnboardingContext = createContext<OnboardingContextType | undefined>(undefined);

export function OnboardingProvider({ children }: { children: React.ReactNode }) {
  const [isOnboarding, setIsOnboarding] = useState(false);
  const [onboardingData, setOnboardingData] = useState<OnboardingData | null>(null);
  const [mounted, setMounted] = useState(false);
  const { user, isLoading: authLoading } = useAuth();

  useEffect(() => {
    setMounted(true);
  }, []);

  // Check onboarding status when user profile changes
  useEffect(() => {
    if (!mounted || authLoading) return;
    
    if (user) {
      const userWithOnboarding = user as any; // Type assertion for onboarding fields
      if (userWithOnboarding.onboarding_completed) {
        // User has completed onboarding
        const data: OnboardingData = {
          primary_motivation: userWithOnboarding.onboarding_data?.primary_motivation || 'general_productivity',
          energy_pattern: userWithOnboarding.onboarding_data?.energy_pattern || 'mixed',
          current_mood: userWithOnboarding.onboarding_data?.current_mood || 'focused',
          preferred_name: userWithOnboarding.onboarding_data?.preferred_name,
          main_goal: userWithOnboarding.onboarding_data?.main_goal,
          completed: true,
        };
        setOnboardingData(data);
        setIsOnboarding(false);
      } else {
        // User needs to complete onboarding
        setIsOnboarding(true);
      }
    } else {
      // No user, reset onboarding state
      setIsOnboarding(false);
      setOnboardingData(null);
    }
  }, [user, authLoading, mounted]);

  const startOnboarding = () => {
    setIsOnboarding(true);
  };

  const completeOnboarding = async (data: OnboardingData) => {
    try {
      const token = localStorage.getItem('access_token');
      if (!token) {
        console.error('No access token found');
        return;
      }

      // Call backend to complete onboarding
      const response = await fetch('/api/v1/users/onboarding/complete', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({
          onboarding_data: {
            primary_motivation: data.primary_motivation,
            energy_pattern: data.energy_pattern,
            current_mood: data.current_mood,
            preferred_name: data.preferred_name,
            main_goal: data.main_goal,
          }
        }),
      });

      if (response.ok) {
        console.log('✅ Onboarding completed successfully');
        
        // Reload the page to fetch fresh user profile with onboarding completion
        // This ensures the auth context gets the updated profile data
        window.location.reload();
      } else {
        console.error('Failed to complete onboarding:', await response.text());
      }
    } catch (error) {
      console.error('Error completing onboarding:', error);
    }
  };

  const skipOnboarding = () => {
    const defaultData: OnboardingData = {
      primary_motivation: 'general_productivity',
      energy_pattern: 'mixed',
      current_mood: 'focused',
      completed: true,
    };
    
    completeOnboarding(defaultData);
  };

  const value: OnboardingContextType = {
    isOnboarding: mounted ? isOnboarding : false,
    isLoading: mounted ? authLoading : true,
    onboardingData: mounted ? onboardingData : null,
    startOnboarding,
    completeOnboarding,
    skipOnboarding,
  };

  return (
    <OnboardingContext.Provider value={value}>
      {children}
    </OnboardingContext.Provider>
  );
}

export function useOnboarding() {
  const context = useContext(OnboardingContext);
  if (context === undefined) {
    // During SSR, return a default context to prevent errors
    if (typeof window === 'undefined') {
      return {
        isOnboarding: false,
        onboardingData: null,
        startOnboarding: () => {},
        completeOnboarding: () => {},
        skipOnboarding: () => {},
      };
    }
    throw new Error('useOnboarding must be used within an OnboardingProvider');
  }
  return context;
}
