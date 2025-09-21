import { apiClient } from './client';
import { Habit as BackendHabit, HabitCreate, HabitUpdate, HabitCompletionCreate } from '@/lib/types/api';

// Frontend-specific Habit interface that extends the backend type
export interface Habit extends BackendHabit {
  // Add frontend-specific fields
  icon: string;
  completedToday: boolean;
  unit: string; // Derived from target_count
}

export interface CreateHabitRequest extends HabitCreate {
  icon: string;
}

export interface UpdateHabitRequest extends HabitUpdate {
  icon?: string;
}

export interface HabitCompletion {
  habitId: string;
  completedAt: string;
  value?: number;
  notes?: string;
}

export class HabitsApiClient {
  async getHabits(bypassCache: boolean = false): Promise<Habit[]> {
    try {
      const response = await apiClient.getHabits({ bypassCache });
      // Transform backend habits to frontend format
      const transformedHabits = response.data.map((habit: BackendHabit) => this.transformHabit(habit));
      return transformedHabits;
    } catch (error) {
      console.error('Error fetching habits:', error);
      throw error;
    }
  }

  private transformHabit(backendHabit: BackendHabit): Habit {
    // Transform backend habit to frontend format
    const today = new Date().toISOString().split('T')[0];
    
    // Check completion_status JSON field for today's completion
    let completedToday = false;
    if (backendHabit.completion_status && typeof backendHabit.completion_status === 'object') {
      const completionStatus = backendHabit.completion_status as Record<string, any>;
      completedToday = completionStatus[today]?.completed === true;
    }
    
    // Fallback to last_completed check for backward compatibility
    if (!completedToday) {
      completedToday = backendHabit.last_completed === today;
    }
    
    return {
      ...backendHabit,
      icon: this.getIconForCategory(backendHabit.category),
      completedToday,
      unit: this.getUnitForCategory(backendHabit.category),
      streak: backendHabit.current_streak,
      target: backendHabit.target_count,
      createdAt: backendHabit.created_at,
      userId: backendHabit.user_id,
      lastCompleted: backendHabit.last_completed
    } as any;
  }

  private getIconForCategory(category: string): string {
    const iconMap: Record<string, string> = {
      health: '💊',
      productivity: '⚡',
      learning: '📚',
      wellness: '🧘',
      personal: '👤',
      work: '💼',
      fitness: '🏃',
      mindfulness: '🧘‍♀️'
    };
    return iconMap[category] || '🎯';
  }

  private getUnitForCategory(category: string): string {
    const unitMap: Record<string, string> = {
      health: 'servings',
      productivity: 'tasks',
      learning: 'minutes',
      wellness: 'sessions',
      personal: 'items',
      work: 'hours',
      fitness: 'minutes',
      mindfulness: 'minutes'
    };
    return unitMap[category] || 'items';
  }

  async getHabit(id: string): Promise<Habit> {
    try {
      const response = await apiClient.getHabit(id);
      return this.transformHabit(response.data);
    } catch (error) {
      console.error('Error fetching habit:', error);
      throw error;
    }
  }

  async createHabit(habit: CreateHabitRequest): Promise<Habit> {
    try {
      // Remove frontend-specific fields before sending to backend
      const { icon, ...backendHabit } = habit;
      const response = await apiClient.createHabit(backendHabit);
      return this.transformHabit(response.data);
    } catch (error) {
      console.error('Error creating habit:', error);
      throw error;
    }
  }

  async updateHabit(id: string, updates: UpdateHabitRequest): Promise<Habit> {
    try {
      // Remove frontend-specific fields before sending to backend
      const { icon, ...backendUpdates } = updates;
      const response = await apiClient.updateHabit(id, backendUpdates);
      return this.transformHabit(response.data);
    } catch (error) {
      console.error('Error updating habit:', error);
      throw error;
    }
  }

  async deleteHabit(id: string): Promise<void> {
    try {
      await apiClient.deleteHabit(id);
    } catch (error) {
      console.error('Error deleting habit:', error);
      throw error;
    }
  }

