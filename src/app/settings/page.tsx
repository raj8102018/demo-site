'use client';

import React, { useState, useEffect } from 'react';
import { OnboardingWrapper } from '@/components/onboarding/onboarding-wrapper';
import { ProfileSection } from '@/components/settings/profile-section';
import { AccountSecuritySection } from '@/components/settings/account-security-section';
import { NotificationsSection } from '@/components/settings/notifications-section';
import { AppearanceSection } from '@/components/settings/appearance-section';
import { useSearchParams } from 'next/navigation';
import { SettingsPageSkeleton } from '@/components/ui/advanced-skeletons';

export default function SettingsPage() {
  const searchParams = useSearchParams();
  const [activeSection, setActiveSection] = useState<string>('profile');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate loading time
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 800);
    return () => clearTimeout(timer);
  }, []);

  // Determine active section from URL search params or default to profile
  useEffect(() => {
    const section = searchParams?.get('section');
    if (section && ['profile', 'account', 'notifications', 'appearance'].includes(section)) {
      setActiveSection(section);
    } else {
      setActiveSection('profile');
    }
  }, [searchParams]);


  const renderSection = () => {
    switch (activeSection) {
      case 'profile':
        return <ProfileSection />;
      case 'account':
        return <AccountSecuritySection />;
      case 'notifications':
        return <NotificationsSection />;
      case 'appearance':
        return <AppearanceSection />;
      default:
        return <ProfileSection />;
    }
  };

  if (isLoading) {
    return (
      <OnboardingWrapper>
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
          <SettingsPageSkeleton />
        </div>
      </OnboardingWrapper>
    );
  }

  return (
    <OnboardingWrapper>
      <div className="max-w-4xl mx-auto">
        {renderSection()}
      </div>
    </OnboardingWrapper>
  );
}
