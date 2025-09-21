'use client';

import React, { Component, ErrorInfo, ReactNode } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { AlertTriangleIcon, RefreshCwIcon, HomeIcon } from 'lucide-react';
import Link from 'next/link';

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
}

interface State {
  hasError: boolean;
  error?: Error;
}

export class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error): State {
    // Check if it's a token-related error
    const isTokenError = 
      error.message.includes('Token validation failed') ||
      error.message.includes('401') ||
      error.message.includes('403') ||
      error.message.includes('Task not found or update failed') ||
      error.message.includes('Could not validate credentials');

    return { 
      hasError: true, 
      error: isTokenError ? error : undefined 
    };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('ErrorBoundary caught an error:', error, errorInfo);
  }

  handleReset = () => {
    this.setState({ hasError: false, error: undefined });
  };

  handleSessionReset = () => {
    localStorage.clear();
    window.location.reload();
  };

  handleLogout = () => {
    localStorage.clear();
    window.location.href = '/login';
  };

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback;
      }

      return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex flex-col items-center justify-center px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-md mx-auto"
          >
            {/* Error Icon */}
            <motion.div
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
              className="mb-6"
            >
              <div className="w-20 h-20 bg-red-100 dark:bg-red-900/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <AlertTriangleIcon className="h-10 w-10 text-red-600 dark:text-red-400" />
              </div>
              <h1 className="text-4xl font-bold text-red-600 dark:text-red-400 mb-2">
                Oops!
              </h1>
              <div className="w-16 h-1 bg-red-600 dark:bg-red-400 mx-auto rounded-full"></div>
            </motion.div>

            {/* Error Message */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="mb-8"
            >
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                {this.state.error ? 'Session Error' : 'Something went wrong'}
              </h2>
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                {this.state.error 
                  ? 'Your session has expired or become invalid. Please reset your session or log in again.'
                  : 'We encountered an unexpected error. This has been reported to our team.'
                }
              </p>
            </motion.div>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              {this.state.error ? (
                // Session error buttons
                <>
                  <Button 
                    onClick={this.handleReset}
                    className="flex items-center gap-2"
                  >
                    <RefreshCwIcon className="h-4 w-4" />
                    Try Again
                  </Button>
                  
                  <Button 
                    onClick={this.handleSessionReset}
                    variant="outline"
                    className="flex items-center gap-2"
                  >
                    <RefreshCwIcon className="h-4 w-4" />
                    Reset Session
                  </Button>
                  
                  <Button 
                    onClick={this.handleLogout}
                    variant="destructive"
                    className="flex items-center gap-2"
                  >
                    <HomeIcon className="h-4 w-4" />
                    Logout & Login
                  </Button>
                </>
              ) : (
                // General error buttons
                <>
                  <Button 
                    onClick={this.handleReset}
                    className="flex items-center gap-2"
                  >
                    <RefreshCwIcon className="h-4 w-4" />
                    Try Again
                  </Button>
                  
                  <Button variant="outline" asChild className="flex items-center gap-2">
                    <Link href="/dashboard">
                      <HomeIcon className="h-4 w-4" />
                      Go to Dashboard
                    </Link>
                  </Button>
                </>
              )}
            </motion.div>
          </motion.div>
        </div>
      );
    }

    return this.props.children;
  }
}
