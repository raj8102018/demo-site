import { useQuery } from '@tanstack/react-query';
import { analyticsApi } from '@/lib/api/analytics';

export const useAnalytics = () => {
  const taskAnalytics = useQuery({
    queryKey: ['analytics', 'tasks'],
    queryFn: () => analyticsApi.getTaskAnalytics(),
    staleTime: 1000 * 60 * 5,
  });

  const habitAnalytics = useQuery({
    queryKey: ['analytics', 'habits'],
    queryFn: () => analyticsApi.getHabitAnalytics(),
    staleTime: 1000 * 60 * 5,
  });

  const keyMetrics = useQuery({
    queryKey: ['analytics', 'key-metrics'],
    queryFn: () => analyticsApi.getKeyMetrics(),
    staleTime: 1000 * 60 * 5,
  });

  return {
    taskAnalytics,
    habitAnalytics,
    keyMetrics,
  };
};
