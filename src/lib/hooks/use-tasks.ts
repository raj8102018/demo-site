import { useState, useCallback } from 'react';
import { tasksApi } from '@/lib/api/tasks';
import { useMoodTracking } from './use-mood-tracking';

interface Task {
  id: string;
  title: string;
  description?: string;
  priority: 'low' | 'medium' | 'high';
  status: 'pending' | 'in_progress' | 'completed';
  dueDate?: string;
  createdAt: string;
  updatedAt: string;
}

interface UseCompleteTaskReturn {
  completeTask: (taskId: string) => Promise<void>;
  isLoading: boolean;
  error: string | null;
}

export function useCompleteTask(): UseCompleteTaskReturn {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { recordAccomplishmentMood } = useMoodTracking();

  const completeTask = useCallback(async (taskId: string, taskPriority?: 'low' | 'medium' | 'high') => {
    setIsLoading(true);
    setError(null);

    try {
      await tasksApi.completeTask({
        taskId,
        completedAt: new Date().toISOString(),
        notes: 'Completed via dashboard'
      });
      console.log('Task completed successfully');
      
        // Trigger mood tracking for high-priority tasks
        if (taskPriority === 'high') {
          console.log('🎯 High-priority task completed - triggering mood tracking');
          // Note: This would show a mood prompt in the UI
          // For now, we'll just log it
          recordAccomplishmentMood(7, 8, taskId); // Default mood_score/energy_level for testing
        }
      
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to complete task';
      setError(errorMessage);
      console.error('Error completing task:', err);
    } finally {
      setIsLoading(false);
    }
  }, [recordAccomplishmentMood]);

  return {
    completeTask,
    isLoading,
    error,
  };
}

interface UseUpdateTaskReturn {
  updateTask: (taskId: string, updates: Partial<Task>) => Promise<void>;
  isLoading: boolean;
  error: string | null;
}

export function useUpdateTask(): UseUpdateTaskReturn {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const updateTask = useCallback(async (taskId: string, updates: Partial<Task>) => {
    setIsLoading(true);
    setError(null);

    try {
      await tasksApi.updateTask(taskId, updates as any);
      console.log('Task updated successfully');
      
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to update task';
      setError(errorMessage);
      console.error('Error updating task:', err);
    } finally {
      setIsLoading(false);
    }
  }, []);

  return {
    updateTask,
    isLoading,
    error,
  };
}

// Additional task-related hooks can be added here
export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchTasks = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const tasksData = await tasksApi.getTasks();
      setTasks(tasksData as any);
      
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to fetch tasks';
      setError(errorMessage);
      console.error('Error fetching tasks:', err);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const createTask = useCallback(async (taskData: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>) => {
    setIsLoading(true);
    setError(null);

    try {
      // TODO: Implement actual API call to create task
      console.log('Creating task:', taskData);
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));
      
      // For now, just log success
      console.log('Task created successfully');
      
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to create task';
      setError(errorMessage);
      console.error('Error creating task:', err);
    } finally {
      setIsLoading(false);
    }
  }, []);

  return {
    tasks,
    isLoading,
    error,
    fetchTasks,
    createTask,
  };
}




