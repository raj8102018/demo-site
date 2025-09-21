'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useDashboardData } from '@/lib/hooks/use-dashboard';
import { useCompleteTask, useUpdateTask } from '@/lib/hooks/use-tasks';
import { useCompleteHabit } from '@/lib/api/hooks/use-habits';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { CheckSquareIcon, TargetIcon, ClockIcon, PlusIcon, MoreVerticalIcon } from 'lucide-react';
import { TaskDetailModal } from './task-detail-modal';
import { Task, Habit } from '@/lib/types/api';

const priorityColors = {
  low: 'text-gray-500 bg-gray-100 dark:bg-gray-700',
  medium: 'accent-text-600 accent-bg-100 dark:accent-bg-900/30',
  high: 'text-orange-600 bg-orange-100 dark:bg-orange-900/30',
  urgent: 'text-red-600 bg-red-100 dark:bg-red-900/30',
};

const statusColors = {
  pending: 'border-gray-200 dark:border-gray-700',
  in_progress: 'accent-border-300 dark:accent-border-600',
  completed: 'accent-border-300 dark:accent-border-600',
};

export function TodaysAgendaLive() {
  const { 
    todaysTasks, 
    todaysHabits, 
    isLoadingTasks, 
    isLoadingHabits,
    overdueTasks,
    todayTasks,
    upcomingTasks,
    completedTasks,
    refreshData
  } = useDashboardData();
  const { completeTask, isLoading: isCompletingTask } = useCompleteTask();
  const { updateTask, isLoading: isUpdatingTask } = useUpdateTask();
  const completeHabitMutation = useCompleteHabit();
  
  const [activeTask, setActiveTask] = useState<Task | null>(null);
  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);

  const handleTaskClick = (task: Task) => {
    setActiveTask(task);
    setIsTaskModalOpen(true);
  };

  const handleTaskStatusChange = async (taskId: string, status: 'pending' | 'in_progress' | 'completed') => {
    try {
      if (status === 'completed') {
        await completeTask(taskId);
      } else {
        await updateTask(taskId, { status });
      }
      // Refresh data to update statistics
      refreshData();
    } catch (error) {
      console.error('Failed to update task status:', error);
    }
  };

  const handleHabitComplete = async (habitId: string) => {
    // Create the completion object with the correct structure
    const completion = {
      habitId: habitId,
      completedAt: new Date().toISOString(),
      value: 1,
      notes: undefined
    };

    // Use the mutation hook - this will automatically invalidate queries and refresh data
    completeHabitMutation.mutate(completion);
  };

  const getPriorityColor = (priority: string) => {
    return priorityColors[priority as keyof typeof priorityColors] || priorityColors.medium;
  };

  const getStatusColor = (status: string) => {
    return statusColors[status as keyof typeof statusColors] || statusColors.pending;
  };

  const formatTime = (minutes: number) => {
    if (minutes < 60) return `${minutes}m`;
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return mins > 0 ? `${hours}h ${mins}m` : `${hours}h`;
  };

  const getTaskIcon = (task: Task) => {
    // Tasks don't have categories in the backend, so we'll use a default icon
    return <CheckSquareIcon className="h-4 w-4" />;
  };

  const getHabitIcon = (habit: any) => {
    // Since the dashboard provider's Habit type doesn't have category,
    // we'll use a default icon for all habits
    return <TargetIcon className="h-4 w-4" />;
  };

  if (isLoadingTasks || isLoadingHabits) {
    return (
      <Card className="h-full">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg lg:text-xl font-semibold">Today's Agenda</CardTitle>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="animate-pulse space-y-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-16 bg-gray-200 dark:bg-gray-700 rounded-lg"></div>
            ))}
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <>
      <Card className="h-full">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg lg:text-xl font-semibold">Today's Agenda</CardTitle>
            <Button
              variant="ghost"
              size="sm"
              className="h-8 w-8 p-0"
              onClick={() => {/* Navigate to tasks page */}}
            >
              <PlusIcon className="h-4 w-4" />
            </Button>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Task Statistics */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            <div className="text-center p-3 bg-red-50 dark:bg-red-900/20 rounded-lg">
              <div className="text-lg font-bold text-red-600 dark:text-red-400">
                {overdueTasks.length}
              </div>
              <div className="text-xs text-red-600 dark:text-red-400">Overdue</div>
            </div>
            <div className="text-center p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
              <div className="text-lg font-bold text-blue-600 dark:text-blue-400">
                {todayTasks.length}
              </div>
              <div className="text-xs text-blue-600 dark:text-blue-400">Today</div>
            </div>
            <div className="text-center p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
              <div className="text-lg font-bold text-green-600 dark:text-green-400">
                {upcomingTasks.length}
              </div>
              <div className="text-xs text-green-600 dark:text-green-400">Upcoming</div>
            </div>
            <div className="text-center p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
              <div className="text-lg font-bold text-gray-600 dark:text-gray-400">
                {completedTasks.length}
              </div>
              <div className="text-xs text-gray-600 dark:text-gray-400">Completed</div>
            </div>
          </div>

          {/* Tasks Section */}
          <div className="space-y-3">
            <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300">
              Tasks ({todaysTasks.length})
            </h3>
            {todaysTasks.length === 0 ? (
              <div className="text-center py-8 text-gray-500 dark:text-gray-400">
                <CheckSquareIcon className="h-8 w-8 mx-auto mb-2 opacity-50" />
                <p className="text-sm">No tasks for today</p>
                <Button
                  variant="ghost"
                  size="sm"
                  className="mt-2 text-xs"
                  onClick={() => {/* Navigate to tasks page */}}
                >
                  Add your first task
                </Button>
              </div>
            ) : (
              todaysTasks.slice(0, 3).map((task) => (
                <motion.div
                  key={task.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`p-3 lg:p-4 rounded-lg border-2 cursor-pointer transition-all duration-200 ${getStatusColor(task.status)}`}
                  onClick={() => handleTaskClick(task)}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-start space-x-3 flex-1 min-w-0">
                      <div className="mt-1 accent-text-600">
                        {getTaskIcon(task)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-medium text-sm lg:text-base text-gray-900 dark:text-white truncate">
                          {task.title}
                        </h4>
                        {task.description && (
                          <p className="text-xs text-gray-600 dark:text-gray-400 mt-1 line-clamp-2">
                            {task.description}
                          </p>
                        )}
                        <div className="flex items-center space-x-2 mt-2">
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getPriorityColor(task.priority)}`}>
                            {task.priority}
                          </span>
                          {task.estimated_duration && (
                            <div className="flex items-center space-x-1 text-xs text-gray-500 dark:text-gray-400">
                              <ClockIcon className="h-3 w-3" />
                              <span>{formatTime(Number(task.estimated_duration))}</span>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-8 w-8 p-0 ml-2"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleTaskStatusChange(task.id, 'completed');
                      }}
                    >
                      <CheckSquareIcon className="h-4 w-4" />
                    </Button>
                  </div>
                </motion.div>
              ))
            )}
          </div>

          {/* Habits Section */}
          <div className="space-y-3">
            <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300">
              Habits ({todaysHabits.length})
            </h3>
            {todaysHabits.length === 0 ? (
              <div className="text-center py-6 text-gray-500 dark:text-gray-400">
                <TargetIcon className="h-6 w-6 mx-auto mb-2 opacity-50" />
                <p className="text-sm">No habits for today</p>
                <Button
                  variant="ghost"
                  size="sm"
                  className="mt-2 text-xs"
                  onClick={() => {/* Navigate to habits page */}}
                >
                  Add your first habit
                </Button>
              </div>
            ) : (
              todaysHabits.slice(0, 2).map((habit) => (
                <motion.div
                  key={habit.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-3 lg:p-4 rounded-lg border border-gray-200 dark:border-gray-700"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3 flex-1 min-w-0">
                      <div className="mt-1 accent-text-600">
                        {getHabitIcon(habit)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-medium text-sm lg:text-base text-gray-900 dark:text-white truncate">
                          {habit.title}
                        </h4>
                        <div className="flex items-center space-x-2 mt-1">
                          <span className="text-xs text-gray-600 dark:text-gray-400">
                            0 day streak
                          </span>
                          <span className="text-xs text-gray-500 dark:text-gray-400">
                            • {habit.frequency}
                          </span>
                        </div>
                      </div>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-8 w-8 p-0 ml-2"
                      onClick={() => handleHabitComplete(habit.id)}
                    >
                      <CheckSquareIcon className="h-4 w-4" />
                    </Button>
                  </div>
                </motion.div>
              ))
            )}
          </div>
        </CardContent>
      </Card>

      {/* Task Detail Modal */}
      {activeTask && (
        <TaskDetailModal
          task={activeTask}
          isOpen={isTaskModalOpen}
          onClose={() => {
            setIsTaskModalOpen(false);
            setActiveTask(null);
          }}
          onStatusChange={(status) => {
            handleTaskStatusChange(activeTask.id, status);
            setIsTaskModalOpen(false);
            setActiveTask(null);
          }}
        />
      )}
    </>
  );
}



