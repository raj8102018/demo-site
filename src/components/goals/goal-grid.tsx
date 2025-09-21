'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { CheckIcon, CalendarIcon, FlagIcon, ClockIcon } from '@heroicons/react/24/outline';
import { CheckIcon as CheckIconSolid } from '@heroicons/react/24/solid';
import { goalsApi, Goal } from '@/lib/api/goals';
import { StaggeredContainer, StaggeredItem } from '@/components/ui/advanced-skeletons';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';

interface GoalGridProps {
  selectedCategory: string;
  onGoalClick: (goal: Goal) => void;
}

export function GoalGrid({ selectedCategory, onGoalClick }: GoalGridProps) {
  const queryClient = useQueryClient();

  // Use React Query for goals data
  const { data: goals = [], isLoading: loading, error } = useQuery({
    queryKey: ['goals'],
    queryFn: () => goalsApi.getGoals(),
    staleTime: 1000 * 60 * 5, // 5 minutes
  });

  // Milestone toggle mutation
  const toggleMilestoneMutation = useMutation({
    mutationFn: (milestoneId: string) => goalsApi.toggleMilestone(milestoneId),
    onSuccess: () => {
      // Invalidate and refetch goals
      queryClient.invalidateQueries({ queryKey: ['goals'] });
    },
  });

  const filteredGoals = selectedCategory === 'all' 
    ? goals 
    : goals.filter(goal => goal.category === selectedCategory);

  const handleMilestoneToggle = async (milestoneId: string) => {
    toggleMilestoneMutation.mutate(milestoneId);
  };

  const calculateProgress = (milestones: any[]) => {
    const completed = milestones.filter(m => m.completed).length;
    return Math.round((completed / milestones.length) * 100);
  };

  const getColorClasses = (color: string) => {
    // All goal cards now use the dynamic accent color
    return 'accent-bg-50 accent-border-200 accent-text-700 dark:accent-bg-900/20 dark:accent-border-800 dark:accent-text-300';
  };

  const getProgressColor = (percentage: number) => {
    if (percentage >= 80) return 'accent-bg-600';
    if (percentage >= 60) return 'accent-bg-500';
    if (percentage >= 40) return 'accent-bg-400';
    if (percentage >= 20) return 'accent-bg-300';
    return 'accent-bg-200';
  };

  const getDaysRemaining = (targetDate: string | undefined) => {
    if (!targetDate) return 0;
    const today = new Date();
    const target = new Date(targetDate);
    const diffTime = target.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6 animate-pulse">
            <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded mb-4"></div>
            <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded mb-2"></div>
            <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-2/3 mb-4"></div>
            <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded mb-2"></div>
            <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-1/3"></div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
          Your Goals
        </h2>
        <div className="text-sm text-gray-500 dark:text-gray-400">
          {filteredGoals.length} goal{filteredGoals.length !== 1 ? 's' : ''}
        </div>
      </div>

      {filteredGoals.length === 0 ? (
        <div className="text-center py-12">
          <div className="text-gray-400 dark:text-gray-500 text-6xl mb-4">🎯</div>
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
            No goals found
          </h3>
          <p className="text-gray-500 dark:text-gray-400">
            {selectedCategory === 'all' 
              ? "Start by creating your first goal to see it here."
              : `No goals found in the ${selectedCategory} category.`
            }
          </p>
        </div>
      ) : (
        <StaggeredContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredGoals.map((goal, index) => (
            <StaggeredItem key={goal.id}>
              <motion.div
                className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 lg:hover:shadow-lg transition-all duration-200 cursor-pointer group"
                onClick={() => onGoalClick(goal)}
                whileTap={{ scale: 0.98 }}
              >
              <div className="p-6">
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className="text-2xl">{goal.icon}</div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-lg">{goal.title}</h3>
                      <p className="text-sm opacity-75 line-clamp-2">{goal.description}</p>
                    </div>
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="mb-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium">Progress</span>
                    <span className="text-sm font-bold">{goal.progress_percentage}%</span>
                  </div>
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
                    <div 
                      className={`h-3 rounded-full transition-all duration-500 ${getProgressColor(goal.progress_percentage)}`}
                      style={{ width: `${goal.progress_percentage}%` }}
                    />
                  </div>
                </div>

                {/* Milestones */}
                <div className="mb-4">
                  <div className="flex items-center space-x-2 mb-2">
                    <FlagIcon className="h-4 w-4" />
                    <span className="text-sm font-medium">Milestones</span>
                  </div>
                  <div className="space-y-1">
                    {goal.milestones?.slice(0, 3).map((milestone) => (
                      <div key={milestone.id} className="flex items-center space-x-2">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleMilestoneToggle(milestone.id);
                          }}
                          className={`p-2 lg:p-1 rounded-full transition-colors min-h-[32px] min-w-[32px] lg:min-h-0 lg:min-w-0 ${
                            milestone.completed
                              ? 'accent-bg text-white lg:hover:opacity-90'
                              : 'bg-gray-200 dark:bg-gray-700 text-gray-500 lg:hover:bg-gray-300 dark:lg:hover:bg-gray-600'
                          }`}
                        >
                          {milestone.completed ? (
                            <CheckIconSolid className="h-3 w-3" />
                          ) : (
                            <CheckIcon className="h-3 w-3" />
                          )}
                        </button>
                        <span className={`text-xs ${milestone.completed ? 'line-through opacity-60' : ''}`}>
                          {milestone.title}
                        </span>
                      </div>
                    ))}
                    {goal.milestones && goal.milestones.length > 3 && (
                      <div className="text-xs text-gray-500 dark:text-gray-400">
                        +{goal.milestones.length - 3} more milestones
                      </div>
                    )}
                  </div>
                </div>

                {/* Footer */}
                <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
                  <div className="flex items-center space-x-1">
                    <CalendarIcon className="h-3 w-3" />
                    <span>{getDaysRemaining(goal.target_date)} days left</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <ClockIcon className="h-3 w-3" />
                    <span className="capitalize">{goal.status}</span>
                  </div>
                </div>
              </div>
              </motion.div>
            </StaggeredItem>
          ))}
        </StaggeredContainer>
      )}
    </div>
  );
}
