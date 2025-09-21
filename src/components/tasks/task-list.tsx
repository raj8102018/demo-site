'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { TaskItem } from './task-item';
import { Task, TaskStatus, TaskPriority } from '@/lib/types/api';
import TaskFilters from './task-filters';

interface TaskListProps {
  tasks: Task[];
  filters: {
    view: 'todo' | 'done';
    priority: 'all' | 'high' | 'medium' | 'low';
    sortBy: 'dueDate' | 'priority' | 'duration';
  };
  onTaskSelect: (task: any) => void;
  onTaskUpdate?: (taskId?: string, newStatus?: string) => void;
  onFiltersChange?: (filters: {
    status?: string;
    priority?: string;
    category?: string;
    tags?: string[];
    search?: string;
    completed?: boolean;
  }) => void;
  loading?: boolean;
}

export function TaskList({ tasks, filters, onTaskSelect, onTaskUpdate, onFiltersChange, loading = false }: TaskListProps) {
  // Convert API Task to display format for TaskItem
  const convertTaskForDisplay = (task: Task) => ({
    id: task.id,
    title: task.title,
    description: task.description,
    dueDate: task.due_date ? new Date(task.due_date).toISOString().split('T')[0] : undefined,
    priority: task.priority.toLowerCase() as 'high' | 'medium' | 'low',
    completed: task.status === TaskStatus.COMPLETED,
    completedAt: task.status === TaskStatus.COMPLETED ? task.updated_at : undefined,
    createdAt: task.created_at,
    category: task.category,
    tags: task.tags || [],
    estimated_duration: task.estimated_duration
  });

  // Filter tasks based on view (todo/done)
  const filteredTasks = tasks.filter(task => {
    if (filters.view === 'todo') {
      return task.status !== TaskStatus.COMPLETED;
    } else {
      return task.status === TaskStatus.COMPLETED;
    }
  });

  // Filter by priority
  const priorityFilteredTasks = filteredTasks.filter(task => {
    if (filters.priority === 'all') return true;
    return task.priority.toLowerCase() === filters.priority;
  });

  // Sort tasks
  const sortedTasks = priorityFilteredTasks.sort((a, b) => {
    if (filters.sortBy === 'dueDate') {
      const dateA = a.due_date ? new Date(a.due_date).getTime() : 0;
      const dateB = b.due_date ? new Date(b.due_date).getTime() : 0;
      return dateA - dateB;
    } else if (filters.sortBy === 'duration') {
      const getDurationMinutes = (duration: string | undefined) => {
        if (!duration) return 0;
        const match = duration.match(/(\d+)h?(\d+)?m?/);
        if (!match) return 0;
        const hours = parseInt(match[1]) || 0;
        const minutes = parseInt(match[2]) || 0;
        return hours * 60 + minutes;
      };
      return getDurationMinutes(a.estimated_duration) - getDurationMinutes(b.estimated_duration);
    } else {
      // Sort by priority (high, medium, low)
      const priorityOrder = { high: 3, medium: 2, low: 1 };
      const priorityA = priorityOrder[a.priority.toLowerCase() as keyof typeof priorityOrder] || 0;
      const priorityB = priorityOrder[b.priority.toLowerCase() as keyof typeof priorityOrder] || 0;
      return priorityB - priorityA;
    }
  });

  if (loading) {
    return (
      <div className="space-y-4">
        {[...Array(3)].map((_, i) => (
          <div key={i} className="animate-pulse">
            <div className="bg-gray-200 dark:bg-gray-700 rounded-lg p-4 h-20"></div>
          </div>
        ))}
      </div>
    );
  }

  if (sortedTasks.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-gray-500 dark:text-gray-400">
          {filters.view === 'todo' ? 'No tasks to do' : 'No completed tasks'}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Advanced Filters */}
      {/* TODO: Implement TaskFilters with all required props */}
      {/* {onFiltersChange && (
        <TaskFilters onFiltersChange={onFiltersChange} />
      )} */}
      
      <AnimatePresence>
        {sortedTasks.map((task) => (
          <motion.div
            key={task.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
          >
            <TaskItem
              task={convertTaskForDisplay(task)}
              onClick={() => onTaskSelect(task)}
              onTaskUpdate={onTaskUpdate}
            />
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}