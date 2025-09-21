import { useQuery, useQueryClient } from '@tanstack/react-query';
import { tasksApi } from '@/lib/api/tasks';
import { habitsApi } from '@/lib/api/habits';
import { Task, TaskStatus } from '@/lib/types/api';

// Dashboard-specific Habit interface (simplified for dashboard display)
interface DashboardHabit {
  id: string;
  title: string;
  description?: string;
  frequency: 'daily' | 'weekly' | 'monthly';
  isCompleted: boolean;
  createdAt: string;
  updatedAt: string;
}

// Dashboard data interface
interface DashboardData {
  todaysTasks: Task[];
  todaysHabits: DashboardHabit[];
  overdueTasks: Task[];
  todayTasks: Task[];
  upcomingTasks: Task[];
  completedTasks: Task[];
}

// Hook to fetch all dashboard data
export function useDashboardData() {
  const queryClient = useQueryClient();

  // Fetch tasks
  const { data: tasks = [], isLoading: isLoadingTasks, error: tasksError } = useQuery({
    queryKey: ['dashboard', 'tasks'],
    queryFn: () => tasksApi.getTasks(),
    staleTime: 1000 * 30, // 30 seconds - shorter cache for real-time updates
    refetchOnWindowFocus: true,
  });

  // Fetch habits - use same query key as habits page for consistency
  const { data: habits = [], isLoading: isLoadingHabits, error: habitsError } = useQuery({
    queryKey: ['habits'],
    queryFn: () => habitsApi.getHabits(),
    staleTime: 1000 * 30, // 30 seconds - shorter cache for real-time updates
    refetchOnWindowFocus: true,
  });

  // Transform habits to dashboard format
  const todaysHabits: DashboardHabit[] = habits.map(habit => ({
    id: habit.id,
    title: habit.name,
    description: habit.description,
    frequency: habit.frequency as 'daily' | 'weekly' | 'monthly',
    isCompleted: habit.last_completed === new Date().toISOString().split('T')[0],
    createdAt: habit.created_at,
    updatedAt: habit.updated_at
  }));

  // Calculate task statistics
  const today = new Date();
  const todayStr = today.toISOString().split('T')[0];
  
  const overdueTasks = tasks.filter(task => {
    if (!task.due_date || task.status === TaskStatus.COMPLETED) return false;
    return new Date(task.due_date).toISOString().split('T')[0] < todayStr;
  });

  const todayTasks = tasks.filter(task => {
    if (!task.due_date || task.status === TaskStatus.COMPLETED) return false;
    return new Date(task.due_date).toISOString().split('T')[0] === todayStr;
  });

  const upcomingTasks = tasks.filter(task => {
    if (!task.due_date || task.status === TaskStatus.COMPLETED) return false;
    return new Date(task.due_date).toISOString().split('T')[0] > todayStr;
  });

  const completedTasks = tasks.filter(task => task.status === TaskStatus.COMPLETED);

  // Refresh function that invalidates all dashboard queries
  const refreshData = () => {
    queryClient.invalidateQueries({ queryKey: ['dashboard'] });
    queryClient.invalidateQueries({ queryKey: ['habits'] }); // Also invalidate habits page
    queryClient.invalidateQueries({ queryKey: ['tasks'] }); // Also invalidate tasks page
  };

  return {
    // Raw data
    todaysTasks: tasks,
    todaysHabits,
    // Loading states
    isLoadingTasks,
    isLoadingHabits,
    isLoading: isLoadingTasks || isLoadingHabits,
    // Error states
    error: tasksError || habitsError,
    // Calculated data
    overdueTasks,
    todayTasks,
    upcomingTasks,
    completedTasks,
    // Actions
    refreshData,
  };
}

// Hook to refresh dashboard data (useful for manual refresh)
export function useRefreshDashboard() {
  const queryClient = useQueryClient();

  const refreshDashboard = () => {
    queryClient.invalidateQueries({ queryKey: ['dashboard'] });
    queryClient.invalidateQueries({ queryKey: ['habits'] });
    queryClient.invalidateQueries({ queryKey: ['tasks'] });
  };

  return { refreshDashboard };
}

