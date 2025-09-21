'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { XMarkIcon, PlusIcon, CalendarIcon, ClockIcon } from '@heroicons/react/24/outline';
import { habitsApi } from '@/lib/api/habits';
import { useQuery } from '@tanstack/react-query';

interface HabitCreateFormProps {
  habitId?: string; // For editing existing habits
  onClose: () => void;
  onSuccess: () => void;
}

const categories = [
  { id: 'health', name: 'Health', icon: '💊', color: 'emerald' },
  { id: 'productivity', name: 'Productivity', icon: '⚡', color: 'blue' },
  { id: 'learning', name: 'Learning', icon: '📚', color: 'purple' },
  { id: 'wellness', name: 'Wellness', icon: '🧘', color: 'green' },
  { id: 'personal', name: 'Personal', icon: '👤', color: 'pink' },
  { id: 'work', name: 'Work', icon: '💼', color: 'indigo' },
  { id: 'fitness', name: 'Fitness', icon: '🏃', color: 'orange' },
  { id: 'mindfulness', name: 'Mindfulness', icon: '🧘‍♀️', color: 'teal' }
];

const frequencies = [
  { id: 'daily', name: 'Daily', description: 'Every day' },
  { id: 'weekly', name: 'Weekly', description: 'Once per week' },
  { id: 'monthly', name: 'Monthly', description: 'Once per month' }
];

// Removed colors array - using default color

