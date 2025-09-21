'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Confetti } from '@/components/ui/confetti';
import { 
  CheckIcon, 
  SquareIcon, 
  FlagIcon, 
  CalendarIcon, 
  EditIcon, 
  TrashIcon,
  ClockIcon
} from 'lucide-react';
import { tasksApi } from '@/lib/api/tasks';
import { TimeTracker } from './time-tracker';

interface TaskItemProps {
  task: {
    id: string;
    title: string;
    description?: string;
    dueDate?: string;
    priority: 'high' | 'medium' | 'low';
    completed: boolean;
    completedAt?: string;
    createdAt: string;
    category?: string;
    tags?: string[];
    estimated_duration?: string;
    actual_duration?: number;
  };
  onClick: () => void;
  onTaskUpdate?: (taskId?: string, newStatus?: string) => void;
}

export function TaskItem({ task, onClick, onTaskUpdate }: TaskItemProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [isCompleting, setIsCompleting] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const [optimisticCompleted, setOptimisticCompleted] = useState(task.completed);

  // Helper function to format duration in seconds to readable format
  const formatDuration = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    
    if (hours > 0) {
      return `${hours}h ${minutes}m`;
    } else if (minutes > 0) {
      return `${minutes}m ${secs}s`;
    } else {
      return `${secs}s`;
    }
  };


  // Sync optimistic state with task prop changes
  useEffect(() => {
    setOptimisticCompleted(task.completed);
  }, [task.completed]);


  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'text-red-600 dark:text-red-400';
      case 'medium': return 'text-yellow-600 dark:text-yellow-400';
      case 'low': return 'accent-text-600 dark:accent-text-400';
      default: return 'text-gray-600 dark:text-gray-400';
    }
  };

  const getPriorityBgColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-red-50 dark:bg-red-900/20';
      case 'medium': return 'bg-yellow-50 dark:bg-yellow-900/20';
      case 'low': return 'accent-bg-50 dark:accent-bg-900/20';
      default: return 'bg-gray-50 dark:bg-gray-900/20';
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const today = new Date();
    const diffTime = date.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 0) return 'Today';
    if (diffDays === 1) return 'Tomorrow';
    if (diffDays === -1) return 'Yesterday';
    if (diffDays < 0) return `${Math.abs(diffDays)} days ago`;
    return `In ${diffDays} days`;
  };

  const handleComplete = async (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsCompleting(true);
    
    // Immediate optimistic UI update - toggle the tick instantly
    const newCompleted = !optimisticCompleted;
    setOptimisticCompleted(newCompleted);
    
    // Show confetti immediately if completing
    if (newCompleted) {
      setShowConfetti(true);
    }
    
    try {
      // Call API to toggle task completion
      const { tasksApi } = await import('@/lib/api/tasks');
      const newStatus = newCompleted ? 'completed' : 'pending';
      
      const result = await tasksApi.updateTask(task.id, { status: newStatus as any });
      
      // Trigger parent refresh with optimistic update
      if (onTaskUpdate) {
        onTaskUpdate(task.id, newStatus);
      }
      
      // Dispatch global event for insights page to refresh
      window.dispatchEvent(new CustomEvent('taskUpdated'));
    } catch (error) {
      console.error('Error completing task:', error);
      // Revert optimistic update on error
      setOptimisticCompleted(!newCompleted);
      setShowConfetti(false);
    } finally {
      setIsCompleting(false);
    }
  };

  const handleEdit = (e: React.MouseEvent) => {
    e.stopPropagation();
    onClick();
  };

  const handleDelete = async (e: React.MouseEvent) => {
    e.stopPropagation();
    
    if (window.confirm('Are you sure you want to delete this task?')) {
      try {
        // Call API to delete task
        const { tasksApi } = await import('@/lib/api/tasks');
        await tasksApi.deleteTask(task.id);
        
        // Trigger parent refresh instead of page reload
        if (onTaskUpdate) {
          onTaskUpdate(task.id);
        }
        
        // Dispatch global event for insights page to refresh
        window.dispatchEvent(new CustomEvent('taskUpdated'));
      } catch (error) {
        console.error('Error deleting task:', error);
        alert('Failed to delete task. Please try again.');
      }
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className={`p-4 lg:hover:bg-gray-50 dark:lg:hover:bg-gray-700 transition-all duration-200 cursor-pointer ${
        optimisticCompleted ? 'opacity-60' : ''
      }`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={onClick}
    >
      <div className="flex items-start space-x-3">
        {/* Checkbox */}
        <motion.button
          onClick={handleComplete}
          disabled={isCompleting}
          className={`mt-1 flex-shrink-0 p-2 lg:p-0 min-h-[44px] min-w-[44px] lg:min-h-0 lg:min-w-0 ${
            optimisticCompleted 
              ? 'accent-text-600 dark:accent-text-400' 
              : 'text-gray-400 dark:text-gray-500 lg:hover:accent-text-600 dark:lg:hover:accent-text-400'
          } transition-colors duration-200`}
          whileTap={{ scale: 0.9 }}
          transition={{ type: 'spring', stiffness: 400, damping: 17 }}
        >
          <AnimatePresence mode="wait">
            {optimisticCompleted ? (
              <motion.div
                key="completed"
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                exit={{ scale: 0, rotate: 180 }}
                transition={{ type: 'spring', stiffness: 500, damping: 25 }}
              >
                <CheckIcon className="h-5 w-5" />
              </motion.div>
            ) : (
              <motion.div
                key="incomplete"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0 }}
                transition={{ type: 'spring', stiffness: 500, damping: 25 }}
              >
                <SquareIcon className="h-5 w-5" />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.button>

        {/* Task Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <h3 className={`text-sm font-medium ${
                task.completed 
                  ? 'line-through text-gray-500 dark:text-gray-400' 
                  : 'text-gray-900 dark:text-white'
              }`}>
                {task.title}
              </h3>
              
              {task.description && (
                <p className={`mt-1 text-sm ${
                  task.completed 
                    ? 'line-through text-gray-400 dark:text-gray-500' 
                    : 'text-gray-600 dark:text-gray-400'
                }`}>
                  {task.description}
                </p>
              )}

              <div className="mt-2 flex items-center space-x-4 text-xs">
                {/* Priority */}
                <div className={`flex items-center space-x-1 px-2 py-1 rounded-full ${getPriorityBgColor(task.priority)}`}>
                  <FlagIcon className={`h-3 w-3 ${getPriorityColor(task.priority)}`} />
                  <span className={`capitalize font-medium ${getPriorityColor(task.priority)}`}>
                    {task.priority}
                  </span>
                </div>

                {/* Due Date */}
                {task.dueDate && (
                  <div className="flex items-center space-x-1 text-gray-500 dark:text-gray-400">
                    <CalendarIcon className="h-3 w-3" />
                    <span>{formatDate(task.dueDate)}</span>
                  </div>
                )}

                {/* Category */}
                {task.category && (
                  <div className="inline-flex items-center px-2 py-1 text-xs bg-blue-100 text-blue-800 rounded-md">
                    {task.category.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase())}
                  </div>
                )}

                {/* Tags */}
                {task.tags && task.tags.length > 0 && (
                  <div className="flex flex-wrap gap-1">
                    {task.tags.slice(0, 3).map((tag, index) => (
                      <span
                        key={index}
                        className="inline-flex items-center px-2 py-1 text-xs bg-gray-100 text-gray-700 rounded-md"
                      >
                        {tag}
                      </span>
                    ))}
                    {task.tags.length > 3 && (
                      <span className="text-xs text-gray-500">
                        +{task.tags.length - 3} more
                      </span>
                    )}
                  </div>
                )}

                {/* Duration */}
                {task.estimated_duration && (
                  <div className="flex items-center space-x-1 text-gray-500 dark:text-gray-400">
                    <ClockIcon className="h-3 w-3" />
                    <span>
                      {task.actual_duration 
                        ? `${formatDuration(task.actual_duration)} / ${task.estimated_duration}`
                        : task.estimated_duration
                      }
                    </span>
                  </div>
                )}


                {/* Completed At */}
                {task.completed && task.completedAt && (
                  <div className="flex items-center space-x-1 accent-text-600 dark:accent-text-400">
                    <ClockIcon className="h-3 w-3" />
                    <span>Completed {formatDate(task.completedAt)}</span>
                  </div>
                )}
              </div>

              {/* Time Tracker */}
              {!task.completed && (
                <div className="mt-3">
                  <TimeTracker
                    taskId={task.id}
                    estimatedDuration={task.estimated_duration}
                    onTimeUpdate={(taskId, timeSpent) => {
                      // Optional: Update task with actual time spent
                      console.log(`Task ${taskId} time spent: ${timeSpent} seconds`);
                    }}
                  />
                </div>
              )}
            </div>

            {/* Quick Actions */}
            <div className={`flex items-center space-x-1 ml-4 transition-opacity duration-200 ${
              isHovered ? 'opacity-100' : 'opacity-100 lg:opacity-0'
            }`}>
              <Button
                variant="ghost"
                size="sm"
                onClick={handleEdit}
                className="h-10 w-10 lg:h-8 lg:w-8 p-0 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 min-h-[44px] lg:min-h-0"
              >
                <EditIcon className="h-4 w-4" />
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={handleDelete}
                className="h-10 w-10 lg:h-8 lg:w-8 p-0 text-gray-400 hover:text-red-600 dark:hover:text-red-400 min-h-[44px] lg:min-h-0"
              >
                <TrashIcon className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>
      
      {/* Confetti Animation */}
      <Confetti 
        trigger={showConfetti} 
        onComplete={() => setShowConfetti(false)} 
      />
    </motion.div>
  );
}