  async completeHabit(completion: HabitCompletion): Promise<void> {
    try {
      await apiClient.completeHabit(completion.habitId, {
        habit_id: completion.habitId,
        completed_at: completion.completedAt,
        notes: completion.notes,
        mood_score: completion.value
      });
    } catch (error) {
      console.error('Error completing habit:', error);
      throw error;
    }
  }

  async getHabitHistory(habitId: string, days: number = 30): Promise<any[]> {
    try {
      const response = await apiClient.getHabitHistory(habitId, days);
      return response.data || [];
    } catch (error) {
      console.error('Error fetching habit history:', error);
      throw error;
    }
  }

  async getHabitStats(habitId: string): Promise<{
    streak: number;
    completionRate: number;
    totalCompletions: number;
    bestStreak: number;
  }> {
    try {
      const response = await apiClient.getHabitStats(habitId);
      return response.data;
    } catch (error) {
      console.error('Error fetching habit stats:', error);
      throw error;
    }
  }

  async getHabitTemplates(): Promise<any[]> {
    try {
      const response = await apiClient.getHabitTemplates();
      return response.data || [];
    } catch (error) {
      console.error('Error fetching habit templates:', error);
      throw error;
    }
  }

  async getHabitTemplateCategories(): Promise<string[]> {
    try {
      const response = await apiClient.getHabitTemplateCategories();
      return response.data || [];
    } catch (error) {
      console.error('Error fetching template categories:', error);
      throw error;
    }
  }

  async getHabitTemplateTags(): Promise<string[]> {
    try {
      const response = await apiClient.getHabitTemplateTags();
      return response.data || [];
    } catch (error) {
      console.error('Error fetching template tags:', error);
      throw error;
    }
  }

  async searchHabitTemplates(query: string): Promise<any[]> {
    try {
      const response = await apiClient.searchHabitTemplates(query);
      return response.data || [];
    } catch (error) {
      console.error('Error searching templates:', error);
      throw error;
    }
  }

  async getHabitTemplatesByCategory(category: string): Promise<any[]> {
    try {
      const response = await apiClient.getHabitTemplatesByCategory(category);
      return response.data || [];
    } catch (error) {
      console.error('Error fetching templates by category:', error);
      throw error;
    }
  }

  async getHabitTemplatesByTag(tag: string): Promise<any[]> {
    try {
      const response = await apiClient.getHabitTemplatesByTag(tag);
      return response.data || [];
    } catch (error) {
      console.error('Error fetching templates by tag:', error);
      throw error;
    }
  }

  // Advanced filtering and search methods
  async searchHabits(query: string): Promise<Habit[]> {
    try {
      const response = await apiClient.searchHabits(query);
      return response.data.map((habit: BackendHabit) => this.transformHabit(habit));
    } catch (error) {
      console.error('Error searching habits:', error);
      throw error;
    }
  }

  async filterHabits(filters: {
    category?: string;
    status?: string;
    frequency?: string;
    is_active?: boolean;
    min_streak?: number;
    max_streak?: number;
  }): Promise<Habit[]> {
    try {
      const response = await apiClient.filterHabits(filters);
      return response.data.map((habit: BackendHabit) => this.transformHabit(habit));
    } catch (error) {
      console.error('Error filtering habits:', error);
      throw error;
    }
  }


  async getHabitAnalytics(): Promise<any> {
    try {
      const response = await apiClient.getHabitAnalytics();
      return response.data;
    } catch (error) {
      console.error('Error fetching habit analytics:', error);
      throw error;
    }
  }

  async createHabitFromTemplate(templateId: string): Promise<Habit> {
    try {
      const response = await apiClient.createHabitFromTemplate(templateId);
      return this.transformHabit(response.data.habit);
    } catch (error) {
      console.error('Error creating habit from template:', error);
      throw error;
    }
  }
}

export const habitsApi = new HabitsApiClient();