function HabitCreateForm({ habitId, onClose, onSuccess }: HabitCreateFormProps) {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    category: 'health',
    frequency: 'daily',
    target_count: 1,
    reminder_time: '',
    is_active: true
  });
  
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const isEditing = !!habitId;

  // Fetch existing habit data for editing
  const { data: existingHabit, isLoading: isLoadingHabit } = useQuery({
    queryKey: ['habit', habitId],
    queryFn: () => habitsApi.getHabit(habitId!),
    enabled: !!habitId,
  });

  // Load existing habit data into form
  useEffect(() => {
    if (existingHabit && isEditing) {
      setFormData({
        name: existingHabit.name,
        description: existingHabit.description || '',
        category: existingHabit.category,
        frequency: existingHabit.frequency,
        target_count: existingHabit.target_count,
        reminder_time: existingHabit.reminder_time || '',
        is_active: existingHabit.is_active
      });
    }
  }, [existingHabit, isEditing]);

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    
    if (!formData.name.trim()) {
      newErrors.name = 'Habit name is required';
    }
    
    if (formData.target_count < 1 || formData.target_count > 100) {
      newErrors.target_count = 'Target count must be between 1 and 100';
    }
    
    // Removed custom frequency validation
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }
    
    // Prepare habit data, excluding empty reminder_time
    const habitData: any = {
      name: formData.name,
      description: formData.description,
      category: formData.category as any, // Cast to avoid type mismatch
      frequency: formData.frequency as any, // Cast to avoid type mismatch
      target_count: formData.target_count,
      is_active: formData.is_active,
      icon: categories.find(c => c.id === formData.category)?.icon || '🎯'
    };
    
    // Only include reminder_time if it's not empty
    if (formData.reminder_time && formData.reminder_time.trim() !== '') {
      habitData.reminder_time = formData.reminder_time;
    }
    
    setIsSubmitting(true);
    setErrors({});

    try {
      if (isEditing && habitId) {
        // Update existing habit
        await habitsApi.updateHabit(habitId, habitData);
        await onSuccess(); // Wait for success callback to complete
        onClose();
      } else {
        // Create new habit
        await habitsApi.createHabit(habitData);
        await onSuccess(); // Wait for success callback to complete
        onClose();
      }
    } catch (error) {
      console.error('Habit operation failed:', error);
      setErrors({ submit: `Failed to ${isEditing ? 'update' : 'create'} habit. Please try again.` });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  // Show loading state when fetching habit data for editing
  if (isEditing && isLoadingHabit) {
    return (
      <AnimatePresence>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="bg-white dark:bg-gray-800 rounded-lg shadow-xl p-8"
          >
            <div className="flex items-center space-x-3">
              <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-emerald-600"></div>
              <span className="text-gray-900 dark:text-white">Loading habit data...</span>
            </div>
          </motion.div>
        </motion.div>
      </AnimatePresence>
    );
  }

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
          <div className="flex items-center justify-between p-4 lg:p-6 border-b border-gray-200 dark:border-gray-700">
            <div>
              <h2 className="text-xl lg:text-2xl font-bold text-gray-900 dark:text-white">
                {isEditing ? 'Edit Habit' : 'Create New Habit'}
              </h2>
              <p className="text-sm lg:text-base text-gray-600 dark:text-gray-400 mt-1">
                {isEditing ? 'Update your habit details' : 'Build consistency and achieve your goals'}
              </p>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors min-h-[44px] min-w-[44px]"
            >
              <XMarkIcon className="h-5 w-5 lg:h-6 lg:w-6 text-gray-500" />
            </button>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="p-4 lg:p-6 overflow-y-auto max-h-[70vh]">
            <div className="space-y-4 lg:space-y-6">
              {/* Habit Name */}
              <div>
                <label className="block text-sm lg:text-base font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Habit Name *
                </label>
                <input
                  type="text"
                  value={formData.name || ''}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                  placeholder="e.g., Drink 8 glasses of water"
                  className={`w-full px-3 py-2 lg:px-4 lg:py-3 border rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:ring-2 focus:ring-emerald-500 focus:border-transparent min-h-[44px] ${
                    errors.name ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'
                  }`}
                />
                {errors.name && (
                  <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.name}</p>
                )}
              </div>

              {/* Description */}
              <div>
                <label className="block text-sm lg:text-base font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Description
                </label>
                <textarea
                  value={formData.description || ''}
                  onChange={(e) => handleInputChange('description', e.target.value)}
                  placeholder="Optional description of your habit..."
                  rows={3}
                  className="w-full px-3 py-2 lg:px-4 lg:py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:ring-2 focus:ring-emerald-500 focus:border-transparent resize-none"
                />
              </div>

              {/* Category */}
              <div>
                <label className="block text-sm lg:text-base font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Category *
                </label>
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 lg:gap-3">
                  {categories.map((category) => (
                    <button
                      key={category.id}
                      type="button"
                      onClick={() => handleInputChange('category', category.id)}
                      className={`flex items-center space-x-2 p-2 lg:p-3 rounded-lg border-2 transition-all duration-200 min-h-[44px] ${
                        formData.category === category.id
                          ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-300'
                          : 'border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:border-gray-300 dark:hover:border-gray-600'
                      }`}
                    >
                      <span className="text-lg lg:text-xl">{category.icon}</span>
                      <span className="text-xs lg:text-sm font-medium">{category.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Frequency */}
              <div>
                <label className="block text-sm lg:text-base font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Frequency *
                </label>
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 lg:gap-3">
                  {frequencies.map((frequency) => (
                    <button
                      key={frequency.id}
                      type="button"
                      onClick={() => handleInputChange('frequency', frequency.id)}
                      className={`p-2 lg:p-3 rounded-lg border-2 transition-all duration-200 min-h-[44px] ${
                        formData.frequency === frequency.id
                          ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-300'
                          : 'border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:border-gray-300 dark:hover:border-gray-600'
                      }`}
                    >
                      <div className="text-center">
                        <div className="text-sm lg:text-base font-medium">{frequency.name}</div>
                        <div className="text-xs text-gray-500 dark:text-gray-400">{frequency.description}</div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Custom Frequency */}
              {/* Custom frequency removed - using simple daily/weekly/monthly */}

              {/* Target Count */}
              <div>
                <label className="block text-sm lg:text-base font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Target Count *
                </label>
                <input
                  type="number"
                  min="1"
                  max="100"
                  value={formData.target_count || 1}
                  onChange={(e) => handleInputChange('target_count', parseInt(e.target.value))}
                  className={`w-full px-3 py-2 lg:px-4 lg:py-3 border rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-emerald-500 focus:border-transparent min-h-[44px] ${
                    errors.target_count ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'
                  }`}
                />
                {errors.target_count && (
                  <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.target_count}</p>
                )}
              </div>

              {/* Reminder Time */}
              <div>
                <label className="block text-sm lg:text-base font-medium text-gray-700 dark:text-gray-300 mb-2">
                  <ClockIcon className="h-4 w-4 lg:h-5 lg:w-5 inline mr-2" />
                  Reminder Time (Optional)
                </label>
                <input
                  type="time"
                  value={formData.reminder_time || ''}
                  onChange={(e) => handleInputChange('reminder_time', e.target.value)}
                  className="w-full px-3 py-2 lg:px-4 lg:py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-emerald-500 focus:border-transparent min-h-[44px]"
                />
              </div>

              {/* Color removed - using default color */}

              {/* Submit Error */}
              {errors.submit && (
                <div className="p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
                  <p className="text-sm text-red-600 dark:text-red-400">{errors.submit}</p>
                </div>
              )}

              {/* Submit Button */}
              <div className="flex space-x-3 pt-4">
                <button
                  type="button"
                  onClick={onClose}
                  className="flex-1 px-4 py-2 lg:py-3 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors min-h-[44px]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting || isLoadingHabit}
                  className="flex-1 px-4 py-2 lg:py-3 bg-emerald-600 hover:bg-emerald-700 disabled:bg-emerald-400 text-white rounded-lg transition-colors min-h-[44px] flex items-center justify-center space-x-2"
                >
                  {isSubmitting ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                      <span>{isEditing ? 'Updating...' : 'Creating...'}</span>
                    </>
                  ) : (
                    <>
                      <PlusIcon className="h-4 w-4 lg:h-5 lg:w-5" />
                      <span>{isEditing ? 'Update Habit' : 'Create Habit'}</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </form>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

export default HabitCreateForm;
