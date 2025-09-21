'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  CheckIcon, 
  ClockIcon, 
  FireIcon, 
  TrashIcon, 
  PencilIcon, 
  EllipsisVerticalIcon,
  PlayIcon,
  PauseIcon
} from '@heroicons/react/24/outline';
import { CheckIcon as CheckIconSolid } from '@heroicons/react/24/solid';
import { habitsApi, Habit } from '@/lib/api/habits';
import { HabitCategory } from '@/lib/types/api';
import { StaggeredContainer, StaggeredItem } from '@/components/ui/advanced-skeletons';
// Removed React Query hooks - using direct state management
import { Button } from '@/components/ui/button';

interface HabitGridProps {
  habits: Habit[];
  selectedCategory: string;
  onHabitClick: (habitId: string) => void;
  onEditHabit?: (habitId: string) => void;
  onDeleteHabit?: (habitId: string) => void;
  onToggleActive?: (habitId: string, isActive: boolean) => void;
  onCompleteHabit?: (habitId: string, habit: Habit) => void;
  isLoading: boolean;
}

export function HabitGrid({ 
  habits, 
  selectedCategory, 
  onHabitClick, 
  onEditHabit, 
  onDeleteHabit, 
  onToggleActive, 
  onCompleteHabit,
  isLoading 
}: HabitGridProps) {
  const [openDropdowns, setOpenDropdowns] = useState<Set<string>>(new Set());

  const toggleDropdown = (habitId: string) => {
    setOpenDropdowns(prev => {
      const newSet = new Set(prev);
      if (newSet.has(habitId)) {
        newSet.delete(habitId);
      } else {
        newSet.add(habitId);
      }
      return newSet;
    });
  };

  const closeDropdown = (habitId: string) => {
    setOpenDropdowns(prev => {
      const newSet = new Set(prev);
      newSet.delete(habitId);
      return newSet;
    });
  };

  const handleCompleteHabit = async (habitId: string, habit: Habit) => {
    if (onCompleteHabit) {
      onCompleteHabit(habitId, habit);
    }
  };

  const getColorClasses = (color: string) => {
    return 'accent-bg-50 accent-border-200 accent-text-700 dark:accent-bg-900/20 dark:accent-border-800 dark:accent-text-300';
  };

  const getStreakColor = (streak: number) => {
    if (streak >= 30) return 'text-red-600';
    if (streak >= 14) return 'text-orange-600';
    if (streak >= 7) return 'text-yellow-600';
    return 'text-gray-600';
  };

  const getFrequencyIcon = (frequency: string) => {
    switch (frequency) {
      case 'daily':
        return <ClockIcon className="h-4 w-4" />;
      case 'weekly':
        return <ClockIcon className="h-4 w-4" />;
      case 'monthly':
        return <ClockIcon className="h-4 w-4" />;
      default:
        return <ClockIcon className="h-4 w-4" />;
    }
  };

  const isCompletedToday = (habit: Habit) => {
    if (!habit.last_completed) return false;
    const today = new Date().toISOString().split('T')[0];
    return habit.last_completed.startsWith(today);
  };

  if (isLoading) {
    return (
      <StaggeredContainer>
        {Array.from({ length: 6 }).map((_, index) => (
          <StaggeredItem key={index}>
            <div className="bg-white dark:bg-gray-800 rounded-lg p-6 border border-gray-200 dark:border-gray-700 animate-pulse">
              <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded mb-3"></div>
              <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded mb-2"></div>
              <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-2/3"></div>
            </div>
          </StaggeredItem>
        ))}
      </StaggeredContainer>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4 lg:gap-6">
      {habits.map((habit, index) => {
        const completedToday = isCompletedToday(habit);
        const isDropdownOpen = openDropdowns.has(habit.id);

        return (
          <motion.div
            key={habit.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="group relative bg-white dark:bg-gray-800 rounded-lg sm:rounded-xl border border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600 transition-all duration-200 hover:shadow-lg hover:shadow-gray-200/50 dark:hover:shadow-gray-900/50"
          >
            {/* Card Header */}
            <div className="p-4 sm:p-6 pb-3 sm:pb-4">
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1 min-w-0">
                  <h3 className="text-base sm:text-lg font-semibold text-gray-900 dark:text-white mb-1 truncate">
                    {habit.name}
                  </h3>
                  {habit.description && (
                    <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 line-clamp-2">
                      {habit.description}
                    </p>
                  )}
                </div>
                
                {/* Actions Dropdown */}
                <div className="relative ml-2">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleDropdown(habit.id);
                    }}
                    className="p-1 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors opacity-0 group-hover:opacity-100"
                  >
                    <EllipsisVerticalIcon className="h-5 w-5 text-gray-500" />
                  </button>
                  
                  {isDropdownOpen && (
                    <div className="absolute right-0 top-8 z-10 w-48 bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 py-1">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onEditHabit?.(habit.id);
                          closeDropdown(habit.id);
                        }}
                        className="w-full px-4 py-2 text-left text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 flex items-center space-x-2"
                      >
                        <PencilIcon className="h-4 w-4" />
                        <span>Edit</span>
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onToggleActive?.(habit.id, !habit.is_active);
                          closeDropdown(habit.id);
                        }}
                        className="w-full px-4 py-2 text-left text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 flex items-center space-x-2"
                      >
                        {habit.is_active ? (
                          <>
                            <PauseIcon className="h-4 w-4" />
                            <span>Pause</span>
                          </>
                        ) : (
                          <>
                            <PlayIcon className="h-4 w-4" />
                            <span>Activate</span>
                          </>
                        )}
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onDeleteHabit?.(habit.id);
                          closeDropdown(habit.id);
                        }}
                        className="w-full px-4 py-2 text-left text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 flex items-center space-x-2"
                      >
                        <TrashIcon className="h-4 w-4" />
                        <span>Delete</span>
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {/* Category Badge */}
              <div className="flex items-center space-x-2 mb-4">
                <span className="text-lg">{habit.icon}</span>
                <span className="px-2 py-1 text-xs font-medium bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-full capitalize">
                  {habit.category}
                </span>
                <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                  habit.is_active 
                    ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400' 
                    : 'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-400'
                }`}>
                  {habit.is_active ? 'Active' : 'Paused'}
                </span>
              </div>
            </div>

            {/* Card Body */}
            <div className="px-4 sm:px-6 pb-3 sm:pb-4">
              {/* Stats Grid */}
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div className="text-center">
                  <div className="flex items-center justify-center space-x-1 mb-1">
                    <FireIcon className="h-4 w-4 text-orange-500" />
                    <span className="text-xs text-gray-600 dark:text-gray-400">Streak</span>
                  </div>
                  <div className={`text-lg font-bold ${getStreakColor(habit.current_streak)}`}>
                    {habit.current_streak}
                  </div>
                </div>
                <div className="text-center">
                  <div className="flex items-center justify-center space-x-1 mb-1">
                    <CheckIcon className="h-4 w-4 text-emerald-500" />
                    <span className="text-xs text-gray-600 dark:text-gray-400">Total</span>
                  </div>
                  <div className="text-lg font-bold text-gray-900 dark:text-white">
                    {habit.total_completions}
                  </div>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="mb-4">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs text-gray-600 dark:text-gray-400">Progress</span>
                  <span className="text-xs text-gray-600 dark:text-gray-400">
                    {Math.round((habit.total_completions / Math.max(habit.current_streak, 1)) * 100)}%
                  </span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                  <div
                    className="bg-gradient-to-r from-emerald-500 to-emerald-600 h-2 rounded-full transition-all duration-300"
                    style={{
                      width: `${Math.min((habit.total_completions / Math.max(habit.current_streak, 1)) * 100, 100)}%`
                    }}
                  />
                </div>
              </div>
            </div>

            {/* Card Footer */}
            <div className="px-4 sm:px-6 py-3 sm:py-4 border-t border-gray-200 dark:border-gray-700">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  {getFrequencyIcon(habit.frequency)}
                  <span className="text-sm text-gray-600 dark:text-gray-400 capitalize">
                    {habit.frequency}
                  </span>
                </div>
                
                {/* Complete Button */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleCompleteHabit(habit.id, habit);
                  }}
                  disabled={completedToday}
                  className={`px-4 py-2 rounded-lg font-medium text-sm transition-all duration-200 ${
                    completedToday
                      ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400 cursor-not-allowed'
                      : 'bg-emerald-600 hover:bg-emerald-700 text-white hover:shadow-md'
                  }`}
                >
                  {completedToday ? (
                    <div className="flex items-center space-x-1">
                      <CheckIconSolid className="h-4 w-4" />
                      <span>Done</span>
                    </div>
                  ) : (
                    <div className="flex items-center space-x-1">
                      <CheckIcon className="h-4 w-4" />
                      <span>Complete</span>
                    </div>
                  )}
                </button>
              </div>
            </div>

            {/* Completion Status Overlay */}
            {completedToday && (
              <div className="absolute top-2 right-2">
                <div className="bg-emerald-500 text-white rounded-full p-1">
                  <CheckIconSolid className="h-4 w-4" />
                </div>
              </div>
            )}
          </motion.div>
        );
      })}
    </div>
  );
}
