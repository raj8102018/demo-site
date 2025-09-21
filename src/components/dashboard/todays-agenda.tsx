'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useDashboardData } from '@/lib/hooks/use-dashboard';
import { Task, TaskStatus } from '@/lib/types/api';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { CheckSquareIcon, TargetIcon, ClockIcon, PlusIcon, MoreVerticalIcon } from 'lucide-react';
import { TaskDetailModal } from './task-detail-modal';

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
  cancelled: 'border-gray-200 dark:border-gray-700',
};

export function TodaysAgenda() {
  const { 
    todaysTasks, 
    todaysHabits
  } = useDashboardData();

  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleTaskClick = (task: Task) => {
    // TODO: Implement task selection
    // On mobile, open modal instead of updating focus column
    if (window.innerWidth < 1024) {
      setIsModalOpen(true);
    }
  };

  const handleTaskStatusChange = (taskId: string, status: Task['status']) => {
    // TODO: Implement task status update
  };

  const handleHabitComplete = (habitId: string) => {
    // TODO: Implement habit completion
  };

  const completedTasks = todaysTasks.filter(task => task.status === 'completed').length;
  const completedHabits = todaysHabits.filter(habit => habit.isCompleted).length;
  const totalTasks = todaysTasks.length;
  const totalHabits = todaysHabits.length;

  return (
    <div className="space-y-4 lg:space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-lg lg:text-xl font-semibold text-gray-900 dark:text-white">
          Today's Agenda
        </h2>
        <Button size="sm" variant="outline" className="min-h-[44px] px-3">
          <PlusIcon className="h-4 w-4 mr-1" />
          <span className="hidden sm:inline">Add</span>
        </Button>
      </div>

      {/* Progress Summary */}
      <Card className="p-4 lg:p-6">
        <div className="mb-3">
          <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400">
            Today's Progress
          </h3>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="text-center lg:text-left">
            <div className="text-xl lg:text-2xl font-bold text-gray-900 dark:text-white">
              {completedTasks}/{totalTasks}
            </div>
            <p className="text-xs text-gray-500 dark:text-gray-400">Tasks</p>
          </div>
          <div className="text-center lg:text-left">
            <div className="text-xl lg:text-2xl font-bold text-gray-900 dark:text-white">
              {completedHabits}/{totalHabits}
            </div>
            <p className="text-xs text-gray-500 dark:text-gray-400">Habits</p>
          </div>
        </div>
      </Card>

      {/* Tasks Section */}
      <div>
        <h3 className="text-base lg:text-lg font-medium text-gray-900 dark:text-white mb-3 flex items-center">
          <CheckSquareIcon className="h-4 w-4 lg:h-5 lg:w-5 mr-2 accent-text-500" />
          Tasks
        </h3>
        <div className="space-y-2">
          {todaysTasks.length === 0 ? (
            <Card className="p-4 text-center">
              <p className="text-gray-500 dark:text-gray-400 text-sm">
                No tasks for today. Add one to get started!
              </p>
            </Card>
          ) : (
            todaysTasks.map((task) => (
              <motion.div
                key={task.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2 }}
              >
                <Card 
                  className={`cursor-pointer transition-all duration-200 hover:shadow-md ${
                    statusColors[task.status]
                  }`}
                  onClick={() => handleTaskClick(task)}
                >
                  <CardContent className="p-3 lg:p-4">
                    <div className="flex items-start justify-between">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-2">
                          <h4 className="text-sm lg:text-base font-medium text-gray-900 dark:text-white truncate">
                            {task.title}
                          </h4>
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${priorityColors[task.priority]}`}>
                            {task.priority}
                          </span>
                        </div>
                        <p className="text-xs lg:text-sm text-gray-600 dark:text-gray-400 line-clamp-2">
                          {task.description}
                        </p>
                        <div className="flex items-center gap-4 mt-2 text-xs text-gray-500 dark:text-gray-400">
                          {task.estimated_duration && (
                            <div className="flex items-center gap-1">
                              <ClockIcon className="h-3 w-3" />
                              {task.estimated_duration}m
                            </div>
                          )}
                          <span className="capitalize">{task.category}</span>
                        </div>
                      </div>
                      <div className="flex flex-col gap-1 ml-2">
                        <Button
                          size="sm"
                          variant="ghost"
                          className="h-8 w-8 lg:h-6 lg:w-6 p-0 min-h-[44px] lg:min-h-0"
                          onClick={(e) => {
                            e.stopPropagation();
                            const newStatus = task.status === 'completed' ? 'pending' : 'completed';
                            handleTaskStatusChange(task.id, newStatus as TaskStatus);
                          }}
                        >
                          <CheckSquareIcon className={`h-4 w-4 ${
                            task.status === 'completed' 
                              ? 'accent-text-500' 
                              : 'text-gray-400'
                          }`} />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))
          )}
        </div>
      </div>

      {/* Habits Section */}
      <div>
        <h3 className="text-base lg:text-lg font-medium text-gray-900 dark:text-white mb-3 flex items-center">
          <TargetIcon className="h-4 w-4 lg:h-5 lg:w-5 mr-2 accent-text-500" />
          Habits
        </h3>
        <div className="space-y-2">
          {todaysHabits.length === 0 ? (
            <Card className="p-4 text-center">
              <p className="text-gray-500 dark:text-gray-400 text-sm">
                No habits for today. Start building one!
              </p>
            </Card>
          ) : (
            todaysHabits.map((habit) => (
              <motion.div
                key={habit.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2 }}
              >
                <Card className={`transition-all duration-200 ${
                  habit.isCompleted 
                    ? 'accent-border-300 dark:accent-border-600 accent-bg-50 dark:accent-bg-900/20' 
                    : 'border-gray-200 dark:border-gray-700'
                }`}>
                  <CardContent className="p-3 lg:p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <h4 className="text-sm lg:text-base font-medium text-gray-900 dark:text-white truncate">
                            {habit.title}
                          </h4>
                          <span className="text-xs text-gray-500 dark:text-gray-400">
                            0 🔥
                          </span>
                        </div>
                        <p className="text-xs lg:text-sm text-gray-600 dark:text-gray-400 line-clamp-1">
                          {habit.description}
                        </p>
                        <div className="flex items-center gap-2 mt-2">
                          <div className="flex-1 bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                            <div 
                              className="accent-bg h-2 rounded-full transition-all duration-300"
                              style={{ 
                                width: `${habit.isCompleted ? 100 : 0}%` 
                              }}
                            />
                          </div>
                          <span className="text-xs text-gray-500 dark:text-gray-400">
                            {habit.isCompleted ? '1/1' : '0/1'}
                          </span>
                        </div>
                      </div>
                      <Button
                        size="sm"
                        variant="ghost"
                        className="h-8 w-8 lg:h-8 lg:w-8 p-0 ml-2 min-h-[44px] lg:min-h-0"
                        onClick={() => handleHabitComplete(habit.id)}
                        disabled={habit.isCompleted}
                      >
                        <CheckSquareIcon className={`h-4 w-4 ${
                          habit.isCompleted 
                            ? 'accent-text-500' 
                            : 'text-gray-400'
                        }`} />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))
          )}
        </div>
      </div>

      {/* Mobile Task Detail Modal */}
      {/* TODO: Implement task selection and pass selected task to modal */}
      {/* <TaskDetailModal
        task={selectedTask}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      /> */}
    </div>
  );
}
