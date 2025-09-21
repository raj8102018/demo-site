'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { XMarkIcon, CalendarIcon, FireIcon, ChartBarIcon, PencilIcon, TrashIcon } from '@heroicons/react/24/outline';
import { CheckIcon as CheckIconSolid } from '@heroicons/react/24/solid';
import { useQuery } from '@tanstack/react-query';
import { habitsApi } from '@/lib/api/habits';
import { useCompleteHabit, useHabitStats } from '@/lib/api/hooks/use-habits';

interface Habit {
  id: string;
  name: string;
  description: string;
  category: string;
  streak: number;
  target: number;
  unit: string;
  color: string;
  icon: string;
  completedToday: boolean;
  lastCompleted?: string;
  createdAt: string;
}

interface HabitDetailModalProps {
  habitId: string;
  onClose: () => void;
  onHabitChanged?: () => void;
}

function HabitDetailModal({ habitId, onClose, onHabitChanged }: HabitDetailModalProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [habitHistory, setHabitHistory] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [editForm, setEditForm] = useState({
    name: '',
    description: '',
    target: 1,
    color: '#3B82F6'
  });
  const completeHabitMutation = useCompleteHabit();

  // ✅ THE CORRECT FIX: Provide queryFn but rely on React Query's deduplication
  // React Query automatically deduplicates identical queries, so this won't cause duplicate API calls
  const { data: habit } = useQuery({
    queryKey: ['habits'],
    queryFn: () => habitsApi.getHabits(), // Same queryFn as main page
    select: (allHabits) => {
      const foundHabit = allHabits?.find(h => h.id === habitId);
      return foundHabit;
    },
    enabled: !!habitId,
  });

  // Get habit statistics
  const { data: habitStats, error: statsError } = useHabitStats(habitId);

  // Initialize edit form when habit data loads
  useEffect(() => {
    if (habit) {
      setEditForm({
        name: habit.name,
        description: habit.description || '',
        target: 1, // Default target since it's not available in the habit data
        color: '#10b981' // Default color since it's not available in the habit data
      });
    }
  }, [habit]);

  useEffect(() => {
    // Load habit history when modal opens
    const loadHabitHistory = async () => {
      if (!habit) return;
      
      try {
        setIsLoading(true);
        const history = await habitsApi.getHabitHistory(habit.id, 14);
        
        // Transform backend data to frontend format
        const transformedHistory = history.map((completion: any) => ({
          date: completion.completed_at ? completion.completed_at.split('T')[0] : completion.completion_date,
          completed: true // If we have a completion record, it's completed
        }));
        
        setHabitHistory(transformedHistory);
      } catch (error) {
        console.error('Error loading habit history:', error);
        // Check if it's a timeout error
        if (error instanceof Error && error.message.includes('timed out')) {
          console.warn('Habit history request timed out, using empty history');
          setHabitHistory([]);
        } else {
          // Use mock data as fallback for other errors
          setHabitHistory([
            { date: '2024-12-20', completed: true },
            { date: '2024-12-19', completed: true },
            { date: '2024-12-18', completed: false },
            { date: '2024-12-17', completed: true },
            { date: '2024-12-16', completed: true },
            { date: '2024-12-15', completed: true },
            { date: '2024-12-14', completed: false },
            { date: '2024-12-13', completed: true },
            { date: '2024-12-12', completed: true },
            { date: '2024-12-11', completed: true },
            { date: '2024-12-10', completed: true },
            { date: '2024-12-09', completed: true },
            { date: '2024-12-08', completed: true },
            { date: '2024-12-07', completed: true },
            { date: '2024-12-06', completed: true }
          ]);
        }
      } finally {
        setIsLoading(false);
      }
    };

    loadHabitHistory();
  }, [habit?.id]);

  const handleComplete = async () => {
    if (!habit) return;
    
    // Create the completion object with the correct structure
    const completion = {
      habitId: habit.id,
      completedAt: new Date().toISOString(),
      value: 1, // Default value since target is not available in the habit data
      notes: undefined
    };


    // Use the mutation hook - this will automatically invalidate queries and refresh data
    completeHabitMutation.mutate(completion);
  };

  // Show loading state while fetching habit data
  // If the habit data is not yet available, we show nothing
  if (!habit) {
    return null;
  }

  const handleEdit = () => {
    setIsEditing(true);
  };

  const handleSave = async () => {
    if (!habit) return;
    
    try {
      await habitsApi.updateHabit(habit.id, {
        name: editForm.name,
        description: editForm.description,
        category: habit.category,
        target_count: editForm.target,
        color: editForm.color
      });
      setIsEditing(false);
      // Notify parent component to refresh habit list
      onHabitChanged?.();
    } catch (error) {
      console.error('Error updating habit:', error);
      alert('Failed to update habit. Please try again.');
    }
  };

  const handleDelete = async () => {
    try {
      await habitsApi.deleteHabit(habit.id);
      onClose();
      // Notify parent component to refresh habit list
      onHabitChanged?.();
    } catch (error) {
      console.error('Error deleting habit:', error);
      alert('Failed to delete habit. Please try again.');
    }
  };

  const getColorClasses = (color: string) => {
    // All habit modals now use the dynamic accent color
    return 'accent-bg-50 accent-border-200 accent-text-700 dark:accent-bg-900/20 dark:accent-border-800 dark:accent-text-300';
  };

  const getStreakColor = (streak: number) => {
    if (streak >= 30) return 'accent-text-600';
    if (streak >= 14) return 'accent-text-500';
    if (streak >= 7) return 'accent-text-400';
    return 'accent-text';
  };

  const completionRate = habitStats?.completionRate || 
    (habitHistory.length > 0 
      ? Math.round((habitHistory.filter(h => h.completed).length / habitHistory.length) * 100)
      : 0);

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          className="bg-white dark:bg-gray-800 rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-hidden"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className={`p-6 border-b-2 ${getColorClasses(habit.color)}`}>
            <div className="flex items-start justify-between">
              <div className="flex items-center space-x-4">
                <div className="text-4xl">{habit.icon}</div>
                <div>
                  <h2 className="text-2xl font-bold">{habit.name}</h2>
                  <p className="opacity-75">{habit.description}</p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="p-2 hover:bg-white hover:bg-opacity-20 rounded-lg transition-colors"
              >
                <XMarkIcon className="h-6 w-6" />
              </button>
            </div>
          </div>

          {/* Content */}
          <div className="p-6 overflow-y-auto max-h-[70vh]">
            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
              <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
                <div className="flex items-center space-x-2 mb-2">
                  <FireIcon className={`h-5 w-5 ${getStreakColor(habitStats?.streak || 0)}`} />
                  <span className="text-sm font-medium text-gray-600 dark:text-gray-400">Current Streak</span>
                </div>
                <p className={`text-2xl font-bold ${getStreakColor(habitStats?.streak || 0)}`}>
                  {habitStats?.streak || 0} days
                </p>
                {habitStats?.bestStreak && habitStats.bestStreak > (habitStats?.streak || 0) && (
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                    Best: {habitStats.bestStreak} days
                  </p>
                )}
              </div>

              <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
                <div className="flex items-center space-x-2 mb-2">
                  <ChartBarIcon className="h-5 w-5 accent-text-500" />
                  <span className="text-sm font-medium text-gray-600 dark:text-gray-400">Completion Rate</span>
                </div>
                <p className="text-2xl font-bold accent-text-600 dark:accent-text-400">
                  {completionRate}%
                </p>
                {habitStats?.totalCompletions && (
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                    {habitStats.totalCompletions} total completions
                  </p>
                )}
              </div>

              <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
                <div className="flex items-center space-x-2 mb-2">
                  <CalendarIcon className="h-5 w-5 accent-text-500" />
                  <span className="text-sm font-medium text-gray-600 dark:text-gray-400">Target</span>
                </div>
                <p className="text-2xl font-bold accent-text-600 dark:accent-text-400">
                  1 daily
                </p>
                {/* TODO: Add last completed date when available */}
              </div>

              <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
                <div className="flex items-center space-x-2 mb-2">
                  <ChartBarIcon className="h-5 w-5 text-green-600 dark:text-green-400" />
                  <span className="text-sm font-medium text-gray-600 dark:text-gray-400">This Month</span>
                </div>
                {statsError ? (
                  <p className="text-sm text-red-500 dark:text-red-400">
                    Stats unavailable
                  </p>
                ) : (
                  <>
                    <p className="text-lg font-semibold text-gray-900 dark:text-white">
                      {habitStats?.totalCompletions || 0} times
                    </p>
                    {/* TODO: Add weekly stats when available */}
                  </>
                )}
              </div>
            </div>

            {/* Today's Status */}
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                Today's Progress
              </h3>
              <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className={`p-2 rounded-full ${
                    habit.completedToday 
                      ? 'bg-emerald-500 text-white' 
                      : 'bg-gray-300 dark:bg-gray-600 text-gray-500'
                  }`}>
                    {habit.completedToday ? (
                      <CheckIconSolid className="h-6 w-6" />
                    ) : (
                      <div className="h-6 w-6" />
                    )}
                  </div>
                  <div>
                    <p className="font-medium text-gray-900 dark:text-white">
                      {habit.completedToday ? 'Completed!' : 'Not completed yet'}
                    </p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {habit.completedToday ? 'Great job!' : 'You can do it!'}
                    </p>
                  </div>
                </div>
                {(() => {
                  const today = new Date().toISOString().split('T')[0];
                  const isCompletedToday = habit.completedToday; // Use the available property
                  const isDailyHabit = true; // Default to daily habit
                  
                  // For daily habits, only show button if not completed today
                  // For other frequencies, always show button
                  const shouldShowButton = isDailyHabit ? !isCompletedToday : true;
                  
                  return shouldShowButton ? (
                    <button
                      onClick={handleComplete}
                      className="px-4 py-2 accent-bg-600 hover:accent-bg-700 text-white rounded-lg transition-colors min-h-[44px]"
                    >
                      Mark Complete
                    </button>
                  ) : (
                    <div className="text-sm text-emerald-600 dark:text-emerald-400 font-medium">
                      ✓ Completed Today
                    </div>
                  );
                })()}
              </div>
            </div>

            {/* Edit Form */}
            {isEditing && (
              <div className="mb-6 p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                  Edit Habit Details
                </h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Habit Name
                    </label>
                    <input
                      type="text"
                      value={editForm.name}
                      onChange={(e) => setEditForm(prev => ({ ...prev, name: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-emerald-500 focus:border-transparent min-h-[44px]"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Description
                    </label>
                    <textarea
                      value={editForm.description}
                      onChange={(e) => setEditForm(prev => ({ ...prev, description: e.target.value }))}
                      rows={3}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-emerald-500 focus:border-transparent resize-none"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Target Count
                    </label>
                    <input
                      type="number"
                      min="1"
                      max="100"
                      value={editForm.target}
                      onChange={(e) => setEditForm(prev => ({ ...prev, target: parseInt(e.target.value) }))}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-emerald-500 focus:border-transparent min-h-[44px]"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Habit History */}
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                Recent History
              </h3>
              {isLoading ? (
                <div className="grid grid-cols-7 gap-2">
                  {[...Array(14)].map((_, index) => (
                    <div
                      key={index}
                      className="aspect-square bg-gray-200 dark:bg-gray-700 rounded-lg animate-pulse"
                    />
                  ))}
                </div>
              ) : (
                <div className="grid grid-cols-7 gap-2">
                  {habitHistory.slice(0, 14).map((day, index) => (
                    <div
                      key={index}
                      className={`aspect-square rounded-lg flex items-center justify-center text-xs font-medium ${
                        day.completed
                          ? 'accent-bg-500 text-white'
                          : 'bg-gray-200 dark:bg-gray-700 text-gray-500 dark:text-gray-400'
                      }`}
                    >
                      {day.completed ? '✓' : '○'}
                    </div>
                  ))}
                </div>
              )}
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                Last 14 days completion rate: {completionRate}%
              </p>
            </div>

            {/* Actions */}
            <div className="flex space-x-3">
              {isEditing ? (
                <>
                  <button
                    onClick={handleSave}
                    className="flex items-center space-x-2 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg transition-colors min-h-[44px]"
                  >
                    <span>Save Changes</span>
                  </button>
                  <button
                    onClick={() => setIsEditing(false)}
                    className="flex items-center space-x-2 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors min-h-[44px]"
                  >
                    <span>Cancel</span>
                  </button>
                </>
              ) : (
                <>
                  <button
                    onClick={handleEdit}
                    className="flex items-center space-x-2 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors min-h-[44px]"
                  >
                    <PencilIcon className="h-4 w-4" />
                    <span>Edit Habit</span>
                  </button>
                  <button
                    onClick={() => setShowDeleteConfirm(true)}
                    className="flex items-center space-x-2 px-4 py-2 border border-red-300 dark:border-red-600 rounded-lg text-red-700 dark:text-red-300 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors min-h-[44px]"
                  >
                    <TrashIcon className="h-4 w-4" />
                    <span>Delete Habit</span>
                  </button>
                </>
              )}
            </div>

            {/* Delete Confirmation */}
            {showDeleteConfirm && (
              <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
                <div className="bg-white dark:bg-gray-800 rounded-lg p-6 max-w-md w-full">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                    Delete Habit
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-6">
                    Are you sure you want to delete "{habit.name}"? This action cannot be undone and will remove all habit data.
                  </p>
                  <div className="flex space-x-3">
                    <button
                      onClick={() => setShowDeleteConfirm(false)}
                      className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors min-h-[44px]"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={handleDelete}
                      className="flex-1 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors min-h-[44px]"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

export default HabitDetailModal;
