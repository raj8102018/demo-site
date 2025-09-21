/**
 * TypeScript types for backend API responses
 * Based on backend schema analysis
 */

// Base response wrapper from backend
export interface ApiResponse<T> {
  data: T;
  message: string;
  success: boolean;
}

// Authentication types
export interface LoginRequest {
  email: string;
  password: string;
  remember_me?: boolean;
}

export interface RegisterRequest {
  email: string;
  password: string;
  full_name: string;
  username: string;
  bio?: string;
}

export interface LoginResponse {
  user: UserProfile;
  access_token: string;
  token_type: string;
  refresh_token: string;
  expires_in: number;
}

export interface UserProfile {
  id: string;
  email?: string;
  full_name?: string;
  username?: string;
  bio?: string;
  avatar_url?: string;
  is_active?: boolean;
  is_verified?: boolean;
  created_at: string;
  updated_at: string;
}

// Task types
export enum TaskStatus {
  PENDING = "pending",
  IN_PROGRESS = "in_progress",
  COMPLETED = "completed",
  CANCELLED = "cancelled"
}

export enum TaskPriority {
  LOW = "low",
  MEDIUM = "medium",
  HIGH = "high",
  URGENT = "urgent"
}

export enum TaskCategory {
  WORK = "work",
  PERSONAL = "personal",
  HEALTH = "health",
  LEARNING = "learning",
  WELLNESS = "wellness",
  FITNESS = "fitness",
  MINDFULNESS = "mindfulness",
  FINANCE = "finance",
  HOME = "home",
  SOCIAL = "social",
  TRAVEL = "travel",
  HOBBY = "hobby",
  OTHER = "other"
}

export interface Task {
  id: string;
  user_id: string;
  title: string;
  description?: string;
  status: TaskStatus;
  priority: TaskPriority;
  category?: TaskCategory;
  tags?: string[];
  due_date?: string;
  estimated_duration?: string;
  actual_duration?: number;
  created_at: string;
  updated_at: string;
}

export interface TaskCreate {
  title: string;
  description?: string;
  status?: TaskStatus;
  priority?: TaskPriority;
  category?: TaskCategory;
  tags?: string[];
  due_date?: string;
  estimated_duration?: string;
  actual_duration?: number;
}

export interface TaskUpdate {
  title?: string;
  description?: string;
  status?: TaskStatus;
  priority?: TaskPriority;
  category?: TaskCategory;
  tags?: string[];
  due_date?: string;
  estimated_duration?: string;
  actual_duration?: number;
}


// Habit types
export enum HabitFrequency {
  DAILY = "daily",
  WEEKLY = "weekly",
  MONTHLY = "monthly",
  CUSTOM = "custom"
}

export enum HabitCategory {
  HEALTH = "health",
  PRODUCTIVITY = "productivity",
  LEARNING = "learning",
  WELLNESS = "wellness",
  PERSONAL = "personal",
  WORK = "work",
  FITNESS = "fitness",
  MINDFULNESS = "mindfulness"
}

export enum HabitStatus {
  ACTIVE = "active",
  PAUSED = "paused",
  COMPLETED = "completed",
  ARCHIVED = "archived"
}

export interface Habit {
  id: string;
  user_id: string;
  name: string;
  description?: string;
  category: HabitCategory;
  frequency: HabitFrequency;
  target_count: number;
  frequency_value?: number;
  reminder_time?: string;
  color: string;
  is_active: boolean;
  current_streak: number;
  longest_streak: number;
  total_completions: number;
  completion_rate: number;
  status: HabitStatus;
  created_at: string;
  updated_at: string;
  last_completed?: string;
  completion_status?: Record<string, any>; // JSON field for completion data
}

// Backend habit type (same as Habit but used for API responses)
export type BackendHabit = Habit;

export interface HabitCreate {
  name: string;
  description?: string;
  category: HabitCategory;
  frequency: HabitFrequency;
  target_count?: number;
  frequency_value?: number;
  reminder_time?: string;
  color?: string;
  is_active?: boolean;
}

export interface HabitUpdate {
  name?: string;
  description?: string;
  category?: HabitCategory;
  frequency?: HabitFrequency;
  target_count?: number;
  frequency_value?: number;
  reminder_time?: string;
  color?: string;
  is_active?: boolean;
}

export interface HabitCompletion {
  id: string;
  habit_id: string;
  user_id: string;
  completed_at: string;
  notes?: string;
  mood_score?: number;
  created_at: string;
}

export interface HabitCompletionCreate {
  habit_id: string;
  completed_at?: string;
  notes?: string;
  mood_score?: number;
}

// Milestone types
export interface Milestone {
  id: string;
  goal_id: string;
  title: string;
  completed: boolean;
  created_at: string;
  updated_at: string;
}

export interface MilestoneCreate {
  title: string;
  completed?: boolean;
}

export interface MilestoneUpdate {
  title?: string;
  completed?: boolean;
}

// Goal types
export interface Goal {
  id: string;
  user_id: string;
  title: string;
  description?: string;
  target_date?: string;
  progress_percentage: number;
  status: string;
  category?: string;
  created_at: string;
  updated_at: string;
  milestones?: Milestone[];
}

export interface GoalCreate {
  title: string;
  description?: string;
  target_date?: string;
  progress_percentage?: number;
  status?: string;
  category?: string;
}

export interface GoalUpdate {
  title?: string;
  description?: string;
  target_date?: string;
  progress_percentage?: number;
  status?: string;
  category?: string;
}

// Mood types
export interface MoodEntry {
  id: string;
  user_id: string;
  mood_score: number;
  mood_label?: string;
  notes?: string;
  activities?: string[];
  energy_level?: number;
  stress_level?: number;
  recorded_at: string;
  created_at: string;
  updated_at: string;
}

export interface MoodEntryCreate {
  mood_score: number;
  mood_label?: string;
  notes?: string;
  activities?: string[];
  energy_level?: number;
  stress_level?: number;
}

export interface MoodEntryUpdate {
  mood_score?: number;
  mood_label?: string;
  notes?: string;
  activities?: string[];
  energy_level?: number;
  stress_level?: number;
}

// AI Chat types
export interface ChatMessage {
  message: string;
  session_id?: string;
}

export interface ChatResponse {
  success: boolean;
  message: string;
  action_type: string;
  session_id: string;
  rag_confidence: number;
  memories_used: number;
}

// Voice types
export interface VoiceFeatures {
  speech_to_text: boolean;
  text_to_speech: boolean;
  available_voices: string[];
}

export interface VoiceResponse {
  text?: string;
  audio_url?: string;
  success: boolean;
  message?: string;
}

// Category and Tag types
export interface CategoryOption {
  value: string;
  label: string;
}

export interface TagSuggestion {
  tag: string;
  count?: number;
}

