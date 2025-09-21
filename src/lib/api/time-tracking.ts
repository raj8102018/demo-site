/**
 * Time Tracking API client
 * Handles all time tracking-related API calls to the backend
 */

import { apiClient } from './client';

export interface TimeTrackingSession {
  id: string;
  task_id: string;
  user_id: string;
  started_at: string;
  paused_at?: string;
  stopped_at?: string;
  status: 'running' | 'paused' | 'completed';
  elapsed_time?: number;
  total_time?: number;
  created_at: string;
  updated_at: string;
}

export interface TimeTrackingStatus {
  status: 'not_started' | 'running' | 'paused' | 'completed';
  elapsed_time: number;
  started_at?: string;
  paused_at?: string;
}

export class TimeTrackingApiClient {
  /**
   * Start time tracking for a task (validates task exists)
   */
  async startTimeTracking(taskId: string): Promise<{ message: string; task_id: string }> {
    try {
      const response = await apiClient.post(`/time/tasks/${taskId}/time/start`, {});
      return response.data as { message: string; task_id: string };
    } catch (error) {
      console.error('Error starting time tracking:', error);
      throw error;
    }
  }

  /**
   * Stop time tracking for a task and update actual duration
   */
  async stopTimeTracking(taskId: string, timeSpent: number): Promise<{ task_id: string; actual_duration: number; updated_at: string }> {
    try {
      const response = await apiClient.post(`/time/tasks/${taskId}/time/stop`, { time_spent: timeSpent });
      return response.data as { task_id: string; actual_duration: number; updated_at: string };
    } catch (error) {
      console.error('Error stopping time tracking:', error);
      throw error;
    }
  }

  /**
   * Get current time tracking status for a task
   */
  async getTimeTrackingStatus(taskId: string): Promise<{ task_id: string; actual_duration: number; estimated_duration?: string; status: string }> {
    try {
      const response = await apiClient.get(`/time/tasks/${taskId}/time/status`);
      return response.data as { task_id: string; actual_duration: number; estimated_duration?: string; status: string };
    } catch (error) {
      console.error('Error getting time tracking status:', error);
      throw error;
    }
  }

  /**
   * Get time tracking history for a task
   */
  async getTimeTrackingHistory(taskId: string): Promise<{ task_id: string; estimated_duration?: string; actual_duration: number; created_at: string; updated_at: string }> {
    try {
      const response = await apiClient.get(`/time/tasks/${taskId}/time/history`);
      return response.data as { task_id: string; estimated_duration?: string; actual_duration: number; created_at: string; updated_at: string };
    } catch (error) {
      console.error('Error getting time tracking history:', error);
      throw error;
    }
  }
}

// Export singleton instance
export const timeTrackingApi = new TimeTrackingApiClient();
