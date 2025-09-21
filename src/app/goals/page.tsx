'use client';

import { useState, useEffect } from 'react';
import { OnboardingWrapper } from '@/components/onboarding/onboarding-wrapper';
import { GoalGrid } from '@/components/goals/goal-grid';
import { GoalFilters } from '@/components/goals/goal-filters';
import { GoalMetricCards } from '@/components/goals/goal-metric-cards';
import { goalsApi, Goal } from '@/lib/api/goals';
import { useQuery } from '@tanstack/react-query';
import dynamic from 'next/dynamic';

const GoalDetailModal = dynamic(() => import('@/components/goals/goal-detail-modal').then(mod => ({ default: mod.GoalDetailModal })), {
  loading: () => <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"><div className="bg-white dark:bg-gray-800 rounded-lg p-6 animate-pulse"><div className="h-64 w-96"></div></div></div>,
  ssr: false
});
import { Button } from '@/components/ui/button';
import { PlusIcon, FlagIcon } from '@heroicons/react/24/outline';
import { GoalsPageSkeleton } from '@/components/ui/advanced-skeletons';

export default function GoalsPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedGoal, setSelectedGoal] = useState<any>(null);
  const [showCreateModal, setShowCreateModal] = useState(false);

  // Fetch goals data using React Query
  const { data: goals = [], isLoading: isLoadingGoals, error } = useQuery({
    queryKey: ['goals'],
    queryFn: () => goalsApi.getGoals(),
    staleTime: 1000 * 60 * 5, // 5 minutes
  });

  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category);
  };

  const handleGoalClick = (goal: any) => {
    setSelectedGoal(goal);
  };

  const handleCloseModal = () => {
    setSelectedGoal(null);
    setShowCreateModal(false);
  };

  const handleCreateGoal = () => {
    setShowCreateModal(true);
  };

  if (isLoadingGoals) {
    return (
      <OnboardingWrapper>
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
          <GoalsPageSkeleton />
        </div>
      </OnboardingWrapper>
    );
  }

  return (
    <OnboardingWrapper>
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
          {/* Header */}
          <div className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="py-4 lg:py-6">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <div>
                    <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white flex items-center">
                      <FlagIcon className="h-6 w-6 lg:h-8 lg:w-8 mr-2 lg:mr-3 accent-text-600 dark:accent-text-400" />
                      Goals
                    </h1>
                    <p className="mt-2 text-sm lg:text-base text-gray-600 dark:text-gray-400">
                      Turn your dreams into actionable plans
                    </p>
                  </div>
                  <Button
                    onClick={handleCreateGoal}
                    className="accent-bg-600 hover:accent-bg-700 text-white min-h-[44px] px-4"
                  >
                    <PlusIcon className="h-5 w-5 mr-2" />
                    <span className="hidden sm:inline">New Goal</span>
                    <span className="sm:hidden">New</span>
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 lg:py-8">
            {/* Goal Metrics */}
            <div className="mb-6 lg:mb-8">
              <GoalMetricCards goals={goals} loading={isLoadingGoals} />
            </div>

            {/* Filters */}
            <div className="mb-6 lg:mb-8">
              <GoalFilters
                selectedCategory={selectedCategory}
                onCategoryChange={handleCategoryChange}
              />
            </div>

            {/* Goal Grid */}
            <div className="mb-6 lg:mb-8">
              <GoalGrid
                selectedCategory={selectedCategory}
                onGoalClick={handleGoalClick}
              />
            </div>
          </div>

          {/* Goal Detail Modal */}
          {(selectedGoal || showCreateModal) && (
            <GoalDetailModal
              goal={selectedGoal}
              isCreating={showCreateModal}
              onClose={handleCloseModal}
            />
          )}
        </div>
      </OnboardingWrapper>
  );
}
