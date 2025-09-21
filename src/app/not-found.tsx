'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { HomeIcon, ArrowLeftIcon, SearchIcon } from 'lucide-react';
import { Logo } from '@/components/ui/logo';

export default function NotFound() {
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

        {/* 404 Error */}
        <motion.div
          initial={{ scale: 0.8 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
          className="mb-6"
        >
          <h1 className="text-9xl font-bold text-emerald-600 dark:text-emerald-400 mb-4">
            404
          </h1>
          <div className="w-24 h-1 bg-emerald-600 dark:bg-emerald-400 mx-auto rounded-full"></div>
        </motion.div>

        {/* Error Message */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="mb-8"
        >
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
            Page Not Found
          </h2>
          <p className="text-gray-600 dark:text-gray-300 text-lg leading-relaxed">
            Oops! The page you're looking for seems to have wandered off into the digital void. 
            Don't worry, even the best productivity coaches sometimes lose their way.
          </p>
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Button asChild className="flex items-center gap-2">
            <Link href="/dashboard">
              <HomeIcon className="h-4 w-4" />
              Go to Dashboard
            </Link>
          </Button>
          
          <Button variant="outline" asChild className="flex items-center gap-2">
            <Link href="/">
              <ArrowLeftIcon className="h-4 w-4" />
              Back to Home
            </Link>
          </Button>
        </motion.div>

        {/* Helpful Links */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="mt-12 pt-8 border-t border-gray-200 dark:border-gray-700"
        >
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
            Looking for something specific?
          </p>
          <div className="flex flex-wrap justify-center gap-4 text-sm">
            <Link 
              href="/tasks" 
              className="text-emerald-600 dark:text-emerald-400 hover:underline"
            >
              Tasks
            </Link>
            <Link 
              href="/goals" 
              className="text-emerald-600 dark:text-emerald-400 hover:underline"
            >
              Goals
            </Link>
            <Link 
              href="/habits" 
              className="text-emerald-600 dark:text-emerald-400 hover:underline"
            >
              Habits
            </Link>
            <Link 
              href="/insights" 
              className="text-emerald-600 dark:text-emerald-400 hover:underline"
            >
              Insights
            </Link>
            <Link 
              href="/kaori" 
              className="text-emerald-600 dark:text-emerald-400 hover:underline"
            >
              Kaori Assistant
            </Link>
          </div>
        </motion.div>
      </motion.div>

      {/* Background Decoration */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-emerald-100 dark:bg-emerald-900/20 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-100 dark:bg-blue-900/20 rounded-full blur-3xl"></div>
      </div>
    </div>
  );
}
