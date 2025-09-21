import { apiClient } from './client';
import { Task, TaskCreate, TaskUpdate } from '@/lib/types/api';

export interface TaskCompletion {
  taskId: string;
  completedAt: string;
  notes?: string;
}

export class TasksApiClient {
  async getTasks(filters?: {
    status?: string;
    priority?: string;
    due_before?: string;
    due_after?: string;
    completed?: boolean;
    search?: string;
  }): Promise<Task[]> {
    try {
      console.log('🔄 TasksApiClient.getTasks called with filters:', filters);
      const response = await apiClient.getTasks(filters);
      console.log('✅ TasksApiClient.getTasks response:', response);
      return response.data;
    } catch (error) {
      console.error('❌ TasksApiClient.getTasks error:', error);
      throw error;
    }
  }

  async getTaskById(taskId: string): Promise<Task> {
    try {
      const response = await apiClient.getTask(taskId);
      return response.data;
    } catch (error) {
      console.error('Error fetching task:', error);
      throw error;
    }
  }

  async createTask(task: TaskCreate): Promise<Task> {
    try {
      const response = await apiClient.createTask(task);
      return response.data;
    } catch (error) {
      console.error('Error creating task:', error);
      throw error;
    }
  }

  async updateTask(taskId: string, task: TaskUpdate): Promise<Task> {
    try {
      const response = await apiClient.updateTask(taskId, task);
      return response.data;
    } catch (error) {
      console.error('Error updating task:', error);
      throw error;
    }
  }

  async deleteTask(taskId: string): Promise<void> {
    try {
      await apiClient.deleteTask(taskId);
    } catch (error) {
      console.error('Error deleting task:', error);
      throw error;
    }
  }

  async completeTask(completion: TaskCompletion): Promise<void> {
    try {
      await apiClient.updateTask(completion.taskId, {
        status: 'completed' as any,
        completed_at: completion.completedAt,
        notes: completion.notes
      } as any);
    } catch (error) {
      console.error('Error completing task:', error);
      throw error;
    }
  }


  // Note: Advanced filtering methods are not implemented in the backend yet
  // These would require additional backend endpoints
}

export const tasksApi = new TasksApiClient();
