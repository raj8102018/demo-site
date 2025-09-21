'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCompleteTask, useUpdateTask } from '@/lib/hooks/use-tasks';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  ClockIcon, 
  CalendarIcon, 
  TagIcon, 
  TargetIcon,
  PlayIcon,
  PauseIcon,
  CheckIcon,
  XIcon,
  ArrowRightIcon
} from 'lucide-react';
import { Task } from '@/lib/types/api';

const priorityColors = {
  low: 'text-gray-600 bg-gray-100 dark:bg-gray-700',
  medium: 'accent-text-600 accent-bg-100 dark:accent-bg-900/30',
  high: 'text-orange-600 bg-orange-100 dark:bg-orange-900/30',
  urgent: 'text-red-600 bg-red-100 dark:bg-red-900/30',
};

const statusLabels = {
  pending: 'Ready to start',
  in_progress: 'In progress',
  completed: 'Completed',
};

interface TaskDetailModalProps {
  task: Task;
  isOpen: boolean;
  onClose: () => void;
  onStatusChange?: (status: 'pending' | 'in_progress' | 'completed') => void;
}

export function TaskDetailModal({ task, isOpen, onClose, onStatusChange }: TaskDetailModalProps) {
  const { completeTask, isLoading: isCompletingTask } = useCompleteTask();
  const { updateTask, isLoading: isUpdatingTask } = useUpdateTask();

  const handleStatusChange = async (status: 'pending' | 'in_progress' | 'completed') => {
    try {
      if (status === 'completed') {
        await completeTask(task.id);
      } else {
        await updateTask(task.id, { status });
      }
      onStatusChange?.(status);
    } catch (error) {
      console.error('Failed to update task status:', error);
    }
  };

  const getStatusButton = (status: 'pending' | 'in_progress' | 'completed', label: string, icon: React.ReactNode) => {
    const isActive = task.status === status;
    return (
      <Button
        onClick={() => handleStatusChange(status)}
        variant={isActive ? 'primary' : 'outline'}
        className={`w-full justify-start ${
          isActive 
            ? 'accent-bg text-white' 
            : 'border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800'
        }`}
      >
        {icon}
        <span className="ml-2">{label}</span>
      </Button>
    );
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-40 lg:hidden"
            onClick={onClose}
          />
          
          {/* Modal */}
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed bottom-0 left-0 right-0 bg-white dark:bg-gray-900 rounded-t-2xl shadow-2xl z-50 lg:hidden max-h-[85vh] overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                Task Details
              </h2>
              <Button
                onClick={onClose}
                variant="ghost"
                size="sm"
                className="p-2"
              >
                <XIcon className="h-5 w-5" />
              </Button>
            </div>

            {/* Content */}
            <div className="p-4 space-y-6 overflow-y-auto max-h-[calc(85vh-80px)]">
              {/* Task Title */}
              <div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                  {task.title}
                </h3>
                {task.description && (
                  <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
                    {task.description}
                  </p>
                )}
              </div>

              {/* Priority Badge */}
              <div className="flex items-center gap-2">
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  Priority:
                </span>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${priorityColors[task.priority]}`}>
                  {task.priority.charAt(0).toUpperCase() + task.priority.slice(1)}
                </span>
              </div>

              {/* Due Date */}
              {task.due_date && (
                <div className="flex items-center gap-2">
                  <CalendarIcon className="h-4 w-4 text-gray-500" />
                  <span className="text-sm text-gray-600 dark:text-gray-400">
                    Due: {new Date(task.due_date).toLocaleDateString()}
                  </span>
                </div>
              )}

              {/* Estimated Time */}
              {task.estimated_duration && (
                <div className="flex items-center gap-2">
                  <ClockIcon className="h-4 w-4 text-gray-500" />
                  <span className="text-sm text-gray-600 dark:text-gray-400">
                    Estimated: {task.estimated_duration} minutes
                  </span>
                </div>
              )}

              {/* Priority */}
              <div className="flex items-center gap-2">
                <TagIcon className="h-4 w-4 text-gray-500" />
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${priorityColors[task.priority]}`}>
                  {task.priority} priority
                </span>
              </div>

              {/* Status Actions */}
              <div className="space-y-3">
                <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  Update Status
                </h4>
                <div className="space-y-2">
                  {getStatusButton('pending', 'Ready to start', <TargetIcon className="h-4 w-4" />)}
                  {getStatusButton('in_progress', 'Start working', <PlayIcon className="h-4 w-4" />)}
                  {getStatusButton('completed', 'Mark complete', <CheckIcon className="h-4 w-4" />)}
                </div>
              </div>

              {/* Quick Actions */}
              <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
                <Button
                  onClick={() => {
                    // Navigate to full task page or open edit modal
                    onClose();
                  }}
                  variant="outline"
                  className="w-full justify-center"
                >
                  <ArrowRightIcon className="h-4 w-4 mr-2" />
                  View Full Details
                </Button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
