'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useDashboardData } from '@/lib/hooks/use-dashboard';
import { useCompleteTask, useUpdateTask } from '@/lib/hooks/use-tasks';
import { TaskStatus } from '@/lib/types/api';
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
  cancelled: 'Cancelled',
};

export function FocusColumn() {
  const { todaysTasks } = useDashboardData();
  const { completeTask, isLoading: isCompletingTask } = useCompleteTask();
  const { updateTask, isLoading: isUpdatingTask } = useUpdateTask();
  const [activeTask, setActiveTask] = useState<Task | null>(null);

  // Set the first pending task as active if none is selected
  React.useEffect(() => {
    if (!activeTask && todaysTasks.length > 0) {
      const firstPendingTask = todaysTasks.find(task => task.status === 'pending');
      if (firstPendingTask) {
        setActiveTask(firstPendingTask);
      }
    }
  }, [activeTask, todaysTasks]);

  const handleTaskStatusChange = async (status: 'pending' | 'in_progress' | 'completed') => {
    if (!activeTask) return;
    
    try {
      if (status === 'completed') {
        await completeTask(activeTask.id);
      } else {
        await updateTask(activeTask.id, { status });
      }
      // Update local state
      setActiveTask(prev => prev ? { ...prev, status: status as TaskStatus } : null);
    } catch (error) {
      console.error('Failed to update task status:', error);
    }
  };

  if (!activeTask) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
            Focus
          </h2>
        </div>
        
        <Card className="h-96 flex items-center justify-center">
          <div className="text-center">
            <TargetIcon className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
              Select a task to focus on
            </h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm">
              Click on any task from your agenda to see details and start working on it.
            </p>
          </div>
        </Card>
      </div>
    );
  }

  const handleStatusChange = (newStatus: 'pending' | 'in_progress' | 'completed') => {
    handleTaskStatusChange(newStatus);
  };

  const getStatusButton = () => {
    switch (activeTask.status) {
      case 'pending':
        return (
          <Button 
            onClick={() => handleStatusChange('in_progress')}
            className="accent-bg hover:opacity-90"
          >
            <PlayIcon className="h-4 w-4 mr-2" />
            Start Task
          </Button>
        );
      case 'in_progress':
        return (
          <div className="flex gap-2">
            <Button 
              variant="outline"
              onClick={() => handleStatusChange('pending')}
            >
              <PauseIcon className="h-4 w-4 mr-2" />
              Pause
            </Button>
            <Button 
              onClick={() => handleStatusChange('completed')}
              className="accent-bg hover:opacity-90"
            >
              <CheckIcon className="h-4 w-4 mr-2" />
              Complete
            </Button>
          </div>
        );
      case 'completed':
        return (
          <Button 
            variant="outline"
            onClick={() => handleStatusChange('pending')}
          >
            <ArrowRightIcon className="h-4 w-4 mr-2" />
            Reopen
          </Button>
        );
      default:
        return null;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
          Focus
        </h2>
        <span className={`px-3 py-1 rounded-full text-sm font-medium ${priorityColors[activeTask.priority]}`}>
          {activeTask.priority} priority
        </span>
      </div>

      <motion.div
        key={activeTask.id}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <Card className="shadow-lg">
          <CardHeader>
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <CardTitle className="text-xl mb-2">
                  {activeTask.title}
                </CardTitle>
                <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    activeTask.status === 'completed' 
                      ? 'accent-bg-100 accent-text-700 dark:accent-bg-900/30 dark:accent-text-400'
                      : activeTask.status === 'in_progress'
                      ? 'accent-bg-100 accent-text-700 dark:accent-bg-900/30 dark:accent-text-400'
                      : 'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-400'
                  }`}>
                    {statusLabels[activeTask.status]}
                  </span>
                  <span className="capitalize">Task</span>
                </div>
              </div>
            </div>
          </CardHeader>
          
          <CardContent className="space-y-6">
            {/* Description */}
            <div>
              <h4 className="font-medium text-gray-900 dark:text-white mb-2">
                Description
              </h4>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                {activeTask.description}
              </p>
            </div>

            {/* Task Details */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {activeTask.estimated_duration && (
                <div className="flex items-center gap-2 text-sm">
                  <ClockIcon className="h-4 w-4 text-gray-500" />
                  <span className="text-gray-600 dark:text-gray-400">
                    Estimated: {activeTask.estimated_duration} minutes
                  </span>
                </div>
              )}
              
              {activeTask.due_date && (
                <div className="flex items-center gap-2 text-sm">
                  <CalendarIcon className="h-4 w-4 text-gray-500" />
                  <span className="text-gray-600 dark:text-gray-400">
                    Due: {new Date(activeTask.due_date).toLocaleDateString()}
                  </span>
                </div>
              )}
            </div>

            {/* Priority Badge */}
            <div className="mb-4">
              <span className={`px-3 py-1 rounded-full text-sm font-medium ${priorityColors[activeTask.priority]}`}>
                {activeTask.priority} priority
              </span>
            </div>

            {/* Action Buttons */}
            <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
              <div className="flex items-center justify-between">
                <div className="text-sm text-gray-600 dark:text-gray-400">
                  Created {new Date(activeTask.created_at).toLocaleDateString()}
                </div>
                <div className="flex gap-2">
                  {getStatusButton()}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
