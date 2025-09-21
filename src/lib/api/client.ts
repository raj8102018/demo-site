/**
 * API client for backend communication
 * Handles authentication and all API calls
 */

import { ApiResponse, LoginRequest, RegisterRequest, LoginResponse, UserProfile, Task, TaskCreate, TaskUpdate, Habit, HabitCreate, HabitUpdate, HabitCompletion, HabitCompletionCreate, Goal, GoalCreate, GoalUpdate, Milestone, MilestoneCreate, MilestoneUpdate, MoodEntry, MoodEntryCreate, MoodEntryUpdate, ChatMessage, ChatResponse, VoiceResponse, CategoryOption, TagSuggestion } from '@/lib/types/api';

// Dynamic API URL that works for both local and mobile access
const getApiBaseUrl = () => {
  // If NEXT_PUBLIC_API_URL is set, use it (for production)
  if (process.env.NEXT_PUBLIC_API_URL && process.env.NEXT_PUBLIC_API_URL !== '__NEXT_PUBLIC_API_URL__') {
    console.log('🔧 Using NEXT_PUBLIC_API_URL:', process.env.NEXT_PUBLIC_API_URL);
    return process.env.NEXT_PUBLIC_API_URL;
  }
  
  if (typeof window !== 'undefined') {
    // Client-side: use Next.js proxy for local development
    const port = window.location.port;
    const hostname = window.location.hostname;
    
    // For production domain (kriyzen.com), use HTTPS API
    if (hostname === 'kriyzen.com') {
      console.log('🌐 Production domain detected, using HTTPS API');
      return 'https://api.kriyzen.com/api/v1';
    }
    
    // For network access (like 192.168.31.42:3000), use network IP for backend
    if (hostname !== 'localhost' && hostname !== '127.0.0.1') {
      return `http://${hostname}:8000/api/v1`;
    }
    
    // For local development, connect directly to backend (bypass proxy timeout)
    if (port === '3000' || port === '3001') {
      return 'http://localhost:8000/api/v1';  // Direct backend connection
    }
    
    // For USB debugging (port forwarding), use direct backend
    if (port === '8081') {
      return `http://${hostname}:8000/api/v1`;
    }
    
    // Default to proxy for other cases
    return '/api/v1';
  } else {
    // Server-side: use localhost
    return 'http://localhost:8000/api/v1';
  }
};

const API_BASE_URL = getApiBaseUrl();

class ApiClient {
  private baseURL: string;
  private token: string | null = null;
  private tokenExpiry: number | null = null;
  private activeControllers: Set<AbortController> = new Set();
  private cache: Map<string, { data: any; timestamp: number; ttl: number }> = new Map();
  private pendingRequests: Map<string, Promise<any>> = new Map();

  constructor(baseURL: string = API_BASE_URL) {
    this.baseURL = baseURL;
    console.log('API Client initialized with baseURL:', this.baseURL);
    console.log('🌐 Current location:', typeof window !== 'undefined' ? `${window.location.hostname}:${window.location.port}` : 'server-side');
    // Get token from localStorage on initialization (client-side only)
    if (typeof window !== 'undefined') {
      this.token = localStorage.getItem('access_token');
      const expiry = localStorage.getItem('token_expiry');
      this.tokenExpiry = expiry ? parseInt(expiry, 10) : null;
      
      // Check if token is expired
      if (this.token && this.tokenExpiry && Date.now() > this.tokenExpiry) {
        console.log('Token expired, clearing authentication');
        this.clearToken();
      }
      
      console.log('API Client initialized with token:', this.token ? 'present' : 'not present');
    } else {
      console.log('API Client initialized on server side - no token access');
      this.token = null;
      this.tokenExpiry = null;
    }
  }

  private getCacheKey(endpoint: string, options: RequestInit): string {
    const method = options.method || 'GET';
    const body = options.body ? JSON.stringify(options.body) : '';
    return `${method}:${endpoint}:${body}`;
  }

  private getCachedData<T>(cacheKey: string): ApiResponse<T> | null {
    const cached = this.cache.get(cacheKey);
    if (cached && Date.now() - cached.timestamp < cached.ttl) {
      console.log('🚀 Cache hit for:', cacheKey);
      return cached.data;
    }
    if (cached) {
      this.cache.delete(cacheKey);
    }
    return null;
  }

