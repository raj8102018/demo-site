'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { XMarkIcon, CheckIcon, FireIcon, ClockIcon } from '@heroicons/react/24/outline';
import { CheckIcon as CheckIconSolid } from '@heroicons/react/24/solid';
import { Button } from '@/components/ui/button';
import { useQuery } from '@tanstack/react-query';
import { habitsApi } from '@/lib/api/habits';
import { useCompleteHabit } from '@/lib/api/hooks/use-habits';

interface HabitDetailModalProps {
  habitId: string;
  onClose: () => void;
}

export function HabitDetailModal({ habitId, onClose }: HabitDetailModalProps) {
  const [isCompleting, setIsCompleting] = useState(false);
  const completeHabitMutation = useCompleteHabit();

  // Fetch habit data
  const { data: habit, isLoading } = useQuery({
    queryKey: ['habit', habitId],
    queryFn: () => habitsApi.getHabit(habitId),
    enabled: !!habitId,
  });

  const handleCompleteHabit = async () => {
    if (!habit) return;
    
    setIsCompleting(true);
    const completion = {
      habitId: habit.id,
      completedAt: new Date().toISOString(),
      value: habit.target_count || 1,
      notes: undefined
    };

    completeHabitMutation.mutate(completion, {
      onSettled: () => {
        setIsCompleting(false);
      }
    });
  };

  const isCompletedToday = (habit: any) => {
    if (!habit?.last_completed) return false;
    const today = new Date().toISOString().split('T')[0];
    return habit.last_completed.startsWith(today);
  };

  const getStreakColor = (streak: number) => {
    if (streak >= 30) return 'text-red-600';
    if (streak >= 14) return 'text-orange-600';
    if (streak >= 7) return 'text-yellow-600';
    return 'text-gray-600';
  };

  if (isLoading) {
    return (
      <AnimatePresence>
        <motion.div
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="bg-white dark:bg-gray-800 rounded-lg p-6 max-w-md w-full mx-4"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
          >
            <div className="animate-pulse">
              <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded mb-4"></div>
              <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded mb-2"></div>
              <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded mb-4"></div>
              <div className="h-10 bg-gray-200 dark:bg-gray-700 rounded"></div>
            </div>
          </motion.div>
        </motion.div>
      </AnimatePresence>
    );
  }

  if (!habit) {
    return null;
  }

  const completedToday = isCompletedToday(habit);

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        <motion.div
          className="bg-white dark:bg-gray-800 rounded-lg p-6 max-w-md w-full mx-4"
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-start justify-between mb-6">
            <div className="flex-1">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                {habit.name}
              </h2>
              {habit.description && (
                <p className="text-gray-600 dark:text-gray-400">
                  {habit.description}
                </p>
              )}
            </div>
            <button
              onClick={onClose}
              className="ml-4 p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
            >
              <XMarkIcon className="h-5 w-5" />
            </button>
          </div>

          {/* Stats */}
          <div className="space-y-4 mb-6">
            {/* Current Streak */}
            <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
              <div className="flex items-center space-x-2">
                <FireIcon className="h-5 w-5 text-orange-500" />
                <span className="font-medium text-gray-900 dark:text-white">
                  Current Streak
                </span>
              </div>
              <span className={`text-lg font-bold ${getStreakColor(habit.current_streak)}`}>
                {habit.current_streak} days
              </span>
            </div>

            {/* Longest Streak */}
            <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
              <div className="flex items-center space-x-2">
                <FireIcon className="h-5 w-5 text-red-500" />
                <span className="font-medium text-gray-900 dark:text-white">
                  Longest Streak
                </span>
              </div>
              <span className="text-lg font-bold text-gray-900 dark:text-white">
                {habit.longest_streak} days
              </span>
            </div>

            {/* Total Completions */}
            <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
              <div className="flex items-center space-x-2">
                <CheckIcon className="h-5 w-5 text-emerald-500" />
                <span className="font-medium text-gray-900 dark:text-white">
                  Total Completions
                </span>
              </div>
              <span className="text-lg font-bold text-gray-900 dark:text-white">
                {habit.total_completions}
              </span>
            </div>

            {/* Frequency */}
            <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
              <div className="flex items-center space-x-2">
                <ClockIcon className="h-5 w-5 text-blue-500" />
                <span className="font-medium text-gray-900 dark:text-white">
                  Frequency
                </span>
              </div>
              <span className="text-lg font-bold text-gray-900 dark:text-white capitalize">
                {habit.frequency}
              </span>
            </div>
          </div>

          {/* Completion Status */}
          {completedToday ? (
            <div className="p-4 bg-emerald-50 dark:bg-emerald-900/20 rounded-lg mb-6">
              <div className="flex items-center space-x-2">
                <CheckIconSolid className="h-5 w-5 text-emerald-600" />
                <span className="font-medium text-emerald-700 dark:text-emerald-300">
                  Completed today! Great job! 🎉
                </span>
              </div>
            </div>
          ) : (
            <div className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg mb-6">
              <div className="flex items-center space-x-2">
                <CheckIcon className="h-5 w-5 text-gray-500" />
                <span className="font-medium text-gray-700 dark:text-gray-300">
                  Not completed today
                </span>
              </div>
            </div>
          )}

          {/* Complete Button */}
          <Button
            onClick={handleCompleteHabit}
            disabled={completedToday || isCompleting || completeHabitMutation.isPending}
            className={`w-full ${
              completedToday
                ? 'bg-emerald-100 text-emerald-600 hover:bg-emerald-100 dark:bg-emerald-900/20 dark:text-emerald-400'
                : 'bg-emerald-600 hover:bg-emerald-700 text-white'
            }`}
          >
            {completedToday ? (
              <>
                <CheckIconSolid className="h-4 w-4 mr-2" />
                Already Completed Today
              </>
            ) : isCompleting || completeHabitMutation.isPending ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                Completing...
              </>
            ) : (
              <>
                <CheckIcon className="h-4 w-4 mr-2" />
                Mark as Complete
              </>
            )}
          </Button>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
