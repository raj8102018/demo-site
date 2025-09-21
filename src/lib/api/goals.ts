import { apiClient } from './client';
import { Goal as BackendGoal, GoalCreate, GoalUpdate, Milestone, MilestoneCreate, MilestoneUpdate } from '@/lib/types/api';

// Frontend-specific Goal interface that extends the backend type
export interface Goal extends BackendGoal {
  // Add frontend-specific fields
  icon: string;
  color: string;
}

export interface CreateGoalRequest extends GoalCreate {
  icon: string;
  color: string;
}

export interface UpdateGoalRequest extends GoalUpdate {
  icon?: string;
  color?: string;
}

export class GoalsApiClient {
  async getGoals(): Promise<Goal[]> {
    try {
      const response = await apiClient.getGoals();
      // Transform backend goals to frontend format
      return response.data.map((goal: BackendGoal) => this.transformGoal(goal));
    } catch (error) {
      console.error('Error fetching goals:', error);
      throw error;
    }
  }

  private transformGoal(backendGoal: BackendGoal): Goal {
    // Transform backend goal to frontend format
    return {
      ...backendGoal,
      icon: this.getIconForCategory(backendGoal.category || 'personal'),
      color: this.getColorForCategory(backendGoal.category || 'personal')
    };
  }

  private getIconForCategory(category: string): string {
    const iconMap: Record<string, string> = {
      work: '💼',
      personal: '👤',
      health: '💊',
      fitness: '🏃',
      learning: '📚',
      finance: '💰',
      creative: '🎨',
      relationships: '👥'
    };
    return iconMap[category] || '🎯';
  }

  private getColorForCategory(category: string): string {
    const colorMap: Record<string, string> = {
      work: 'blue',
      personal: 'purple',
      health: 'green',
      fitness: 'orange',
      learning: 'blue',
      finance: 'emerald',
      creative: 'pink',
      relationships: 'purple'
    };
    return colorMap[category] || 'emerald';
  }

  async getGoalById(id: string): Promise<Goal> {
    try {
      const response = await apiClient.getGoal(id);
      return this.transformGoal(response.data);
    } catch (error) {
      console.error('Error fetching goal:', error);
      throw error;
    }
  }

  async createGoal(goal: CreateGoalRequest): Promise<Goal> {
    try {
      // Remove frontend-specific fields before sending to backend
      const { icon, color, ...backendGoal } = goal;
      
      // Filter out empty date strings to prevent backend validation errors
      if (backendGoal.target_date === '') {
        delete backendGoal.target_date;
      }
      
      const response = await apiClient.createGoal(backendGoal);
      return this.transformGoal(response.data);
    } catch (error) {
      console.error('Error creating goal:', error);
      throw error;
    }
  }

  async updateGoal(id: string, updates: UpdateGoalRequest): Promise<Goal> {
    try {
      // Remove frontend-specific fields before sending to backend
      const { icon, color, ...backendUpdates } = updates;
      
      // Filter out empty date strings to prevent backend validation errors
      if (backendUpdates.target_date === '') {
        delete backendUpdates.target_date;
      }
      
      const response = await apiClient.updateGoal(id, backendUpdates);
      return this.transformGoal(response.data);
    } catch (error) {
      console.error('Error updating goal:', error);
      throw error;
    }
  }

  async deleteGoal(id: string): Promise<void> {
    try {
      await apiClient.deleteGoal(id);
    } catch (error) {
      console.error('Error deleting goal:', error);
      throw error;
    }
  }

  // Milestone management methods
  async createMilestone(goalId: string, milestone: MilestoneCreate): Promise<Milestone> {
    try {
      const response = await apiClient.createMilestone(goalId, milestone);
      return response.data;
    } catch (error) {
      console.error('Error creating milestone:', error);
      throw error;
    }
  }

  async getGoalMilestones(goalId: string): Promise<Milestone[]> {
    try {
      const response = await apiClient.getGoalMilestones(goalId);
      return response.data;
    } catch (error) {
      console.error('Error fetching goal milestones:', error);
      throw error;
    }
  }

  async updateMilestone(milestoneId: string, milestone: MilestoneUpdate): Promise<Milestone> {
    try {
      const response = await apiClient.updateMilestone(milestoneId, milestone);
      return response.data;
    } catch (error) {
      console.error('Error updating milestone:', error);
      throw error;
    }
  }

  async deleteMilestone(milestoneId: string): Promise<void> {
    try {
      await apiClient.deleteMilestone(milestoneId);
    } catch (error) {
      console.error('Error deleting milestone:', error);
      throw error;
    }
  }

  async toggleMilestone(milestoneId: string): Promise<Milestone> {
    try {
      const response = await apiClient.toggleMilestone(milestoneId);
      return response.data;
    } catch (error) {
      console.error('Error toggling milestone:', error);
      throw error;
    }
  }

  async getGoalStats(goalId: string): Promise<{
    progress_percentage: number;
    completed_milestones: number;
    total_milestones: number;
    days_remaining: number;
  }> {
    try {
      const goal = await this.getGoalById(goalId);
      const milestones = await this.getGoalMilestones(goalId);
      
      const completed_milestones = milestones.filter(m => m.completed).length;
      const total_milestones = milestones.length;
      const progress_percentage = total_milestones > 0 ? Math.round((completed_milestones / total_milestones) * 100) : 0;
      
      let days_remaining = 0;
      if (goal.target_date) {
        const today = new Date();
        const target = new Date(goal.target_date);
        const diffTime = target.getTime() - today.getTime();
        days_remaining = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      }
      
      return {
        progress_percentage,
        completed_milestones,
        total_milestones,
        days_remaining
      };
    } catch (error) {
      console.error('Error fetching goal stats:', error);
      throw error;
    }
  }
}

export const goalsApi = new GoalsApiClient();
