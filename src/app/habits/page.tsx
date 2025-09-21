'use client';

import React, { useState, useEffect } from 'react';
import { OnboardingWrapper } from '@/components/onboarding/onboarding-wrapper';
import { Button } from '@/components/ui/button';
import { PlusIcon, ChartBarIcon, ArrowPathIcon } from '@heroicons/react/24/outline';
import { HabitsPageSkeleton } from '@/components/ui/advanced-skeletons';
import { habitsApi, Habit } from '@/lib/api/habits';
import dynamic from 'next/dynamic';

// Dynamic imports for modals
const HabitDetailModal = dynamic(() => import('@/components/habits/habit-detail-modal-clean').then(mod => ({ default: mod.HabitDetailModal })), {
  loading: () => <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"><div className="bg-white dark:bg-gray-800 rounded-lg p-6 animate-pulse"><div className="h-64 w-96"></div></div></div>,
  ssr: false
});

const HabitCreateForm = dynamic(() => import('@/components/habits/habit-create-form'), {
  loading: () => <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"><div className="bg-white dark:bg-gray-800 rounded-lg p-6 animate-pulse"><div className="h-64 w-96"></div></div></div>,
  ssr: false
});

// Import components directly
import { HabitGrid } from '@/components/habits/habit-grid-clean';
import { HabitFilters } from '@/components/habits/habit-filters';
import HabitSearchFilter from '@/components/habits/habit-search-filter';


