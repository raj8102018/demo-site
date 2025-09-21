'use client';

import React, { useState, useEffect } from 'react';
import { OnboardingWrapper } from '@/components/onboarding/onboarding-wrapper';
import TaskFilters from '@/components/tasks/task-filters';
import { TaskList } from '@/components/tasks/task-list';
import dynamic from 'next/dynamic';

const TaskDetailModal = dynamic(() => import('@/components/tasks/task-detail-modal').then(mod => ({ default: mod.TaskDetailModal })), {
  loading: () => <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"><div className="bg-white dark:bg-gray-800 rounded-lg p-6 animate-pulse"><div className="h-64 w-96"></div></div></div>,
  ssr: false
});
import { Button } from '@/components/ui/button';
import { CheckSquareIcon, PlusIcon } from 'lucide-react';
import { TasksPageSkeleton } from '@/components/ui/advanced-skeletons';

import { Task, TaskStatus } from '@/lib/types/api';
import { tasksApi } from '@/lib/api/tasks';

export default function TasksPage() {
  const [selectedTask, setSelectedTask] = useState<any>(null);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [filters, setFilters] = useState({
    view: 'todo' as 'todo' | 'done',
    priority: 'all' as 'all' | 'high' | 'medium' | 'low',
    sortBy: 'dueDate' as 'dueDate' | 'priority' | 'duration',
    status: 'all' as 'all' | 'pending' | 'in_progress' | 'completed' | 'cancelled',
    search: '',
    dueAfter: '',
    dueBefore: '',
    durationFilter: 'all' as 'all' | 'short' | 'medium' | 'long'
  });
  const [searchInput, setSearchInput] = useState('');
  const [isFetching, setIsFetching] = useState(false);

  const fetchTasks = async () => {
    if (isFetching) {
      return;
    }
    
    try {
      setIsFetching(true);
      setIsLoading(true);
      
      // Build API filters
      const apiFilters: any = {};
      if (filters.status && filters.status !== 'all') {
        apiFilters.status = filters.status;
      }
      if (filters.priority && filters.priority !== 'all') {
        apiFilters.priority = filters.priority;
      }
      if (filters.search) {
        apiFilters.search = filters.search;
      }
      if (filters.dueAfter) {
        apiFilters.due_after = filters.dueAfter;
      }
      if (filters.dueBefore) {
        apiFilters.due_before = filters.dueBefore;
      }
      
      const tasksData = await tasksApi.getTasks(apiFilters);
      setTasks(tasksData);
    } catch (error) {
      console.error('Error fetching tasks:', error);
      setTasks([]);
    } finally {
      setIsLoading(false);
      setIsFetching(false);
    }
  };

  // Handle search button click
  const handleSearch = () => {
    setFilters(prev => ({ 
      ...prev, 
      search: searchInput
    }));
  };

  // Handle Enter key in search input
  const handleSearchKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };


  useEffect(() => {
    fetchTasks();
  }, [filters.status, filters.priority, filters.search, filters.dueAfter, filters.dueBefore]);

  const handleTaskSelect = (task: any) => {
    setSelectedTask(task);
  };

  const handleTaskUpdate = (taskId?: string, newStatus?: string) => {
    if (taskId && newStatus) {
      // Optimistic update - immediately update the task in the local state
      setTasks(prevTasks => 
        prevTasks.map(task => 
          task.id === taskId 
            ? { ...task, status: newStatus as TaskStatus, updated_at: new Date().toISOString() }
            : task
        )
      );
    }
    // Also refresh tasks to ensure data consistency
    fetchTasks();
  };

  const handleCreateTask = () => {
    setShowCreateModal(true);
  };

  const handleCloseModal = () => {
    setSelectedTask(null);
    setShowCreateModal(false);
  };

  const refreshTasks = async () => {
    await fetchTasks();
  };

  if (isLoading) {
    return (
      <OnboardingWrapper>
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
          <TasksPageSkeleton />
        </div>
      </OnboardingWrapper>
    );
  }

  return (
    <OnboardingWrapper>
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
          {/* Header */}
          <div className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="py-4 lg:py-6">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <div>
                    <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white flex items-center">
                      <CheckSquareIcon className="h-6 w-6 lg:h-8 lg:w-8 mr-2 lg:mr-3 accent-text-600 dark:accent-text-400" />
                      Tasks
                    </h1>
                    <p className="mt-2 text-sm lg:text-base text-gray-600 dark:text-gray-400">
                      Manage all your tasks in one place
                    </p>
                  </div>
                  <Button
                    onClick={handleCreateTask}
                    className="accent-bg-600 hover:accent-bg-700 text-white min-h-[44px] px-4"
                  >
                    <PlusIcon className="h-4 w-4 mr-2" />
                    <span className="hidden sm:inline">New Task</span>
                    <span className="sm:hidden">New</span>
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 lg:py-8">
            <div className="space-y-4 lg:space-y-6">
              {/* Filters */}
              <TaskFilters
                filters={filters}
                onFiltersChange={setFilters}
                onSearchChange={setSearchInput}
                onSearch={handleSearch}
                onSearchKeyPress={handleSearchKeyPress}
                searchInput={searchInput}
                tasks={tasks}
              />

              {/* Task List */}
              <TaskList
                tasks={tasks}
                filters={filters}
                onTaskSelect={handleTaskSelect}
                onTaskUpdate={handleTaskUpdate}
                loading={isLoading}
              />
            </div>
          </div>

          {/* Task Detail Modal */}
          {selectedTask && (
            <TaskDetailModal
              task={selectedTask}
              onClose={handleCloseModal}
            />
          )}

          {/* Create Task Modal */}
          {showCreateModal && (
            <TaskDetailModal
              task={null}
              onClose={handleCloseModal}
            />
          )}

        </div>
      </OnboardingWrapper>
  );
}
