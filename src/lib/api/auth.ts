/**
 * Authentication API client
 * Handles all authentication-related API calls to the backend
 */

import { apiClient } from './client';

// Types for authentication
export interface LoginRequest {
  email: string;
  password: string;
  remember_me?: boolean;
}

export interface RegisterRequest {
  email: string;
  password: string;
  full_name: string;
}

export interface LoginResponse {
  user: {
    id: string;
    email: string;
    full_name: string;
    avatar_url?: string;
    is_active: boolean;
    is_verified: boolean;
    created_at: string;
    updated_at: string;
  };
  access_token: string;
  token_type: string;
  refresh_token: string;
  expires_in: number;
}

export interface UserProfile {
  id: string;
  full_name: string;
  username?: string;
  bio?: string;
  avatar_url?: string;
  is_active: boolean;
  is_verified: boolean;
  two_factor_enabled?: boolean;
  two_factor_secret?: string;
  backup_codes?: string[];
  onboarding_completed?: boolean;
  onboarding_data?: {
    primary_motivation?: string;
    energy_pattern?: string;
    current_mood?: string;
    preferred_name?: string;
    main_goal?: string;
  };
  created_at: string;
  updated_at: string;
}

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

export class AuthApiClient {
  private apiClient = apiClient;

  /**
   * Register a new user
   */
  async register(userData: RegisterRequest): Promise<ApiResponse<LoginResponse>> {
    const response = await this.apiClient.register(userData as any);
    return response as any;
  }

  /**
   * Login user
   */
  async login(credentials: LoginRequest): Promise<ApiResponse<LoginResponse>> {
    const response = await this.apiClient.login(credentials);
    return response as any;
  }

  /**
   * Get current user profile
   */
  async getCurrentUser(): Promise<ApiResponse<UserProfile>> {
    const response = await this.apiClient.getCurrentUser();
    return response as any;
  }

  /**
   * Update user profile
   */
  async updateProfile(userData: Partial<UserProfile>): Promise<ApiResponse<UserProfile>> {
    const response = await this.apiClient.updateUser(userData);
    return response as any;
  }

  /**
   * Get user email
   */
  async getUserEmail(): Promise<ApiResponse<{ email: string }>> {
    const response = await this.apiClient.getUserEmail();
    return response;
  }

  /**
   * Validate and refresh token if needed
   */
  async validateAndRefreshToken(): Promise<boolean> {
    return this.apiClient.validateAndRefreshToken();
  }

  /**
   * Force token refresh
   */
  async forceTokenRefresh(): Promise<boolean> {
    return this.apiClient.forceTokenRefresh();
  }

  /**
   * Setup Two-Factor Authentication
   */
  async setupTwoFactor(): Promise<ApiResponse<{ qr_code: string; secret: string; backup_codes: string[] }>> {
    const response = await this.apiClient.setupTwoFactor();
    return response;
  }

  /**
   * Verify Two-Factor Authentication setup
   */
  async verifyTwoFactor(token: string): Promise<ApiResponse<{ enabled: boolean }>> {
    const response = await this.apiClient.verifyTwoFactor(token);
    return response;
  }

  /**
   * Disable Two-Factor Authentication
   */
  async disableTwoFactor(password: string): Promise<ApiResponse<{ enabled: boolean }>> {
    const response = await this.apiClient.disableTwoFactor(password);
    return response;
  }

  /**
   * Get Two-Factor Authentication status
   */
  async getTwoFactorStatus(): Promise<ApiResponse<{ enabled: boolean; has_backup_codes: boolean }>> {
    const response = await this.apiClient.getTwoFactorStatus();
    return response;
  }

  /**
   * Change password
   */
  async changePassword(currentPassword: string, newPassword: string): Promise<ApiResponse<{ message: string }>> {
    const response = await this.apiClient.changePassword(currentPassword, newPassword);
    return response;
  }

  /**
   * Refresh access token using refresh token
   */
  async refreshToken(refreshToken: string): Promise<ApiResponse<LoginResponse>> {
    const response = await this.apiClient.refreshToken(refreshToken);
    return response as any;
  }

  /**
   * Logout user (clear tokens)
   */
  logout(): void {
    this.apiClient.clearToken();
  }

  /**
   * Set authentication token
   */
  setToken(token: string, expiresIn?: number, rememberMe?: boolean): void {
    this.apiClient.setToken(token, expiresIn, rememberMe);
  }

  /**
   * Check if user is authenticated
   */
  isAuthenticated(): boolean {
    return this.apiClient.isAuthenticated();
  }
}

// Export singleton instance
export const authApi = new AuthApiClient();
