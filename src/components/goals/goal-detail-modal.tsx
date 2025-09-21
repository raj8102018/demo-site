'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { XMarkIcon, CalendarIcon, FlagIcon, PencilIcon, TrashIcon, PlusIcon } from '@heroicons/react/24/outline';
import { CheckIcon as CheckIconSolid } from '@heroicons/react/24/solid';
import { Button } from '@/components/ui/button';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { goalsApi } from '@/lib/api/goals';
import { Milestone, MilestoneCreate } from '@/lib/types/api';

interface Goal {
  id: string;
  title: string;
  description: string;
  category: string;
  target_date: string;
  progress_percentage: number;
  status: string;
  milestones: Milestone[];
  color: string;
  icon: string;
  created_at: string;
  updated_at: string;
  user_id: string;
}

interface GoalDetailModalProps {
  goal?: Goal;
  isCreating?: boolean;
  onClose: () => void;
}

export function GoalDetailModal({ goal, isCreating = false, onClose }: GoalDetailModalProps) {
  const queryClient = useQueryClient();
  const [isEditing, setIsEditing] = useState(isCreating);
  const [editedGoal, setEditedGoal] = useState({
    id: goal?.id || '',
    title: goal?.title || '',
    description: goal?.description || '',
    category: goal?.category || 'personal',
    target_date: goal?.target_date || '',
    progress_percentage: goal?.progress_percentage || 0,
    status: goal?.status || 'active',
    milestones: goal?.milestones || [],
    color: goal?.color || 'emerald',
    icon: goal?.icon || '🎯',
    created_at: goal?.created_at || '',
    updated_at: goal?.updated_at || '',
    user_id: goal?.user_id || ''
  });
  const [newMilestone, setNewMilestone] = useState('');
  const [milestones, setMilestones] = useState<Milestone[]>(goal?.milestones || []);
  const [isLoadingMilestones, setIsLoadingMilestones] = useState(false);

  // Load milestones when goal changes
  useEffect(() => {
    if (goal?.id && !isCreating) {
      loadMilestones();
    }
  }, [goal?.id, isCreating]);

  const loadMilestones = async () => {
    if (!goal?.id) return;
    
    setIsLoadingMilestones(true);
    try {
      const fetchedMilestones = await goalsApi.getGoalMilestones(goal.id);
      setMilestones(fetchedMilestones);
      setEditedGoal(prev => ({ ...prev, milestones: fetchedMilestones }));
    } catch (error) {
      console.error('Error loading milestones:', error);
    } finally {
      setIsLoadingMilestones(false);
    }
  };

  // Mutations for goal operations
  const updateGoalMutation = useMutation({
    mutationFn: (updates: any) => goalsApi.updateGoal(editedGoal.id, updates),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['goals'] });
      setIsEditing(false);
    },
  });

  const deleteGoalMutation = useMutation({
    mutationFn: () => goalsApi.deleteGoal(editedGoal.id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['goals'] });
      onClose();
    },
  });

  const createGoalMutation = useMutation({
    mutationFn: (goalData: any) => goalsApi.createGoal(goalData),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['goals'] });
      onClose();
    },
  });

  // Milestone mutations
  const createMilestoneMutation = useMutation({
    mutationFn: (milestoneData: MilestoneCreate) => goalsApi.createMilestone(editedGoal.id, milestoneData),
    onSuccess: () => {
      loadMilestones();
      queryClient.invalidateQueries({ queryKey: ['goals'] });
    },
  });

  const updateMilestoneMutation = useMutation({
    mutationFn: ({ milestoneId, updates }: { milestoneId: string; updates: any }) => 
      goalsApi.updateMilestone(milestoneId, updates),
    onSuccess: () => {
      loadMilestones();
      queryClient.invalidateQueries({ queryKey: ['goals'] });
    },
  });

  const deleteMilestoneMutation = useMutation({
    mutationFn: (milestoneId: string) => goalsApi.deleteMilestone(milestoneId),
    onSuccess: () => {
      loadMilestones();
      queryClient.invalidateQueries({ queryKey: ['goals'] });
    },
  });

  const toggleMilestoneMutation = useMutation({
    mutationFn: (milestoneId: string) => goalsApi.toggleMilestone(milestoneId),
    onSuccess: () => {
      loadMilestones();
      queryClient.invalidateQueries({ queryKey: ['goals'] });
    },
  });

  const handleSave = () => {
    if (isCreating) {
      // Create new goal
      const { id, created_at, updated_at, user_id, ...goalData } = editedGoal;
      createGoalMutation.mutate(goalData);
    } else {
      // Update existing goal
      const { id, created_at, updated_at, user_id, milestones, icon, color, ...updateData } = editedGoal;
      updateGoalMutation.mutate(updateData);
    }
  };

  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this goal?')) {
      deleteGoalMutation.mutate();
    }
  };

  const handleAddMilestone = () => {
    if (newMilestone.trim() && editedGoal.id) {
      const milestoneData: MilestoneCreate = {
        title: newMilestone.trim(),
        completed: false
      };
      createMilestoneMutation.mutate(milestoneData);
      setNewMilestone('');
    }
  };

  const handleToggleMilestone = (milestoneId: string) => {
    toggleMilestoneMutation.mutate(milestoneId);
  };

  const handleDeleteMilestone = (milestoneId: string) => {
    if (confirm('Are you sure you want to delete this milestone?')) {
      deleteMilestoneMutation.mutate(milestoneId);
    }
  };

  const calculateProgress = () => {
    if (milestones.length === 0) return 0;
    const completed = milestones.filter(m => m.completed).length;
    return Math.round((completed / milestones.length) * 100);
  };

  const getColorClasses = (color: string) => {
    // All goal modals now use the dynamic accent color
    return 'accent-bg-50 accent-border-200 accent-text-700 dark:accent-bg-900/20 dark:accent-border-800 dark:accent-text-300';
  };

  const getProgressColor = (percentage: number) => {
    if (percentage >= 80) return 'accent-bg-600';
    if (percentage >= 60) return 'accent-bg-500';
    if (percentage >= 40) return 'accent-bg-400';
    if (percentage >= 20) return 'accent-bg-300';
    return 'accent-bg-200';
  };

  const getDaysRemaining = (targetDate: string) => {
    if (!targetDate) return 0;
    const today = new Date();
    const target = new Date(targetDate);
    const diffTime = target.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const currentProgress = calculateProgress();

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
          <div className={`p-6 border-b-2 ${getColorClasses(editedGoal.color)}`}>
            <div className="flex items-start justify-between">
              <div className="flex items-center space-x-4">
                <div className="text-4xl">{editedGoal.icon}</div>
                <div>
                  {isEditing ? (
                    <input
                      type="text"
                      value={editedGoal.title || ''}
                      onChange={(e) => setEditedGoal(prev => ({ ...prev, title: e.target.value }))}
                      className="text-2xl font-bold bg-transparent border-b border-current pb-1 w-full"
                      placeholder="Goal title..."
                    />
                  ) : (
                    <h2 className="text-2xl font-bold">{editedGoal.title}</h2>
                  )}
                  {isEditing ? (
                    <textarea
                      value={editedGoal.description || ''}
                      onChange={(e) => setEditedGoal(prev => ({ ...prev, description: e.target.value }))}
                      className="mt-2 bg-transparent border-b border-current pb-1 w-full resize-none"
                      placeholder="Goal description..."
                      rows={2}
                    />
                  ) : (
                    <p className="opacity-75">{editedGoal.description}</p>
                  )}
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
            {/* Progress Section */}
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                Progress Overview
              </h3>
              <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-600 dark:text-gray-400">Overall Progress</span>
                  <span className="text-lg font-bold">{currentProgress}%</span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-4 mb-3">
                  <div 
                    className={`h-4 rounded-full transition-all duration-500 ${getProgressColor(currentProgress)}`}
                    style={{ width: `${currentProgress}%` }}
                  />
                </div>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-gray-600 dark:text-gray-400">Completed:</span>
                    <span className="ml-2 font-medium">{milestones.filter(m => m.completed).length}</span>
                  </div>
                  <div>
                    <span className="text-gray-600 dark:text-gray-400">Total:</span>
                    <span className="ml-2 font-medium">{milestones.length}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Goal Details */}
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                Goal Details
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
                  <div className="flex items-center space-x-2 mb-2">
                    <CalendarIcon className="h-5 w-5 accent-text-500" />
                    <span className="text-sm font-medium text-gray-600 dark:text-gray-400">Target Date</span>
                  </div>
                  {isEditing ? (
                    <input
                      type="date"
                      value={editedGoal.target_date || ''}
                      onChange={(e) => setEditedGoal(prev => ({ ...prev, target_date: e.target.value }))}
                      className="w-full bg-transparent border-b border-current pb-1"
                    />
                  ) : (
                    <p className="font-medium">
                      {editedGoal.target_date ? new Date(editedGoal.target_date).toLocaleDateString() : 'No date set'}
                    </p>
                  )}
                  {editedGoal.target_date && (
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                      {getDaysRemaining(editedGoal.target_date)} days remaining
                    </p>
                  )}
                </div>

                <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
                  <div className="flex items-center space-x-2 mb-2">
                    <FlagIcon className="h-5 w-5 accent-text-500" />
                    <span className="text-sm font-medium text-gray-600 dark:text-gray-400">Status</span>
                  </div>
                  {isEditing ? (
                    <select
                      value={editedGoal.status || 'active'}
                      onChange={(e) => setEditedGoal(prev => ({ ...prev, status: e.target.value }))}
                      className="w-full bg-transparent border-b border-current pb-1"
                    >
                      <option value="active">Active</option>
                      <option value="paused">Paused</option>
                      <option value="completed">Completed</option>
                      <option value="cancelled">Cancelled</option>
                    </select>
                  ) : (
                    <p className="font-medium capitalize">{editedGoal.status}</p>
                  )}
                </div>
              </div>
            </div>

            {/* Milestones Section */}
            <div className="mb-6">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                  Milestones
                </h3>
                {isEditing && (
                  <Button
                    onClick={handleAddMilestone}
                    size="sm"
                    className="accent-bg hover:opacity-90 text-white"
                  >
                    <PlusIcon className="h-4 w-4 mr-1" />
                    Add Milestone
                  </Button>
                )}
              </div>

              {/* Add New Milestone */}
              {isEditing && (
                <div className="mb-4 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                  <div className="flex space-x-2">
                    <input
                      type="text"
                      value={newMilestone}
                      onChange={(e) => setNewMilestone(e.target.value)}
                      placeholder="Add a new milestone..."
                      className="flex-1 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                      onKeyPress={(e) => e.key === 'Enter' && handleAddMilestone()}
                    />
                    <Button
                      onClick={handleAddMilestone}
                      className="accent-bg hover:opacity-90 text-white"
                    >
                      Add
                    </Button>
                  </div>
                </div>
              )}

              {/* Milestones List */}
              <div className="space-y-2">
                {isLoadingMilestones ? (
                  <div className="text-center py-8 text-gray-500 dark:text-gray-400">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900 dark:border-white mx-auto mb-2"></div>
                    <p>Loading milestones...</p>
                  </div>
                ) : (
                  <>
                    {milestones.map((milestone, index) => (
                      <div
                        key={milestone.id}
                        className="flex items-center space-x-3 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg"
                      >
                        <button
                          onClick={() => handleToggleMilestone(milestone.id)}
                          disabled={toggleMilestoneMutation.isPending}
                          className={`p-2 rounded-full transition-colors ${
                            milestone.completed
                              ? 'accent-bg text-white hover:opacity-90'
                              : 'bg-gray-200 dark:bg-gray-600 text-gray-500 hover:bg-gray-300 dark:hover:bg-gray-500'
                          } ${toggleMilestoneMutation.isPending ? 'opacity-50 cursor-not-allowed' : ''}`}
                        >
                          {milestone.completed ? (
                            <CheckIconSolid className="h-4 w-4" />
                          ) : (
                            <div className="h-4 w-4" />
                          )}
                        </button>
                        <span className={`flex-1 ${milestone.completed ? 'line-through opacity-60' : ''}`}>
                          {milestone.title}
                        </span>
                        {isEditing && (
                          <button
                            onClick={() => handleDeleteMilestone(milestone.id)}
                            disabled={deleteMilestoneMutation.isPending}
                            className={`p-1 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded ${
                              deleteMilestoneMutation.isPending ? 'opacity-50 cursor-not-allowed' : ''
                            }`}
                          >
                            <TrashIcon className="h-4 w-4" />
                          </button>
                        )}
                      </div>
                    ))}
                    {milestones.length === 0 && (
                      <div className="text-center py-8 text-gray-500 dark:text-gray-400">
                        <FlagIcon className="h-12 w-12 mx-auto mb-2 opacity-50" />
                        <p>No milestones yet. Add some to break down your goal!</p>
                      </div>
                    )}
                  </>
                )}
              </div>
            </div>

            {/* Actions */}
            <div className="flex space-x-3">
              {isEditing ? (
                <>
                  <Button
                    onClick={handleSave}
                    className="accent-bg hover:opacity-90 text-white"
                  >
                    Save Changes
                  </Button>
                  <Button
                    onClick={() => setIsEditing(false)}
                    className="border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700"
                  >
                    Cancel
                  </Button>
                </>
              ) : (
                <>
                  <button
                    onClick={() => setIsEditing(true)}
                    className="flex items-center space-x-2 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                  >
                    <PencilIcon className="h-4 w-4" />
                    <span>Edit Goal</span>
                  </button>
                  <button
                    onClick={handleDelete}
                    className="flex items-center space-x-2 px-4 py-2 border border-red-300 dark:border-red-600 rounded-lg text-red-700 dark:text-red-300 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
                  >
                    <TrashIcon className="h-4 w-4" />
                    <span>Delete Goal</span>
                  </button>
                </>
              )}
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
