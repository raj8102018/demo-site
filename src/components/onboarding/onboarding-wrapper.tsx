'use client';

import React from 'react';
import { useOnboarding } from '@/lib/contexts/onboarding-context';
import { OnboardingFlow } from './onboarding-flow';

interface OnboardingWrapperProps {
  children: React.ReactNode;
}

export function OnboardingWrapper({ children }: OnboardingWrapperProps) {
  const { isOnboarding } = useOnboarding();

  if (isOnboarding) {
    return <OnboardingFlow />;
  }

  return <>{children}</>;
}
