'use client';

import React, { ReactNode } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/contexts/auth-context';
import { Button } from '@/components/ui/button';

interface ProtectedRouteProps {
  children: ReactNode;
  fallback?: ReactNode;
}

export function ProtectedRoute({ children, fallback }: ProtectedRouteProps) {
  // Temporarily bypass authentication for testing
  // TODO: Implement proper authentication check
  
  // Temporarily return children directly for testing
  return <>{children}</>;
  
  // Original authentication logic (commented out for testing)
  /*
  const { isAuthenticated, isLoading } = useAuth();
  const router = useRouter();

  // Temporarily bypass authentication for testing
  // TODO: Implement proper authentication check
  
  // Show loading state while checking authentication
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600 mx-auto"></div>
          <p className="mt-4 text-gray-600 dark:text-gray-400">Loading...</p>
          <p className="mt-2 text-sm text-gray-500">Debug: isLoading={isLoading.toString()}</p>
        </div>
      </div>
    );
  }

  // Show fallback or redirect if not authenticated
  if (!isAuthenticated) {
    if (fallback) {
      return <>{fallback}</>;
    }

    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
        <div className="max-w-md w-full space-y-8 p-8">
          <div className="text-center">
            <h2 className="mt-6 text-3xl font-bold text-gray-900 dark:text-white">
              Access Required
            </h2>
            <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
              Please log in to access this page.
            </p>
            <p className="mt-2 text-xs text-gray-500">
              Debug: isLoading={isLoading.toString()}, isAuthenticated={isAuthenticated.toString()}
            </p>
          </div>
          <div className="mt-8 space-y-6">
            <Button 
              onClick={() => router.push('/login')}
              className="w-full"
            >
              Go to Login
            </Button>
            <Button 
              variant="outline"
              onClick={() => router.push('/register')}
              className="w-full"
            >
              Create Account
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return <>{children}</>;
  */
}