export default function HabitsPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedHabitId, setSelectedHabitId] = useState<string | null>(null);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [editingHabitId, setEditingHabitId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [habits, setHabits] = useState<Habit[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [isFetching, setIsFetching] = useState(false);

  // Fetch habits data
  const fetchHabits = async (bypassCache: boolean = false) => {
    if (isFetching) {
      return;
    }
    
    try {
      setIsFetching(true);
      setIsLoading(true);
      
      const habitsData = await habitsApi.getHabits(bypassCache);
      setHabits(habitsData);
    } catch (error) {
      console.error('Error fetching habits:', error);
      setHabits([]);
    } finally {
      setIsLoading(false);
      setIsFetching(false);
    }
  };

  // Complete habit with optimistic update
  const handleCompleteHabit = async (habitId: string, habit: Habit) => {
    const completedAt = new Date().toISOString();
    
    // Optimistic update
    setHabits(prevHabits => 
      prevHabits.map(h => 
        h.id === habitId 
          ? { 
              ...h, 
              total_completions: h.total_completions + 1,
              current_streak: h.current_streak + 1,
              last_completed: completedAt,
              completedToday: true // Add this flag for UI
            }
          : h
      )
    );

    try {
      // API call
      await habitsApi.completeHabit({
        habitId,
        completedAt,
        notes: '',
        value: habit.target_count || 1
      });
      
    } catch (error) {
      console.error('Error completing habit:', error);
      // Rollback optimistic update on error
      setHabits(prevHabits => 
        prevHabits.map(h => 
          h.id === habitId 
            ? { 
                ...h, 
                total_completions: h.total_completions - 1,
                current_streak: h.current_streak - 1,
                last_completed: h.last_completed,
                completedToday: false
              }
            : h
        )
      );
      alert('Failed to complete habit. Please try again.');
    }
  };

  // CRUD Handlers
  const handleEditHabit = (habitId: string) => {
    setEditingHabitId(habitId);
  };

  const handleDeleteHabit = async (habitId: string) => {
    if (window.confirm('Are you sure you want to delete this habit? This action cannot be undone.')) {
      try {
        // Optimistic update
        setHabits(prevHabits => prevHabits.filter(h => h.id !== habitId));
        
        await habitsApi.deleteHabit(habitId);
        
        // Refresh data to ensure consistency
        await fetchHabits();
      } catch (error) {
        console.error('Error deleting habit:', error);
        // Rollback optimistic update
        await fetchHabits();
        alert('Failed to delete habit. Please try again.');
      }
    }
  };

  const handleToggleActive = async (habitId: string, isActive: boolean) => {
    try {
      // Optimistic update
      setHabits(prevHabits => 
        prevHabits.map(h => 
          h.id === habitId 
            ? { ...h, is_active: isActive }
            : h
        )
      );
      
      await habitsApi.updateHabit(habitId, { is_active: isActive });
      
      // Refresh data to ensure consistency
      await fetchHabits();
    } catch (error) {
      console.error('Error updating habit:', error);
      // Rollback optimistic update
      await fetchHabits();
      alert('Failed to update habit. Please try again.');
    }
  };

  const handleCloseModal = () => {
    setSelectedHabitId(null);
    setShowCreateForm(false);
    setEditingHabitId(null);
  };

  const handleHabitCreated = async () => {
    await fetchHabits(true); // Refresh habits list with bypass cache
    setShowCreateForm(false); // Then close modal
  };

  const handleHabitUpdated = async () => {
    await fetchHabits(true); // Refresh habits list with bypass cache
    setEditingHabitId(null); // Then close modal
  };

  const handleHabitClick = (habitId: string) => {
    setSelectedHabitId(habitId);
  };

  // Filter habits based on category and search
  const filteredHabits = habits.filter(habit => {
    const matchesCategory = selectedCategory === 'all' || habit.category === selectedCategory;
    const matchesSearch = !searchQuery ||
      habit.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (habit.description && habit.description.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  // Calculate statistics from real data
  const stats = {
    total: habits.length,
    active: habits.filter(h => h.is_active).length,
    completedToday: habits.filter(h => {
      if (!h.last_completed) return false;
      const today = new Date().toISOString().split('T')[0];
      return h.last_completed.split('T')[0] === today;
    }).length,
    totalStreaks: habits.reduce((sum, h) => sum + h.current_streak, 0),
    // Additional real-time metrics
    activeStreaks: habits.filter(h => h.is_active && h.current_streak > 0).length,
    bestStreak: habits.length > 0 ? Math.max(...habits.map(h => h.current_streak)) : 0,
    averageCompletionRate: habits.length > 0 
      ? Math.round(habits.reduce((sum, h) => sum + (h.total_completions / Math.max(h.current_streak, 1)), 0) / habits.length * 100)
      : 0
  };

  // Initial data fetch
  useEffect(() => {
    fetchHabits();
  }, []);

  if (isLoading) {
    return (
      <OnboardingWrapper>
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
          <HabitsPageSkeleton />
        </div>
      </OnboardingWrapper>
    );
  }

  return (
    <OnboardingWrapper>
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        {/* Header */}
        <div className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700">
          <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-8">
            <div className="py-3 sm:py-4 lg:py-6">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4">
                <div>
                  <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white flex items-center">
                    <ChartBarIcon className="h-5 w-5 sm:h-6 sm:w-6 lg:h-8 lg:w-8 mr-2 lg:mr-3 text-blue-600 dark:text-blue-400" />
                    Habits
                  </h1>
                  <p className="mt-1 sm:mt-2 text-xs sm:text-sm lg:text-base text-gray-600 dark:text-gray-400">
                    Build consistent habits and track your progress
                  </p>
                </div>
                <div className="flex items-center space-x-2 sm:space-x-3">
                  <Button
                    onClick={() => fetchHabits()}
                    variant="outline"
                    size="sm"
                    className="min-h-[40px] sm:min-h-[44px] px-3 sm:px-4"
                  >
                    <ArrowPathIcon className="h-4 w-4 mr-1 sm:mr-2" />
                    <span className="hidden sm:inline">Refresh</span>
                    <span className="sm:hidden">↻</span>
                  </Button>
                  <Button
                    onClick={() => setShowCreateForm(true)}
                    className="bg-blue-600 hover:bg-blue-700 text-white min-h-[40px] sm:min-h-[44px] px-3 sm:px-4"
                  >
                    <PlusIcon className="h-4 w-4 mr-1 sm:mr-2" />
                    <span className="hidden sm:inline">New Habit</span>
                    <span className="sm:hidden">New</span>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-8 py-3 sm:py-4 lg:py-8">
          <div className="space-y-4 sm:space-y-6">
            {/* Search Bar */}
            <div className="w-full">
              <HabitSearchFilter
                searchQuery={searchQuery}
                onSearchChange={setSearchQuery}
              />
            </div>

            {/* Stats - Mobile Optimized */}
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              <div className="bg-white dark:bg-gray-800 rounded-lg sm:rounded-xl p-4 sm:p-6 border border-blue-200 dark:border-blue-800 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-center space-x-3">
                  <div className="h-8 w-8 sm:h-10 sm:w-10 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center">
                    <ChartBarIcon className="h-4 w-4 sm:h-5 sm:w-5 text-blue-500" />
                  </div>
                  <div className="flex-1">
                    <p className="text-xs sm:text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">Total Habits</p>
                    <p className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">{stats.total}</p>
                  </div>
                </div>
              </div>
              
              <div className="bg-white dark:bg-gray-800 rounded-lg sm:rounded-xl p-4 sm:p-6 border border-emerald-200 dark:border-emerald-800 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-center space-x-3">
                  <div className="h-8 w-8 sm:h-10 sm:w-10 bg-emerald-100 dark:bg-emerald-900 rounded-full flex items-center justify-center">
                    <span className="text-emerald-500 font-bold text-sm sm:text-base">✓</span>
                  </div>
                  <div className="flex-1">
                    <p className="text-xs sm:text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">Active</p>
                    <p className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">{stats.active}</p>
                  </div>
                </div>
              </div>
              
              <div className="bg-white dark:bg-gray-800 rounded-lg sm:rounded-xl p-4 sm:p-6 border border-purple-200 dark:border-purple-800 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-center space-x-3">
                  <div className="h-8 w-8 sm:h-10 sm:w-10 bg-purple-100 dark:bg-purple-900 rounded-full flex items-center justify-center">
                    <span className="text-purple-500 font-bold text-sm sm:text-base">🔥</span>
                  </div>
                  <div className="flex-1">
                    <p className="text-xs sm:text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">Completed Today</p>
                    <p className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">{stats.completedToday}</p>
                  </div>
                </div>
              </div>
              
              <div className="bg-white dark:bg-gray-800 rounded-lg sm:rounded-xl p-4 sm:p-6 border border-orange-200 dark:border-orange-800 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-center space-x-3">
                  <div className="h-8 w-8 sm:h-10 sm:w-10 bg-orange-100 dark:bg-orange-900 rounded-full flex items-center justify-center">
                    <span className="text-orange-500 font-bold text-sm sm:text-base">⭐</span>
                  </div>
                  <div className="flex-1">
                    <p className="text-xs sm:text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">Best Streak</p>
                    <p className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">{stats.bestStreak}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Category Filters */}
            <div className="w-full">
              <HabitFilters
                selectedCategory={selectedCategory}
                onCategoryChange={setSelectedCategory}
                activeFilters={{}}
                onFiltersChange={() => {}}
              />
            </div>

            {/* Habits Grid */}
            <HabitGrid
              habits={filteredHabits}
              selectedCategory={selectedCategory}
              onHabitClick={handleHabitClick}
              onEditHabit={handleEditHabit}
              onDeleteHabit={handleDeleteHabit}
              onToggleActive={handleToggleActive}
              onCompleteHabit={handleCompleteHabit}
              isLoading={isLoading}
            />

            {/* Empty State */}
            {filteredHabits.length === 0 && !isLoading && (
              <div className="text-center py-12">
                <div className="mx-auto h-24 w-24 text-gray-400 dark:text-gray-600 mb-4">
                  <ChartBarIcon className="h-full w-full" />
                </div>
                <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
                  {habits.length === 0 ? 'No habits yet' : 'No habits match your filters'}
                </h3>
                <p className="text-gray-500 dark:text-gray-400 mb-6">
                  {habits.length === 0 
                    ? 'Create your first habit to start building consistency'
                    : 'Try adjusting your filters or search terms'
                  }
                </p>
                {habits.length === 0 && (
                  <Button
                    onClick={() => setShowCreateForm(true)}
                    className="bg-blue-600 hover:bg-blue-700 text-white"
                  >
                    <PlusIcon className="h-4 w-4 mr-2" />
                    Create Your First Habit
                  </Button>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Habit Detail Modal */}
        {selectedHabitId && (
          <HabitDetailModal
            habitId={selectedHabitId}
            onClose={handleCloseModal}
          />
        )}

        {/* Habit Create Form Modal */}
        {showCreateForm && (
          <HabitCreateForm
            onClose={handleCloseModal}
            onSuccess={handleHabitCreated}
          />
        )}

        {/* Habit Edit Form Modal */}
        {editingHabitId && (
          <HabitCreateForm
            habitId={editingHabitId}
            onClose={handleCloseModal}
            onSuccess={handleHabitUpdated}
          />
        )}
      </div>
    </OnboardingWrapper>
  );
}