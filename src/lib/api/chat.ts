import { apiClient } from './client';

export interface ChatMessage {
  id: string;
  text: string;
  sender: 'kaori' | 'user';
  timestamp: Date;
  isVoice?: boolean;
  isError?: boolean;
}

export interface ChatResponse {
  success: boolean;
  message: string;
  action_type: string;
  session_id: string;
  ai_mode_used: string;
  memory_features?: any;
  error?: string;
}

export interface ChatRequest {
  message: string;
  session_id: string;
  ai_mode?: 'auto' | 'basic' | 'phase2' | 'phase3';
  use_memory?: boolean;
  use_rag?: boolean;
}

class ChatApi {
  private baseUrl = '/ai';

  async sendMessage(request: ChatRequest): Promise<ChatResponse> {
    try {
      console.log('🔍 Chat API request:', request);
      const response = await apiClient.post(`${this.baseUrl}/chat`, request);
      console.log('🔍 Chat API response:', response);
      console.log('🔍 Response data:', response.data);
      console.log('🔍 Response type:', typeof response);
      
      // Handle both response.data and direct response
      const responseData = response.data || response;
      console.log('🔍 Using response data:', responseData);
      
      return responseData as ChatResponse;
    } catch (error: any) {
      console.error('Chat API error:', error);
      return {
        success: false,
        message: 'Sorry, I encountered an error. Please try again.',
        action_type: 'error',
        session_id: request.session_id,
        ai_mode_used: 'basic',
        error: error.response?.data?.detail || error.message
      };
    }
  }

  generateSessionId(): string {
    return `chat-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
  }

  createUserMessage(text: string, isVoice = false): ChatMessage {
    return {
      id: Date.now().toString(),
      text,
      sender: 'user',
      timestamp: new Date(),
      isVoice
    };
  }

  createKaoriMessage(response: ChatResponse, messageId?: string): ChatMessage {
    return {
      id: messageId || (Date.now() + 1).toString(),
      text: response.message,
      sender: 'kaori',
      timestamp: new Date()
    };
  }
}

export const chatApi = new ChatApi();
