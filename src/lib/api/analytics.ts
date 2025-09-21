import apiClient from './client';

export interface TaskAnalytics {
  total_tasks: number;
  recent_tasks: number;
  completed_tasks: number;
  recent_completed_tasks: number;
  completion_rate: number;
  recent_completion_rate: number;
  productivity_percentage: number;
  longest_streak: number;
  priority_breakdown: Record<string, number>;
  status_breakdown: Record<string, number>;
  overdue_tasks: number;
  today_tasks: number;
  upcoming_tasks: number;
  timeframe: string;
}

export interface HabitAnalytics {
  total_habits: number;
  active_habits: number;
  total_completions: number;
  average_completion_rate: number;
  best_performing_habit?: {
    id: string;
    name: string;
    completion_rate: number;
  };
  needs_attention: Array<{
    id: string;
    name: string;
    completion_rate: number;
  }>;
  category_breakdown: Record<string, number>;
  streak_insights: {
    average_streak: number;
    max_streak: number;
    habits_with_streak: number;
  };
  weekly_trends: Array<any>;
  monthly_trends: Array<any>;
}

export interface KeyMetrics {
  tasksCompleted: number;
  productivityPercentage: number;
  longestStreak: number;
  averageMood: number;
}

export const analyticsApi = {
  /**
   * Get task analytics for the current user
   */
  async getTaskAnalytics(timeframe: string = 'week'): Promise<TaskAnalytics> {
    try {
      const response = await apiClient.getTaskAnalytics(timeframe);
      return response.data;
    } catch (error) {
      console.error('Error fetching task analytics:', error);
      // Return default values on error
      return {
        total_tasks: 0,
        recent_tasks: 0,
        completed_tasks: 0,
        recent_completed_tasks: 0,
        completion_rate: 0,
        recent_completion_rate: 0,
        productivity_percentage: 0,
        longest_streak: 0,
        priority_breakdown: {},
        status_breakdown: {},
        overdue_tasks: 0,
        today_tasks: 0,
        upcoming_tasks: 0,
        timeframe
      };
    }
  },

  /**
   * Get habit analytics for the current user
   */
  async getHabitAnalytics(): Promise<HabitAnalytics> {
    try {
      const response = await apiClient.getHabitAnalytics();
      return response.data;
    } catch (error) {
      console.error('Error fetching habit analytics:', error);
      // Return default values on error
      return {
        total_habits: 0,
        active_habits: 0,
        total_completions: 0,
        average_completion_rate: 0,
        needs_attention: [],
        category_breakdown: {},
        streak_insights: {
          average_streak: 0,
          max_streak: 0,
          habits_with_streak: 0
        },
        weekly_trends: [],
        monthly_trends: []
      };
    }
  },

  /**
   * Get combined key metrics for insights dashboard
   */
  async getKeyMetrics(timeframe: string = 'week'): Promise<KeyMetrics> {
    try {
      const [taskAnalytics, habitAnalytics] = await Promise.all([
        this.getTaskAnalytics(timeframe),
        this.getHabitAnalytics()
      ]);

      // Calculate average mood (placeholder - would need mood data)
      const averageMood = 7.2; // This would come from mood tracking

      return {
        tasksCompleted: taskAnalytics?.recent_completed_tasks || 0,
        productivityPercentage: taskAnalytics?.productivity_percentage || 0,
        longestStreak: Math.max(
          taskAnalytics?.longest_streak || 0, 
          habitAnalytics?.streak_insights?.max_streak || 0
        ),
        averageMood
      };
    } catch (error) {
      console.error('Error fetching key metrics:', error);
      // Return default values on error
      return {
        tasksCompleted: 0,
        productivityPercentage: 0,
        longestStreak: 0,
        averageMood: 0
      };
    }
  }
};
