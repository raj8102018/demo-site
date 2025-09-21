'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { HomeIcon, RefreshCwIcon, AlertTriangleIcon, ServerIcon } from 'lucide-react';
import { Logo } from '@/components/ui/logo';

export default function Custom500() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex flex-col items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center max-w-md mx-auto"
      >
        {/* Logo */}
        <div className="mb-8">
          <Logo width={80} height={80} />
        </div>

        {/* Error Icon */}
        <motion.div
          initial={{ scale: 0.8 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
          className="mb-6"
        >
          <div className="w-24 h-24 bg-red-100 dark:bg-red-900/20 rounded-full flex items-center justify-center mx-auto mb-4">
            <ServerIcon className="h-12 w-12 text-red-600 dark:text-red-400" />
          </div>
          <h1 className="text-6xl font-bold text-red-600 dark:text-red-400 mb-4">
            500
          </h1>
          <div className="w-24 h-1 bg-red-600 dark:bg-red-400 mx-auto rounded-full"></div>
        </motion.div>

        {/* Error Message */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="mb-8"
        >
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
            Internal Server Error
          </h2>
          <p className="text-gray-600 dark:text-gray-300 text-lg leading-relaxed mb-4">
            Our servers are experiencing some technical difficulties. 
            Our engineering team has been notified and is working to fix this issue.
          </p>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Please try again in a few moments.
          </p>
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 justify-center mb-8"
        >
          <Button 
            onClick={() => window.location.reload()}
            className="flex items-center gap-2"
          >
            <RefreshCwIcon className="h-4 w-4" />
            Refresh Page
          </Button>
          
          <Button variant="outline" asChild className="flex items-center gap-2">
            <Link href="/dashboard">
              <HomeIcon className="h-4 w-4" />
              Go to Dashboard
            </Link>
          </Button>
        </motion.div>

        {/* Status Information */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="bg-white dark:bg-gray-800 rounded-lg p-6 border border-gray-200 dark:border-gray-700"
        >
          <div className="flex items-start gap-3">
            <AlertTriangleIcon className="h-5 w-5 text-orange-500 mt-0.5 flex-shrink-0" />
            <div className="text-left">
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                Service Status
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-300 mb-3">
                We're experiencing technical difficulties. Our team is working to restore service as quickly as possible.
              </p>
              <div className="flex items-center gap-2 text-sm">
                <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                <span className="text-gray-500 dark:text-gray-400">
                  Service temporarily unavailable
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>

      {/* Background Decoration */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-red-100 dark:bg-red-900/20 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-orange-100 dark:bg-orange-900/20 rounded-full blur-3xl"></div>
      </div>
    </div>
  );
}
