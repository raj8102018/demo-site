'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { CheckIcon, FireIcon, CalendarIcon } from '@heroicons/react/24/outline';
import { CheckIcon as CheckIconSolid } from '@heroicons/react/24/solid';
import { habitsApi, Habit } from '@/lib/api/habits';
import { HabitCategory } from '@/lib/types/api';
import { StaggeredContainer, StaggeredItem } from '@/components/ui/advanced-skeletons';
import { useCompleteHabit } from '@/lib/api/hooks/use-habits';

// Habit interface is now imported from API

interface HabitGridProps {
  habits: Habit[];
  selectedCategory: string;
  onHabitClick: (habit: Habit) => void;
  isLoading?: boolean;
}

export function HabitGrid({ habits, selectedCategory, onHabitClick, isLoading }: HabitGridProps) {
  const completeHabitMutation = useCompleteHabit();

  const filteredHabits = selectedCategory === 'all' 
    ? habits 
    : habits.filter(habit => habit.category === selectedCategory);

  // Helper function to check if habit is completed today
  const isCompletedToday = (habit: Habit) => {
    const today = new Date().toISOString().split('T')[0];
    const completed = habit.completedToday || habit.last_completed === today;
    return completed;
  };

  const handleHabitComplete = async (habitId: string) => {
    const habit = habits.find(h => h.id === habitId);
    if (!habit) return;

    const today = new Date().toISOString().split('T')[0];
    const completedToday = habit.completedToday || habit.last_completed === today;
    const isDailyHabit = habit.frequency === 'daily';
    
    // For daily habits, only allow completion if not completed today
    // For other frequencies, always allow completion
    if (isDailyHabit && completedToday) {
      return; // Don't allow multiple completions for daily habits
    }

    // Create the completion object with the correct structure
    const completion = {
      habitId: habitId,
      completedAt: new Date().toISOString(),
      value: habit.target_count || 1,
      notes: undefined
    };


    // Use the mutation hook - this will automatically invalidate queries and refresh data
    completeHabitMutation.mutate(completion);
  };

  const getColorClasses = (color: string) => {
    // All habit cards now use the dynamic accent color
    return 'accent-bg-50 accent-border-200 accent-text-700 dark:accent-bg-900/20 dark:accent-border-800 dark:accent-text-300';
  };

  const getStreakColor = (streak: number) => {
    if (streak >= 30) return 'accent-text-600';
    if (streak >= 14) return 'accent-text-500';
    if (streak >= 7) return 'accent-text-400';
    return 'accent-text';
  };

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6 animate-pulse">
            <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded mb-4"></div>
            <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded mb-2"></div>
            <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-2/3"></div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-lg lg:text-xl font-semibold text-gray-900 dark:text-white">
          Your Habits
        </h2>
        <div className="text-xs lg:text-sm text-gray-500 dark:text-gray-400">
          {filteredHabits.length} habit{filteredHabits.length !== 1 ? 's' : ''}
        </div>
      </div>

      {filteredHabits.length === 0 ? (
        <div className="text-center py-8 lg:py-12">
          <div className="text-gray-400 dark:text-gray-500 text-4xl lg:text-6xl mb-4">🎯</div>
          <h3 className="text-base lg:text-lg font-medium text-gray-900 dark:text-white mb-2">
            No habits found
          </h3>
          <p className="text-sm lg:text-base text-gray-500 dark:text-gray-400">
            {selectedCategory === 'all' 
              ? "Start building your first habit to see it here."
              : `No habits found in the ${selectedCategory} category.`
            }
          </p>
        </div>
      ) : (
        <StaggeredContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredHabits.map((habit, index) => (
            <StaggeredItem key={habit.id}>
              <motion.div
                className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 lg:hover:shadow-lg transition-all duration-200 cursor-pointer group"
                onClick={() => onHabitClick(habit)}
                whileTap={{ scale: 0.98 }}
              >
              <div className="p-6">
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className="text-2xl">🎯</div>
                    <div>
                      <h3 className="font-semibold text-lg">{habit.name}</h3>
                      <p className="text-sm opacity-75">{habit.description}</p>
                    </div>
                  </div>
                  <motion.button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleHabitComplete(habit.id);
                    }}
                    disabled={habit.frequency === 'daily' && isCompletedToday(habit)}
                    className={`p-3 lg:p-2 rounded-full transition-colors min-h-[44px] min-w-[44px] lg:min-h-0 lg:min-w-0 ${
                      isCompletedToday(habit)
                        ? 'accent-bg text-white lg:hover:opacity-90'
                        : habit.frequency === 'daily' && isCompletedToday(habit)
                        ? 'bg-gray-100 dark:bg-gray-600 text-gray-400 cursor-not-allowed'
                        : 'bg-gray-200 dark:bg-gray-700 text-gray-500 lg:hover:bg-gray-300 dark:lg:hover:bg-gray-600'
                    }`}
                    whileTap={{ scale: 0.9 }}
                    transition={{ type: "spring", stiffness: 400, damping: 17 }}
                  >
                    <motion.div
                      animate={isCompletedToday(habit) ? { scale: [1, 1.2, 1] } : { scale: 1 }}
                      transition={{ duration: 0.3 }}
                    >
                      {isCompletedToday(habit) ? (
                        <CheckIconSolid className="h-5 w-5" />
                      ) : (
                        <CheckIcon className="h-5 w-5" />
                      )}
                    </motion.div>
                  </motion.button>
                </div>

                {/* Streak Counter */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-2">
                    <FireIcon className={`h-5 w-5 ${getStreakColor(habit.current_streak)}`} />
                    <span className={`font-bold text-lg ${getStreakColor(habit.current_streak)}`}>
                      {habit.current_streak}
                    </span>
                    <span className="text-sm opacity-75">day streak</span>
                  </div>
                  <div className="text-sm opacity-75">
                    {habit.target_count} items
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 mb-4">
                  <div 
                    className={`h-2 rounded-full transition-all duration-300 ${
                      isCompletedToday(habit) ? 'accent-bg' : 'bg-gray-300 dark:bg-gray-600'
                    }`}
                    style={{ width: `${isCompletedToday(habit) ? 100 : 0}%` }}
                  />
                </div>

                {/* Last Completed */}
                {habit.last_completed && (
                  <div className="flex items-center text-xs opacity-75">
                    <CalendarIcon className="h-4 w-4 mr-1" />
                    Last completed: {new Date(habit.last_completed).toLocaleDateString()}
                  </div>
                )}
              </div>
              </motion.div>
            </StaggeredItem>
          ))}
        </StaggeredContainer>
      )}
    </div>
  );
}
