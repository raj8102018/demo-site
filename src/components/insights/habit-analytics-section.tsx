'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ChartBarIcon, ArrowTrendingUpIcon, CalendarDaysIcon, TrophyIcon, ExclamationTriangleIcon } from '@heroicons/react/24/outline';
import { useHabitAnalytics } from '@/lib/api/hooks/use-habits';

export function HabitAnalyticsSection() {
  const { data: analytics, isLoading, error } = useHabitAnalytics();

  if (isLoading) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
        <div className="animate-pulse">
          <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded w-1/3 mb-4"></div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="h-20 bg-gray-200 dark:bg-gray-700 rounded"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
        <div className="text-center text-gray-500 dark:text-gray-400">
          <ChartBarIcon className="h-12 w-12 mx-auto mb-2 opacity-50" />
          <p>Failed to load habit analytics</p>
        </div>
      </div>
    );
  }

  if (!analytics) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
        <div className="text-center text-gray-500 dark:text-gray-400">
          <ChartBarIcon className="h-12 w-12 mx-auto mb-2 opacity-50" />
          <p>No habit analytics data available</p>
        </div>
      </div>
    );
  }

  const {
    total_habits = 0,
    active_habits = 0,
    completion_rate = 0,
    best_performing_habit = null,
    needs_attention_habits = [],
    streak_insights = {},
    weekly_trends = {},
    monthly_trends = {}
  } = analytics;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center space-x-3 mb-6">
        <ChartBarIcon className="h-6 w-6 text-blue-600 dark:text-blue-400" />
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
          Habit Analytics
        </h2>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-4"
        >
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <ChartBarIcon className="h-8 w-8 text-blue-600 dark:text-blue-400" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Total Habits</p>
              <p className="text-2xl font-semibold text-gray-900 dark:text-white">{total_habits}</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-4"
        >
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <ArrowTrendingUpIcon className="h-8 w-8 text-green-600 dark:text-green-400" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Active Habits</p>
              <p className="text-2xl font-semibold text-gray-900 dark:text-white">{active_habits}</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-4"
        >
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <CalendarDaysIcon className="h-8 w-8 text-purple-600 dark:text-purple-400" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Completion Rate</p>
              <p className="text-2xl font-semibold text-gray-900 dark:text-white">{completion_rate.toFixed(1)}%</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-4"
        >
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <TrophyIcon className="h-8 w-8 text-yellow-600 dark:text-yellow-400" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Best Streak</p>
              <p className="text-2xl font-semibold text-gray-900 dark:text-white">
                {streak_insights?.longest_streak || 0}
              </p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Best Performing Habit */}
      {best_performing_habit && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6"
        >
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
            <TrophyIcon className="h-5 w-5 text-yellow-600 dark:text-yellow-400 mr-2" />
            🏆 Best Performing Habit
          </h3>
          <div className="flex items-center space-x-4">
            <div className="flex-shrink-0">
              <div className="w-12 h-12 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center">
                <span className="text-green-600 dark:text-green-400 font-semibold">
                  {best_performing_habit.name?.charAt(0) || 'H'}
                </span>
              </div>
            </div>
            <div className="flex-1">
              <h4 className="text-lg font-medium text-gray-900 dark:text-white">
                {best_performing_habit.name}
              </h4>
              <p className="text-gray-600 dark:text-gray-400">
                {best_performing_habit.category} • {best_performing_habit.current_streak} day streak
              </p>
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-500 dark:text-gray-400">Completion Rate</p>
              <p className="text-lg font-semibold text-green-600 dark:text-green-400">
                {best_performing_habit.completion_rate?.toFixed(1) || 0}%
              </p>
            </div>
          </div>
        </motion.div>
      )}

      {/* Needs Attention */}
      {needs_attention_habits && needs_attention_habits.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6"
        >
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
            <ExclamationTriangleIcon className="h-5 w-5 text-yellow-600 dark:text-yellow-400 mr-2" />
            ⚠️ Habits Needing Attention
          </h3>
          <div className="space-y-3">
            {needs_attention_habits.slice(0, 3).map((habit: any, index: number) => (
              <div key={habit.id || index} className="flex items-center space-x-4 p-3 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                <div className="flex-shrink-0">
                  <div className="w-10 h-10 bg-yellow-100 dark:bg-yellow-900 rounded-lg flex items-center justify-center">
                    <span className="text-yellow-600 dark:text-yellow-400 font-semibold">
                      {habit.name?.charAt(0) || 'H'}
                    </span>
                  </div>
                </div>
                <div className="flex-1">
                  <h4 className="font-medium text-gray-900 dark:text-white">
                    {habit.name}
                  </h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {habit.category} • Last completed: {habit.last_completed ? 
                      new Date(habit.last_completed).toLocaleDateString() : 'Never'
                    }
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-gray-500 dark:text-gray-400">Streak</p>
                  <p className="text-sm font-semibold text-yellow-600 dark:text-yellow-400">
                    {habit.current_streak || 0} days
                  </p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      )}

    </div>
  );
}