  private setCachedData<T>(cacheKey: string, data: ApiResponse<T>, ttl: number = 30000): void {
    this.cache.set(cacheKey, {
      data,
      timestamp: Date.now(),
      ttl
    });
    console.log('💾 Cached data for:', cacheKey);
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {},
    retryCount: number = 0,
    timeoutMs: number = 60000, // 60 second timeout for AI requests
    cacheTtl: number = 0 // Cache TTL in milliseconds, 0 = no cache
  ): Promise<ApiResponse<T>> {
    const url = `${this.baseURL}${endpoint}`;
    const requestKey = this.getCacheKey(endpoint, options);
    
    // Check cache for GET requests
    if (cacheTtl > 0 && (!options.method || options.method === 'GET')) {
      const cachedData = this.getCachedData<T>(requestKey);
      if (cachedData) {
        return cachedData;
      }
    }
    
    // Check for pending requests to avoid duplicates (skip for POST requests)
    if (this.pendingRequests.has(requestKey) && (!options.method || options.method === 'GET')) {
      console.log('🔄 Reusing pending request for:', requestKey);
      return this.pendingRequests.get(requestKey)!;
    }
    
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      ...(options.headers as Record<string, string>),
    };

    // Check if token is expired and try to refresh
    if (this.token && this.tokenExpiry && Date.now() > this.tokenExpiry) {
      console.log('🔄 Token expired, attempting refresh...');
      await this.attemptTokenRefresh();
    }

    if (this.token) {
      headers.Authorization = `Bearer ${this.token}`;
      console.log('🔍 DEBUG: Using token:', this.token.substring(0, 50) + '...');
    } else {
      console.log('🔍 DEBUG: No token available');
    }

    console.log('Making API request to:', url);
    
    // Create AbortController for timeout and cancellation
    const controller = new AbortController();
    this.activeControllers.add(controller);
    
    const timeoutId = setTimeout(() => {
      console.log(`⏰ Request timeout after ${timeoutMs}ms for:`, url);
      controller.abort();
    }, timeoutMs);
    
    // Create the request promise
    const requestPromise = this.executeRequest<T>(url, headers, options, controller, timeoutId, timeoutMs, requestKey, cacheTtl, retryCount);
    
    // Store the pending request (only for GET requests)
    if (!options.method || options.method === 'GET') {
      this.pendingRequests.set(requestKey, requestPromise);
    }
    
