'use client';

import React, { useState, useEffect, memo, useMemo, useCallback } from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useAuth } from '@/lib/contexts/auth-context';
import { useMoodTracking } from '@/lib/hooks/use-mood-tracking';
import { MoodPrompt } from '@/components/ui/mood-prompt';
import { motion, AnimatePresence } from 'framer-motion';
import { Logo } from '@/components/ui/logo';
import { Button } from '@/components/ui/button';
import { ThemeToggle } from '@/components/ui/theme-toggle';
import { Tooltip } from '@/components/ui/tooltip';
import { Avatar } from '@/components/ui/avatar';
import { 
  HomeIcon, 
  CheckSquareIcon, 
  TargetIcon, 
  BarChart3Icon,
  UserIcon,
  MenuIcon,
  SparklesIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  SpeakerIcon,
  SettingsIcon,
  LogOutIcon,
  ArrowLeftIcon,
  ShieldIcon,
  BellIcon,
  PaletteIcon,
  TrendingUpIcon,
  CrownIcon,
  HelpCircleIcon,
  ChevronDownIcon
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { DropdownMenu, DropdownMenuItem, DropdownMenuSeparator } from '@/components/ui/dropdown-menu';

interface NavigationItem {
  name: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  mobile?: boolean; // Show in mobile bottom nav
}

interface AppShellProps {
  children: React.ReactNode;
  showKaori?: boolean;
}

export const AppShell = memo(function AppShell({ children, showKaori = true }: AppShellProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mounted, setMounted] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();
  const { user, logout, isLoading } = useAuth();
  
  // Mood tracking
  const {
    showMoodPrompt,
    isSessionNew,
    recordSessionStartMood,
    dismissMoodPrompt
  } = useMoodTracking({
    onMoodRecorded: (mood) => {
      // Mood recorded
    },
    onSessionStart: () => {
      // New session detected
    }
  });


  // Define navigation menus
  const mainNavigation: NavigationItem[] = [
    { name: 'Today', href: '/dashboard', icon: HomeIcon, mobile: true },
    { name: 'Tasks', href: '/tasks', icon: CheckSquareIcon, mobile: true },
    { name: 'Goals', href: '/goals', icon: TargetIcon, mobile: true },
    { name: 'Habits', href: '/habits', icon: BarChart3Icon, mobile: true },
    { name: 'Insights', href: '/insights', icon: TrendingUpIcon, mobile: false },
  ];

  const settingsNavigation: NavigationItem[] = [
    { name: 'Back to Dashboard', href: '/dashboard', icon: ArrowLeftIcon, mobile: false },
    { name: 'Profile', href: '/settings?section=profile', icon: UserIcon, mobile: false },
    { name: 'Account & Security', href: '/settings?section=account', icon: ShieldIcon, mobile: false },
    { name: 'Notifications', href: '/settings?section=notifications', icon: BellIcon, mobile: false },
    { name: 'Appearance', href: '/settings?section=appearance', icon: PaletteIcon, mobile: false },
  ];

  // Determine which navigation to use based on current path
  const isSettingsPage = pathname?.startsWith('/settings') || false;
  const navigation = useMemo(() => {
    return isSettingsPage ? settingsNavigation : mainNavigation;
  }, [isSettingsPage]);

  // Define core navigation routes where bottom nav should be visible
  const coreNavRoutes = useMemo(() => ['/dashboard', '/tasks', '/goals', '/habits'], []);
  const shouldShowBottomNav = useMemo(() => {
    return pathname ? coreNavRoutes.includes(pathname) : false;
  }, [pathname, coreNavRoutes]);

  // All hooks must be called before any early returns
  const displayName = useMemo(() => {
    return user?.full_name || user?.username || 'User';
  }, [user?.full_name, user?.username]);
  
  const displayEmail = useMemo(() => {
    return 'user@example.com'; // Placeholder
  }, []);

  // Handle redirect to login when user is not authenticated
  useEffect(() => {
    if (!isLoading && !user && typeof window !== 'undefined') {
      if (window.location.pathname !== '/login') {
        router.push('/login');
      }
    }
  }, [user, isLoading, router]);

  const getGreeting = useMemo(() => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 17) return 'Good afternoon';
    return 'Good evening';
  }, []);

  const getCurrentPageName = useMemo(() => {
    if (!pathname) return 'Dashboard';
    const currentNav = navigation.find(item => item.href === pathname);
    return currentNav?.name || 'Dashboard';
  }, [navigation, pathname]);

  const getActiveState = useMemo(() => {
    const activeStates: Record<string, boolean> = {};
    if (!pathname) return activeStates;
    
    navigation.forEach((item) => {
      if (item.href.includes('?section=')) {
        // For settings navigation, check if current section matches
        const currentSection = searchParams?.get('section') || 'profile';
        const itemSection = item.href.split('section=')[1];
        activeStates[item.name] = pathname === '/settings' && currentSection === itemSection;
      } else {
        // For regular navigation, check exact path match
        activeStates[item.name] = pathname === item.href;
      }
    });
    return activeStates;
  }, [navigation, pathname, searchParams]);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Guarded rendering - prevent rendering until auth state is fully loaded
  if (!mounted || isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-emerald-600 mx-auto mb-4"></div>
          <p className="text-gray-600 dark:text-gray-400">Loading...</p>
        </div>
      </div>
    );
  }


  // If not authenticated (no user), show loading
  if (!user) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-emerald-600 mx-auto mb-4"></div>
          <p className="text-gray-600 dark:text-gray-400">Redirecting to login...</p>
        </div>
      </div>
    );
  }

  const handleNavigation = (href: string) => {
    router.push(href);
    setSidebarOpen(false);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Mobile sidebar overlay */}
      <AnimatePresence>
        {sidebarOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-40 bg-gray-600 bg-opacity-75 lg:hidden"
              onClick={() => setSidebarOpen(false)}
            />
            
            {/* Mobile Sidebar */}
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'tween', duration: 0.3 }}
              className="fixed inset-y-0 left-0 z-50 w-72 bg-white dark:bg-gray-800 shadow-xl lg:hidden"
            >
              <div className="flex h-full flex-col">
                {/* Mobile Sidebar Header */}
                <div className="flex h-16 items-center justify-between px-6 border-b border-gray-200 dark:border-gray-700">
                  <Logo clickable={false} />
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setSidebarOpen(false)}
                    className="h-8 w-8 p-0"
                  >
                    <ChevronLeftIcon className="h-5 w-5" />
                  </Button>
                </div>

                {/* Mobile Sidebar Navigation */}
                <nav className="flex-1 px-6 py-4">
                  <ul className="space-y-2">
                    {navigation.map((item) => {
                      const isActive = getActiveState[item.name] || false;
                      return (
                        <li key={item.name}>
                          <button
                            onClick={() => handleNavigation(item.href)}
                            className={cn(
                              'flex w-full items-center space-x-3 rounded-md px-3 py-2 text-sm font-medium transition-colors',
                              isActive
                                ? 'accent-bg-50 dark:accent-bg-900/20 accent-text'
                                : 'text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700'
                            )}
                          >
                            <item.icon
                              className={cn(
                                'h-5 w-5 shrink-0',
                                isActive
                                  ? 'accent-text'
                                  : 'text-gray-400 dark:text-gray-500'
                              )}
                            />
                            <span>{item.name}</span>
                          </button>
                        </li>
                      );
                    })}
                    
                    {/* Mobile Kaori Section */}
                    {showKaori && (
                      <li className="pt-4">
                        <div className="rounded-lg bg-gradient-to-r from-accent-50 to-accent-100 dark:from-accent-900/20 dark:to-accent-800/20 p-4">
                          <div className="flex items-center space-x-3 mb-3">
                            <div className="h-10 w-10 rounded-full accent-bg flex items-center justify-center">
                              <SparklesIcon className="h-6 w-6 text-white" />
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="text-sm font-medium text-gray-900 dark:text-white">
                                Kaori
                              </p>
                              <p className="text-xs accent-text">
                                Your AI Coach
                              </p>
                            </div>
                          </div>
                          <Button
                            size="sm"
                            className="w-full"
                            onClick={() => handleNavigation('/kaori')}
                          >
                            Talk to Kaori
                          </Button>
                        </div>
                      </li>
                    )}
                  </ul>
                </nav>

              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Desktop Sidebar */}
      <div className={cn(
        "hidden lg:fixed lg:inset-y-0 lg:z-50 lg:flex lg:flex-col transition-all duration-300 ease-in-out",
        sidebarCollapsed ? "lg:w-16" : "lg:w-72"
      )}>
        <div className="flex grow flex-col gap-y-5 overflow-y-auto bg-white dark:bg-gray-800 px-6 pb-4 shadow-lg">
          {/* Logo */}
          <div className="flex h-16 shrink-0 items-center justify-center">
            {sidebarCollapsed ? (
              <button
                onClick={() => handleNavigation('/dashboard')}
                className="flex items-center justify-center w-full h-10 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-md transition-colors"
              >
                <Logo showText={false} width={40} height={40} clickable={false} />
              </button>
            ) : (
              <button
                onClick={() => handleNavigation('/dashboard')}
                className="flex items-center justify-center w-full hover:bg-gray-50 dark:hover:bg-gray-700 rounded-md transition-colors p-2"
              >
                <Logo clickable={false} />
              </button>
            )}
          </div>

          {/* Navigation */}
          <nav className="flex flex-1 flex-col mt-6">
            <ul role="list" className="flex flex-1 flex-col gap-y-7">
              <li>
                <ul role="list" className="-mx-2 space-y-1">
                  {navigation.map((item) => {
                    const isActive = getActiveState[item.name] || false;
                    return (
                      <li key={item.name}>
                        {sidebarCollapsed ? (
                          <Tooltip content={item.name} side="right">
                            <button
                              onClick={() => handleNavigation(item.href)}
                              className={cn(
                                'flex justify-center rounded-md p-2 text-sm leading-6 font-semibold w-full text-left transition-colors',
                                isActive
                                  ? 'accent-bg-50 dark:accent-bg-900/20 accent-text'
                                  : 'text-gray-700 dark:text-gray-300 hover:accent-text hover:bg-gray-50 dark:hover:bg-gray-700'
                              )}
                            >
                              <item.icon
                                className={cn(
                                  'h-6 w-6 shrink-0',
                                  isActive
                                    ? 'accent-text'
                                    : 'text-gray-400 dark:text-gray-500 hover:accent-text'
                                )}
                              />
                            </button>
                          </Tooltip>
                        ) : (
                          <button
                            onClick={() => handleNavigation(item.href)}
                            className={cn(
                              'flex gap-x-3 rounded-md p-2 text-sm leading-6 font-semibold w-full text-left transition-colors',
                              isActive
                                ? 'accent-bg-50 dark:accent-bg-900/20 accent-text'
                                : 'text-gray-700 dark:text-gray-300 hover:accent-text hover:bg-gray-50 dark:hover:bg-gray-700'
                            )}
                          >
                            <item.icon
                              className={cn(
                                'h-6 w-6 shrink-0',
                                isActive
                                  ? 'accent-text'
                                  : 'text-gray-400 dark:text-gray-500 hover:accent-text'
                              )}
                            />
                            <span className="transition-opacity duration-200">
                              {item.name}
                            </span>
                          </button>
                        )}
                      </li>
                    );
                  })}
                  
                  {/* Kaori Chat - Conditional */}
                  {showKaori && (
                    <li>
                      {sidebarCollapsed ? (
                        <Tooltip content="Kaori" side="right">
                        <button
                          onClick={() => handleNavigation('/kaori')}
                          className="flex justify-center rounded-md p-2 text-sm leading-6 font-semibold w-full text-left transition-colors accent-text hover:accent-bg-50 dark:hover:accent-bg-900/20"
                        >
                          <SpeakerIcon className="h-6 w-6 shrink-0 accent-text" />
                        </button>
                        </Tooltip>
                      ) : (
                    <div className="rounded-lg bg-gradient-to-r from-accent-50 to-accent-100 dark:from-accent-900/20 dark:to-accent-800/20 p-4">
                      <div className="flex items-center space-x-3">
                        <div className="h-10 w-10 rounded-full accent-bg flex items-center justify-center">
                          <SparklesIcon className="h-6 w-6 text-white" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-gray-900 dark:text-white">
                            Kaori
                          </p>
                          <p className="text-xs accent-text">
                            Your AI Coach
                          </p>
                        </div>
                      </div>
                      <Button
                        size="sm"
                        className="w-full mt-3"
                        onClick={() => handleNavigation('/kaori')}
                      >
                        Talk to Kaori
                      </Button>
                    </div>
                      )}
                    </li>
                  )}
                  
                  {/* Upgrade CTA Button */}
                  <li className="pt-4">
                    {sidebarCollapsed ? (
                      <Tooltip content="Upgrade to Pro" side="right">
                        <Button
                          size="sm"
                          className="w-full accent-bg hover:accent-bg-600 text-white"
                          onClick={() => handleNavigation('/upgrade')}
                        >
                          <CrownIcon className="h-4 w-4" />
                        </Button>
                      </Tooltip>
                    ) : (
                      <div className="rounded-lg bg-gradient-to-r from-accent-50 to-accent-100 dark:from-accent-900/20 dark:to-accent-800/20 p-4">
                        <Button
                          size="sm"
                          className="w-full mt-3 accent-bg hover:accent-bg-600 text-white font-semibold shadow-sm"
                          onClick={() => handleNavigation('/upgrade')}
                        >
                          <CrownIcon className="h-4 w-4 mr-2" />
                          Upgrade to Pro
                        </Button>
                      </div>
                    )}
                  </li>
                  
                </ul>
              </li>
            </ul>
          </nav>
        </div>
      </div>

        {/* Floating Collapse Button - Desktop Only */}
        <div
          onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
          className="hidden lg:block"
          style={{
            position: 'fixed',
            top: '60px',
            left: sidebarCollapsed ? '32px' : '288px',
            transform: 'translateX(-50%)',
            zIndex: 100,
            cursor: 'pointer',
            transition: 'left 0.3s ease-in-out'
          }}
        >
        <div className="hidden lg:block">
          <Tooltip 
            content={sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
            side="right"
          >
            <Button
              variant="ghost"
              size="sm"
              className="h-8 w-8 p-0 bg-white dark:bg-gray-800 accent-border shadow-lg hover:shadow-xl rounded-full hover:accent-bg-50 dark:hover:accent-bg-900/20 transition-all duration-200"
            >
              {sidebarCollapsed ? (
                <ChevronRightIcon className="h-4 w-4 accent-text" />
              ) : (
                <ChevronLeftIcon className="h-4 w-4 accent-text" />
              )}
            </Button>
          </Tooltip>
        </div>
        <div className="lg:hidden">
          <Button
            variant="ghost"
            size="sm"
            className="h-8 w-8 p-0 bg-white dark:bg-gray-800 accent-border shadow-lg hover:shadow-xl rounded-full hover:accent-bg-50 dark:hover:accent-bg-900/20 transition-all duration-200"
          >
            {sidebarCollapsed ? (
              <ChevronRightIcon className="h-4 w-4 accent-text" />
            ) : (
              <ChevronLeftIcon className="h-4 w-4 accent-text" />
            )}
          </Button>
        </div>
      </div>

      {/* Main Content Area */}
      <div className={cn(
        "transition-all duration-300 ease-in-out",
        sidebarCollapsed ? "lg:pl-16" : "lg:pl-72"
      )}>
        {/* Top Header */}
        <div className="sticky top-0 z-40 flex h-16 shrink-0 items-center gap-x-4 border-b border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 px-4 shadow-sm sm:gap-x-6 sm:px-6 lg:px-8 w-full">
          {/* Mobile menu button */}
          <button
            type="button"
            className="-m-2.5 p-2.5 text-gray-700 dark:text-gray-300 lg:hidden"
            onClick={() => setSidebarOpen(true)}
          >
            <MenuIcon className="h-6 w-6" />
          </button>

          {/* Separator */}
          <div className="h-6 w-px bg-gray-200 dark:bg-gray-700 lg:hidden" />

          {/* Header Content */}
          <div className="flex flex-1 gap-x-4 self-stretch lg:gap-x-6">
            <div className="flex flex-1 items-center">
              <h1 className="text-sm lg:text-lg font-semibold text-gray-900 dark:text-white">
                {getGreeting}, @{displayName}!
              </h1>
            </div>

            <div className="flex items-center gap-x-4 lg:gap-x-6">
              {/* Theme Toggle */}
              <ThemeToggle />

              {/* User Profile & Menu */}
              <DropdownMenu
                trigger={
                  <div className="flex items-center space-x-2 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg p-2 transition-colors">
                    <Avatar
                      userId={user?.id}
                      avatarUrl={user?.avatar_url}
                      name={displayName}
                      size="sm"
                    />
                    <div className="hidden sm:block">
                      <p className="text-sm font-medium text-gray-900 dark:text-white">
                        @{displayName}
                      </p>
                    </div>
                    <ChevronDownIcon className="h-4 w-4 text-gray-400" />
                  </div>
                }
              >
                <DropdownMenuItem href="/settings" icon={<UserIcon className="h-4 w-4" />}>
                  Settings
                </DropdownMenuItem>
                <DropdownMenuItem href="/help" icon={<HelpCircleIcon className="h-4 w-4" />}>
                  Help
                </DropdownMenuItem>
                <DropdownMenuItem href="/upgrade" icon={<CrownIcon className="h-4 w-4" />}>
                  Upgrade
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={logout} icon={<LogOutIcon className="h-4 w-4" />}>
                  Sign Out
                </DropdownMenuItem>
              </DropdownMenu>

            </div>
          </div>
        </div>

        {/* Page Content */}
        <main className="py-4 pb-28 lg:pb-4 w-full h-full flex flex-col">
          <div className="mx-auto max-w-7xl px-3 sm:px-4 lg:px-6 w-full h-full flex flex-col">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={pathname}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{
                  type: 'tween',
                  ease: 'easeInOut',
                  duration: 0.3,
                }}
                className="h-full flex flex-col"
              >
                {children}
              </motion.div>
            </AnimatePresence>
          </div>
        </main>
      </div>

      {/* Mobile Bottom Navigation - Contextual */}
      {shouldShowBottomNav && (
        <div className="fixed bottom-0 left-0 right-0 z-50 bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 lg:hidden">
          <div className="grid grid-cols-4 h-16">
            {navigation.filter(item => item.mobile).map((item) => {
              const isActive = getActiveState[item.name] || false;
              return (
                <button
                  key={item.name}
                  onClick={() => handleNavigation(item.href)}
                  className={cn(
                    'flex flex-col items-center justify-center space-y-1 px-3 py-2 text-xs font-medium transition-colors',
                    isActive
                      ? 'accent-text'
                      : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'
                  )}
                >
                  <item.icon
                    className={cn(
                      'h-5 w-5',
                      isActive
                        ? 'accent-text'
                        : 'text-gray-400 dark:text-gray-500'
                    )}
                  />
                  <span>{item.name}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Mood Tracking Prompt */}
      <MoodPrompt
        isVisible={showMoodPrompt}
        onMoodRecorded={isSessionNew ? recordSessionStartMood : recordSessionStartMood}
        onDismiss={dismissMoodPrompt}
        type={isSessionNew ? "session_start" : "conversation"}
      />

    </div>
  );
});