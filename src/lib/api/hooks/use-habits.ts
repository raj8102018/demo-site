import { useMutation, useQueryClient, useQuery } from '@tanstack/react-query';
import { habitsApi, HabitCompletion, CreateHabitRequest } from '../habits';

export const useCompleteHabit = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (completion: HabitCompletion) => {
      console.log('🔍 DEBUG: useCompleteHabit called with completion:', completion);
      return habitsApi.completeHabit(completion);
    },
    onMutate: async (completion) => {
      console.log('🔍 DEBUG: Optimistic update starting for habit:', completion.habitId);
      
      // Cancel any outgoing refetches
      await queryClient.cancelQueries({ queryKey: ['habits'] });
      
      // Snapshot the previous value
      const previousHabits = queryClient.getQueryData(['habits']);
      
      // Optimistically update the habit
      queryClient.setQueryData(['habits'], (old: any) => {
        if (!old) return old;
        return old.map((habit: any) => {
          if (habit.id === completion.habitId) {
            return {
              ...habit,
              total_completions: habit.total_completions + 1,
              current_streak: habit.current_streak + 1,
              last_completed: completion.completedAt,
              completedToday: true
            };
          }
          return habit;
        });
      });
      
      // Return a context object with the snapshotted value
      return { previousHabits };
    },
    onError: (err, completion, context) => {
      console.error('🔍 DEBUG: Habit completion failed:', err);
      // If the mutation fails, use the context returned from onMutate to roll back
      if (context?.previousHabits) {
        queryClient.setQueryData(['habits'], context.previousHabits);
      }
    },
    onSettled: () => {
      console.log('🔍 DEBUG: Habit completion settled, invalidating queries...');
      // Always refetch after error or success to ensure we have the latest data
      queryClient.invalidateQueries({ queryKey: ['habits'] });
      queryClient.invalidateQueries({ queryKey: ['dashboard'] });
    },
  });
};

export const useCreateHabit = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (habitData: CreateHabitRequest) => {
      console.log('🔍 DEBUG: useCreateHabit called with habitData:', habitData);
      return habitsApi.createHabit(habitData);
    },
    onSuccess: (newHabit) => {
      console.log('🔍 DEBUG: Habit creation successful, response:', newHabit);
      
      // Optimistically add the new habit to the cache
      queryClient.setQueryData(['habits'], (old: any) => {
        if (!old) return [newHabit];
        return [...old, newHabit];
      });
      
      // Invalidate queries to ensure consistency
      queryClient.invalidateQueries({ queryKey: ['habits'] });
      queryClient.invalidateQueries({ queryKey: ['dashboard'] });
      
      console.log('🔍 DEBUG: Habit added to cache and queries invalidated');
    },
    onError: (error) => {
      console.error('🔍 DEBUG: Habit creation failed:', error);
    },
  });
};

export const useCreateHabitFromTemplate = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (templateId: string) => {
      console.log('🔍 DEBUG: useCreateHabitFromTemplate called with templateId:', templateId);
      return habitsApi.createHabitFromTemplate(templateId);
    },
    onSuccess: () => {
      console.log('🔍 DEBUG: Habit creation from template successful, invalidating queries');
      // Invalidate habits query - both dashboard and habits page use the same key now
      queryClient.invalidateQueries({ queryKey: ['habits'] });
      queryClient.invalidateQueries({ queryKey: ['dashboard'] });
    },
    onError: (error) => {
      console.error('🔍 DEBUG: Habit creation from template failed:', error);
    },
  });
};

// Search and filtering hooks
export const useSearchHabits = (query: string) => {
  return useQuery({
    queryKey: ['habits', 'search', query],
    queryFn: () => habitsApi.searchHabits(query),
    enabled: !!query && query.length > 0,
  });
};

export const useFilterHabits = (filters: {
  category?: string;
  status?: string;
  frequency?: string;
  is_active?: boolean;
  min_streak?: number;
  max_streak?: number;
}) => {
  return useQuery({
    queryKey: ['habits', 'filter', filters],
    queryFn: () => habitsApi.filterHabits(filters),
    enabled: Object.values(filters).some(value => value !== undefined && value !== null),
  });
};

export const useHabitStats = (habitId: string) => {
  return useQuery({
    queryKey: ['habits', 'stats', habitId],
    queryFn: () => habitsApi.getHabitStats(habitId),
    enabled: !!habitId,
  });
};

export const useHabitAnalytics = () => {
  return useQuery({
    queryKey: ['habits', 'analytics'],
    queryFn: () => habitsApi.getHabitAnalytics(),
  });
};

// Template hooks
export const useHabitTemplateCategories = () => {
  return useQuery({
    queryKey: ['habit-templates', 'categories'],
    queryFn: () => habitsApi.getHabitTemplateCategories(),
  });
};

export const useHabitTemplateTags = () => {
  return useQuery({
    queryKey: ['habit-templates', 'tags'],
    queryFn: () => habitsApi.getHabitTemplateTags(),
  });
};

export const useSearchHabitTemplates = (query: string) => {
  return useQuery({
    queryKey: ['habit-templates', 'search', query],
    queryFn: () => habitsApi.searchHabitTemplates(query),
    enabled: !!query && query.length > 0,
  });
};

export const useHabitTemplatesByCategory = (category: string) => {
  return useQuery({
    queryKey: ['habit-templates', 'category', category],
    queryFn: () => habitsApi.getHabitTemplatesByCategory(category),
    enabled: !!category,
  });
};

export const useHabitTemplatesByTag = (tag: string) => {
  return useQuery({
    queryKey: ['habit-templates', 'tag', tag],
    queryFn: () => habitsApi.getHabitTemplatesByTag(tag),
    enabled: !!tag,
  });
};

export const useHabitTemplates = () => {
  return useQuery({
    queryKey: ['habit-templates'],
    queryFn: () => habitsApi.getHabitTemplates(),
  });
};