    try {
      const result = await requestPromise;
      return result;
    } finally {
      // Clean up pending request (only for GET requests)
      if (!options.method || options.method === 'GET') {
        this.pendingRequests.delete(requestKey);
      }
    }
  }

  private async executeRequest<T>(
    url: string,
    headers: Record<string, string>,
    options: RequestInit,
    controller: AbortController,
    timeoutId: NodeJS.Timeout,
    timeoutMs: number,
    requestKey: string,
    cacheTtl: number,
    retryCount: number = 0
  ): Promise<ApiResponse<T>> {
    try {
      const response = await fetch(url, {
        ...options,
        headers,
        signal: controller.signal, // Enable request cancellation
      });

      // Clear timeout since request completed
      clearTimeout(timeoutId);
      this.activeControllers.delete(controller);

      // If we get a 401/403 and have a refresh token, try to refresh
      if ((response.status === 401 || response.status === 403) && retryCount === 0 && typeof window !== 'undefined') {
        console.log(`Got ${response.status}, attempting token refresh...`);
        const refreshSuccess = await this.attemptTokenRefresh();
        if (refreshSuccess) {
          console.log('Token refreshed, retrying request...');
          // Retry the request with the new token
          const endpoint = url.replace(this.baseURL, '');
          return this.request<T>(endpoint, options, retryCount + 1, timeoutMs, cacheTtl);
        } else {
          console.log('Token refresh failed, redirecting to login...');
          // Clear tokens and redirect to login
          this.clearToken();
          if (typeof window !== 'undefined') {
            window.location.href = '/login';
          }
        }
      }

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        console.error('🔍 API Error Details:', {
          status: response.status,
          statusText: response.statusText,
          errorData: errorData,
          url: url
        });
        throw new Error(JSON.stringify(errorData) || `HTTP error! status: ${response.status}`);
      }

      // Log raw response text for debugging
      const responseText = await response.text();
      console.log('🔍 RAW RESPONSE TEXT:', responseText);
      
      // Parse JSON from text
      const data = JSON.parse(responseText);
      console.log('🔍 PARSED JSON DATA:', data);
      
      // Cache successful GET responses
      if (cacheTtl > 0 && (!options.method || options.method === 'GET')) {
        this.setCachedData(requestKey, data, cacheTtl);
      }
      
      return data;
    } catch (error) {
      // Clear timeout in case of error
      clearTimeout(timeoutId);
      this.activeControllers.delete(controller);
      
      // Handle AbortError (timeout or cancellation)
      if (error instanceof Error && error.name === 'AbortError') {
        console.error('⏰ Request aborted (timeout or cancellation):', url);
        throw new Error(`Request timed out after ${timeoutMs}ms. Please check your connection and try again.`);
      }
      
      console.error('API request failed:', error);
      console.error('Request URL:', url);
      console.error('Request headers:', headers);
      throw error;
    }
  }

  // Authentication methods
  async login(credentials: LoginRequest): Promise<ApiResponse<LoginResponse>> {
    const response = await this.request<LoginResponse>('/users/login', {
      method: 'POST',
      body: JSON.stringify(credentials),
    });
    
    // Store token for future requests
    if (response.data.access_token) {
      this.token = response.data.access_token;
      if (typeof window !== 'undefined') {
        localStorage.setItem('access_token', response.data.access_token);
        localStorage.setItem('refresh_token', response.data.refresh_token);
      }
    }
    
    return response;
  }

  async register(userData: RegisterRequest): Promise<ApiResponse<{ message: string }>> {
    return this.request<{ message: string }>('/users/register', {
      method: 'POST',
      body: JSON.stringify(userData),
    });
  }

  async getCurrentUser(): Promise<ApiResponse<UserProfile>> {
    try {
      return await this.request<UserProfile>('/users/me');
    } catch (error) {
      // Return a failed response instead of throwing
      return {
        success: false,
        message: error instanceof Error ? error.message : 'Failed to get user profile',
        data: null as any
      };
    }
  }

  async updateUser(userData: Partial<UserProfile>): Promise<ApiResponse<UserProfile>> {
    return this.request<UserProfile>('/users/me', {
      method: 'PUT',
      body: JSON.stringify(userData),
    });
  }

  async getUserEmail(): Promise<ApiResponse<{ email: string }>> {
    return this.request<{ email: string }>('/users/email', {
      method: 'GET',
    });
  }

  // 2FA Methods
  async setupTwoFactor(): Promise<ApiResponse<{ qr_code: string; secret: string; backup_codes: string[] }>> {
    return this.request<{ qr_code: string; secret: string; backup_codes: string[] }>('/users/2fa/setup', {
      method: 'POST',
    });
  }

  async verifyTwoFactor(token: string): Promise<ApiResponse<{ enabled: boolean }>> {
    return this.request<{ enabled: boolean }>('/users/2fa/verify', {
      method: 'POST',
      body: JSON.stringify({ token }),
    });
  }

  async disableTwoFactor(password: string): Promise<ApiResponse<{ enabled: boolean }>> {
    return this.request<{ enabled: boolean }>('/users/2fa/disable', {
      method: 'POST',
      body: JSON.stringify({ password }),
    });
  }

  async getTwoFactorStatus(): Promise<ApiResponse<{ enabled: boolean; has_backup_codes: boolean }>> {
    return this.request<{ enabled: boolean; has_backup_codes: boolean }>('/users/2fa/status', {
      method: 'GET',
    });
  }

  async changePassword(currentPassword: string, newPassword: string): Promise<ApiResponse<{ message: string }>> {
    return this.request<{ message: string }>('/users/change-password', {
      method: 'POST',
      body: JSON.stringify({
        current_password: currentPassword,
        new_password: newPassword,
      }),
    });
  }

  async refreshToken(refreshToken: string): Promise<ApiResponse<LoginResponse>> {
    return this.request<LoginResponse>('/users/refresh-token', {
      method: 'POST',
      body: JSON.stringify({
        refresh_token: refreshToken,
      }),
    });
  }

  private async attemptTokenRefresh(): Promise<boolean> {
    try {
      const refreshToken = localStorage.getItem('refresh_token');
      if (!refreshToken) {
        console.log('❌ No refresh token available');
        this.clearToken();
        return false;
      }

      console.log('🔄 Attempting token refresh...');
      const response = await this.refreshToken(refreshToken);
      
      if (response.success && response.data) {
        console.log('✅ Token refreshed successfully');
        this.setToken(
          response.data.access_token,
          response.data.expires_in,
          localStorage.getItem('remember_me') === 'true'
        );
        localStorage.setItem('refresh_token', response.data.refresh_token);
        return true;
      } else {
        console.log('❌ Token refresh failed:', response.message);
        this.clearToken();
        return false;
      }
    } catch (error) {
      console.error('❌ Token refresh error:', error);
      this.clearToken();
      return false;
    }
  }

  // Task methods
  async getTasks(filters?: {
    status?: string;
    priority?: string;
    category?: string;
    tags?: string[];
    due_before?: string;
    due_after?: string;
    completed?: boolean;
    search?: string;
  }): Promise<ApiResponse<Task[]>> {
    const searchParams = new URLSearchParams();
    if (filters?.status) searchParams.append('status', filters.status);
    if (filters?.priority) searchParams.append('priority', filters.priority);
    if (filters?.category) searchParams.append('category', filters.category);
    if (filters?.tags && filters.tags.length > 0) searchParams.append('tags', filters.tags.join(','));
    if (filters?.due_before) searchParams.append('due_before', filters.due_before);
    if (filters?.due_after) searchParams.append('due_after', filters.due_after);
    if (filters?.completed !== undefined) searchParams.append('completed', filters.completed.toString());
    if (filters?.search) searchParams.append('search', filters.search);
    
    const queryString = searchParams.toString();
    const url = queryString ? `/tasks/?${queryString}` : '/tasks/';
    
    return this.request<Task[]>(url, {
      method: 'GET',
    }, 0, 15000, 30000); // 30 second cache for tasks
  }

  async getTask(id: string): Promise<ApiResponse<Task>> {
    return this.request<Task>(`/tasks/${id}`);
  }

  async createTask(task: TaskCreate): Promise<ApiResponse<Task>> {
    return this.request<Task>('/tasks/', {
      method: 'POST',
      body: JSON.stringify(task),
    });
  }

  async updateTask(id: string, task: TaskUpdate): Promise<ApiResponse<Task>> {
    return this.request<Task>(`/tasks/${id}`, {
      method: 'PUT',
      body: JSON.stringify(task),
    });
  }

  async deleteTask(id: string): Promise<ApiResponse<{ message: string }>> {
    return this.request<{ message: string }>(`/tasks/${id}`, {
      method: 'DELETE',
    });
  }


  // Habit methods
  async getHabits(params?: { category?: string; status?: string; is_active?: boolean; bypassCache?: boolean }): Promise<ApiResponse<Habit[]>> {
    const searchParams = new URLSearchParams();
    if (params?.category) searchParams.append('category', params.category);
    if (params?.status) searchParams.append('status', params.status);
    if (params?.is_active !== undefined) searchParams.append('is_active', params.is_active.toString());
    
    const queryString = searchParams.toString();
    const url = queryString ? `/habits/?${queryString}` : '/habits/';
    const cacheTtl = params?.bypassCache ? 0 : 30000; // 0 = no cache, 30000 = 30 second cache
    return this.request<Habit[]>(url, {}, 0, 15000, cacheTtl);
  }

  async getHabit(id: string): Promise<ApiResponse<Habit>> {
    return this.request<Habit>(`/habits/${id}`);
  }

  async createHabit(habit: HabitCreate): Promise<ApiResponse<Habit>> {
    return this.request<Habit>('/habits/', {
      method: 'POST',
      body: JSON.stringify(habit),
    });
  }

  async updateHabit(id: string, habit: HabitUpdate): Promise<ApiResponse<Habit>> {
    return this.request<Habit>(`/habits/${id}`, {
      method: 'PUT',
      body: JSON.stringify(habit),
    });
  }

  async deleteHabit(id: string): Promise<ApiResponse<{ message: string }>> {
    return this.request<{ message: string }>(`/habits/${id}`, {
      method: 'DELETE',
    });
  }

  async completeHabit(id: string, completion: HabitCompletionCreate): Promise<ApiResponse<HabitCompletion>> {
    return this.request<HabitCompletion>(`/habits/${id}/complete`, {
      method: 'POST',
      body: JSON.stringify(completion),
    });
  }


  // Habit Template methods
  async getHabitTemplates(): Promise<ApiResponse<any[]>> {
    return this.request<any[]>('/habit-templates/');
  }

  async getHabitTemplate(id: string): Promise<ApiResponse<any>> {
    return this.request<any>(`/habit-templates/${id}`);
  }

  async createHabitFromTemplate(templateId: string): Promise<ApiResponse<any>> {
    return this.request<any>(`/habit-templates/${templateId}/create-habit`, {
      method: 'POST',
    });
  }

  async getHabitTemplateCategories(): Promise<ApiResponse<string[]>> {
    return this.request<string[]>('/habit-templates/categories');
  }

  async getHabitTemplateTags(): Promise<ApiResponse<string[]>> {
    return this.request<string[]>('/habit-templates/tags');
  }

  async searchHabitTemplates(query: string): Promise<ApiResponse<any[]>> {
    const params = new URLSearchParams({ q: query });
    return this.request<any[]>(`/habit-templates/search?${params.toString()}`);
  }

  async getHabitTemplatesByCategory(category: string): Promise<ApiResponse<any[]>> {
    return this.request<any[]>(`/habit-templates/category/${category}`);
  }

  async getHabitTemplatesByTag(tag: string): Promise<ApiResponse<any[]>> {
    return this.request<any[]>(`/habit-templates/tag/${tag}`);
  }

  // Habit History methods
  async getHabitHistory(habitId: string, days: number = 30): Promise<ApiResponse<any[]>> {
    const params = new URLSearchParams({ days: days.toString() });
    return this.request<any[]>(`/habits/${habitId}/history?${params.toString()}`);
  }

  async getRecentHabitCompletions(days: number = 7): Promise<ApiResponse<any[]>> {
    const params = new URLSearchParams({ days: days.toString() });
    return this.request<any[]>(`/habits/completions/recent?${params.toString()}`);
  }

  async getHabitAnalytics(): Promise<ApiResponse<any>> {
    return this.request<any>('/habits/analytics/overview');
  }

  async getTaskAnalytics(timeframe: string = 'week'): Promise<ApiResponse<any>> {
    const params = new URLSearchParams({ timeframe });
    return this.request<any>(`/tasks/analytics?${params.toString()}`);
  }

  // Advanced habit filtering and search methods
  async searchHabits(query: string): Promise<ApiResponse<Habit[]>> {
    const params = new URLSearchParams({ q: query });
    return this.request<Habit[]>(`/habits/search?${params.toString()}`);
  }

  async filterHabits(filters: {
    category?: string;
    status?: string;
    frequency?: string;
    is_active?: boolean;
    min_streak?: number;
    max_streak?: number;
  }): Promise<ApiResponse<Habit[]>> {
    const params = new URLSearchParams();
    Object.entries(filters).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        params.append(key, value.toString());
      }
    });
    return this.request<Habit[]>(`/habits/filter?${params.toString()}`);
  }

  async getHabitStats(habitId: string): Promise<ApiResponse<any>> {
    return this.request<any>(`/habits/${habitId}/stats`);
  }

  // Goal methods
  async getGoals(): Promise<ApiResponse<Goal[]>> {
    return this.request<Goal[]>('/goals/');
  }

  async getGoal(id: string): Promise<ApiResponse<Goal>> {
    return this.request<Goal>(`/goals/${id}`);
  }

  async createGoal(goal: GoalCreate): Promise<ApiResponse<Goal>> {
    return this.request<Goal>('/goals/', {
      method: 'POST',
      body: JSON.stringify(goal),
    });
  }

  async updateGoal(id: string, goal: GoalUpdate): Promise<ApiResponse<Goal>> {
    return this.request<Goal>(`/goals/${id}`, {
      method: 'PUT',
      body: JSON.stringify(goal),
    });
  }

  async deleteGoal(id: string): Promise<ApiResponse<{ message: string }>> {
    return this.request<{ message: string }>(`/goals/${id}`, {
      method: 'DELETE',
    });
  }

  // Milestone methods
  async createMilestone(goalId: string, milestone: MilestoneCreate): Promise<ApiResponse<Milestone>> {
    return this.request<Milestone>(`/goals/${goalId}/milestones`, {
      method: 'POST',
      body: JSON.stringify(milestone),
    });
  }

  async getGoalMilestones(goalId: string): Promise<ApiResponse<Milestone[]>> {
    return this.request<Milestone[]>(`/goals/${goalId}/milestones`);
  }

  async updateMilestone(milestoneId: string, milestone: MilestoneUpdate): Promise<ApiResponse<Milestone>> {
    return this.request<Milestone>(`/goals/milestones/${milestoneId}`, {
      method: 'PUT',
      body: JSON.stringify(milestone),
    });
  }

  async deleteMilestone(milestoneId: string): Promise<ApiResponse<{ message: string }>> {
    return this.request<{ message: string }>(`/goals/milestones/${milestoneId}`, {
      method: 'DELETE',
    });
  }

  async toggleMilestone(milestoneId: string): Promise<ApiResponse<Milestone>> {
    return this.request<Milestone>(`/goals/milestones/${milestoneId}/toggle`, {
      method: 'POST',
    });
  }

  // Mood methods
  async getMoodEntries(): Promise<ApiResponse<MoodEntry[]>> {
    return this.request<MoodEntry[]>('/mood/');
  }

  async getMoodEntry(id: string): Promise<ApiResponse<MoodEntry>> {
    return this.request<MoodEntry>(`/mood/${id}`);
  }

  async createMoodEntry(mood: MoodEntryCreate): Promise<ApiResponse<MoodEntry>> {
    return this.request<MoodEntry>('/mood/', {
      method: 'POST',
      body: JSON.stringify(mood),
    });
  }

  async updateMoodEntry(id: string, mood: MoodEntryUpdate): Promise<ApiResponse<MoodEntry>> {
    return this.request<MoodEntry>(`/mood/${id}`, {
      method: 'PUT',
      body: JSON.stringify(mood),
    });
  }

  async deleteMoodEntry(id: string): Promise<ApiResponse<{ message: string }>> {
    return this.request<{ message: string }>(`/mood/${id}`, {
      method: 'DELETE',
    });
  }

  // AI Chat methods
  async chatWithKaori(message: ChatMessage): Promise<ApiResponse<ChatResponse>> {
    return this.request<ChatResponse>('/enhanced-ai-chat/chat', {
      method: 'POST',
      body: JSON.stringify(message),
    });
  }

  // Voice methods
  async speechToText(audioFile: File): Promise<ApiResponse<VoiceResponse>> {
    const formData = new FormData();
    formData.append('audio_file', audioFile);
    
    return this.request<VoiceResponse>('/voice/speech-to-text', {
      method: 'POST',
      body: formData,
      headers: {}, // Let browser set Content-Type for FormData
    });
  }

  async textToSpeech(text: string, voiceId?: string): Promise<ApiResponse<VoiceResponse>> {
    const params = new URLSearchParams({ text });
    if (voiceId) params.append('voice_id', voiceId);
    
    return this.request<VoiceResponse>(`/voice/text-to-speech?${params.toString()}`);
  }

  async getAvailableVoices(): Promise<ApiResponse<any[]>> {
    return this.request<any[]>('/voice/voices');
  }

  // Category and Tag methods
  async getCategories(): Promise<ApiResponse<CategoryOption[]>> {
    return this.request<CategoryOption[]>('/categories/categories');
  }

  async getTagSuggestions(query: string = '', limit: number = 10): Promise<ApiResponse<string[]>> {
    const params = new URLSearchParams();
    if (query) params.append('query', query);
    if (limit !== 10) params.append('limit', limit.toString());
    
    const queryString = params.toString();
    return this.request<string[]>(`/categories/tags/suggestions${queryString ? `?${queryString}` : ''}`);
  }

  async getPopularTags(limit: number = 20): Promise<ApiResponse<TagSuggestion[]>> {
    const params = new URLSearchParams();
    if (limit !== 20) params.append('limit', limit.toString());
    
    const queryString = params.toString();
    return this.request<TagSuggestion[]>(`/categories/tags/popular${queryString ? `?${queryString}` : ''}`);
  }


  // Generic methods for custom endpoints
  async get<T>(endpoint: string): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint);
  }

  async post<T>(endpoint: string, data?: any): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, {
      method: 'POST',
      body: data ? JSON.stringify(data) : undefined,
    });
  }

  async put<T>(endpoint: string, data?: any): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, {
      method: 'PUT',
      body: data ? JSON.stringify(data) : undefined,
    });
  }

  async delete<T>(endpoint: string): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, {
      method: 'DELETE',
    });
  }

  // Utility methods
  setToken(token: string, expiresIn: number = 3600, rememberMe: boolean = false) {
    this.token = token;
    // Calculate expiry time (expiresIn is in seconds, convert to milliseconds)
    // If rememberMe is true, extend the session to 30 days, otherwise use the provided expiresIn
    const sessionDuration = rememberMe ? (30 * 24 * 60 * 60) : expiresIn; // 30 days vs provided duration
    this.tokenExpiry = Date.now() + (sessionDuration * 1000);
    
    if (typeof window !== 'undefined') {
      localStorage.setItem('access_token', token);
      localStorage.setItem('token_expiry', this.tokenExpiry.toString());
      localStorage.setItem('remember_me', rememberMe.toString());
    }
  }

  clearToken() {
    this.token = null;
    this.tokenExpiry = null;
    if (typeof window !== 'undefined') {
      localStorage.removeItem('access_token');
      localStorage.removeItem('refresh_token');
      localStorage.removeItem('token_expiry');
      localStorage.removeItem('remember_me');
    }
  }

  // Cancel all active requests
  cancelAllRequests() {
    console.log(`🚫 Cancelling ${this.activeControllers.size} active requests`);
    this.activeControllers.forEach(controller => {
      controller.abort();
    });
    this.activeControllers.clear();
  }

  // Force token validation and refresh if needed
  async validateAndRefreshToken(): Promise<boolean> {
    if (!this.token) {
      console.log('❌ No token available');
      return false;
    }

    // Check if token is expired
    if (this.tokenExpiry && Date.now() > this.tokenExpiry) {
      console.log('🔄 Token expired, refreshing...');
      return await this.attemptTokenRefresh();
    }

    // Test token with a simple API call
    try {
      console.log('🔍 Testing token validity...');
      const response = await fetch(`${this.baseURL}/users/me`, {
        headers: {
          'Authorization': `Bearer ${this.token}`,
          'Content-Type': 'application/json',
        },
      });

      if (response.ok) {
        console.log('✅ Token is valid');
        return true;
      } else if (response.status === 401 || response.status === 403) {
        console.log('🔄 Token invalid, attempting refresh...');
        return await this.attemptTokenRefresh();
      } else {
        console.log('⚠️ Token validation failed with status:', response.status);
        return false;
      }
    } catch (error) {
      console.error('❌ Token validation error:', error);
      return false;
    }
  }

  // Force token refresh (for debugging)
  async forceTokenRefresh(): Promise<boolean> {
    console.log('🔄 Forcing token refresh...');
    return await this.attemptTokenRefresh();
  }

  isAuthenticated(): boolean {
    // Check if token exists and is not expired
    const isAuth = !!this.token && (!this.tokenExpiry || Date.now() < this.tokenExpiry);
    
    // If token is expired, clear it
    if (this.token && this.tokenExpiry && Date.now() >= this.tokenExpiry) {
      console.log('Token expired during authentication check, clearing');
      this.clearToken();
    }
    
    console.log('isAuthenticated check:', isAuth, 'token:', this.token ? 'present' : 'not present', 'expiry:', this.tokenExpiry);
    return isAuth;
  }
}

// Export singleton instance
export const apiClient = new ApiClient();
export default apiClient;
