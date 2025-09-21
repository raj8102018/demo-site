import { useState, useCallback, useRef, useEffect } from 'react';
import { ChatMessage, chatApi } from '@/lib/api/chat';
import { useMoodTracking } from './use-mood-tracking';

interface UseChatOptions {
  onMessageReceived?: (message: ChatMessage) => void;
  onMessageSent?: (message: ChatMessage) => void;
  onError?: (error: string) => void;
  context?: string;
  initialMessage?: string;
  onHabitChange?: () => void; // Callback for when habits are modified
}

interface UseChatReturn {
  messages: ChatMessage[];
  sendMessage: (text: string, isVoice?: boolean) => Promise<void>;
  isLoading: boolean;
  error: string | null;
  clearChat: () => void;
  sessionId: string;
  sendVoiceMessage?: (text: string) => Promise<void>;
  quickSuggestions?: string[];
  memoryFeatures?: string;
  isTyping: boolean;
  isStreaming: boolean;
  streamingProgress: number;
}

export function useChat({
  onMessageReceived,
  onMessageSent,
  onError,
  context = 'general',
  initialMessage,
  onHabitChange,
}: UseChatOptions = {}): UseChatReturn {
  const { recordConversationMood } = useMoodTracking();
  
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isTyping, setIsTyping] = useState(false);
  const [isStreaming, setIsStreaming] = useState(false);
  const [streamingProgress, setStreamingProgress] = useState(0);
  const sessionIdRef = useRef<string>(chatApi.generateSessionId());

  // Add initial message if provided
  useEffect(() => {
    if (initialMessage && messages.length === 0) {
      const initialChatMessage: ChatMessage = {
        id: 'initial',
        text: initialMessage,
        sender: 'kaori',
        timestamp: new Date(),
      };
      setMessages([initialChatMessage]);
    }
  }, [initialMessage, messages.length]);

  const sendMessage = useCallback(async (text: string, isVoice = false) => {
    if (!text.trim()) return;

    setIsLoading(true);
    setError(null);
    setIsTyping(true);

    try {
      // Create user message
      const userMessage = chatApi.createUserMessage(text, isVoice);
      console.log('🔍 Adding user message:', userMessage);
      setMessages(prev => {
        const newMessages = [...prev, userMessage];
        console.log('🔍 Updated messages with user message:', newMessages);
        return newMessages;
      });
      onMessageSent?.(userMessage);

      // Send to API
      const response = await chatApi.sendMessage({
        message: text,
        session_id: sessionIdRef.current,
        ai_mode: 'auto',
        use_memory: true,
        use_rag: true
      });

      console.log('🔍 API Response received:', response);

      // Create Kaori message
      const kaoriMessage = chatApi.createKaoriMessage(response);
      console.log('🔍 Adding Kaori message:', kaoriMessage);
      setMessages(prev => {
        const newMessages = [...prev, kaoriMessage];
        console.log('🔍 Updated messages:', newMessages);
        return newMessages;
      });
      
      // Check if Kaori mentioned habit changes
      if (kaoriMessage.sender === 'kaori') {
        const messageText = kaoriMessage.text.toLowerCase();
        if (messageText.includes('deleted') || messageText.includes('created') || messageText.includes('updated') || 
            messageText.includes('removed') || messageText.includes('added') || messageText.includes('modified')) {
          // Small delay to ensure the backend operation is complete
          setTimeout(() => {
            // Dispatch custom event for habit changes
            window.dispatchEvent(new CustomEvent('habitChanged'));
            onHabitChange?.();
          }, 1000);
        }
        
        // Check for mood-related conversations
        if (messageText.includes('how are you feeling') || messageText.includes('mood') || messageText.includes('energy') || 
            messageText.includes('feeling') || messageText.includes('emotion')) {
          console.log('💬 Mood-related conversation detected - triggering mood prompt');
          // Trigger mood prompt for conversational check-in
          window.dispatchEvent(new CustomEvent('showConversationMoodPrompt', {
            detail: { sessionId: sessionIdRef.current }
          }));
        }
      }
      
      onMessageReceived?.(kaoriMessage);
      
    } catch (err: any) {
      console.error('🔍 Error in sendMessage:', err);
      const errorMessage = 'Sorry, I encountered an error. Please try again.';
      setError(errorMessage);
      onError?.(errorMessage);
      
      // Add error message
      const errorChatMessage: ChatMessage = {
        id: Date.now().toString(),
        text: errorMessage,
        sender: 'kaori',
        timestamp: new Date(),
        isError: true
      };
      console.log('🔍 Adding error message:', errorChatMessage);
      setMessages(prev => {
        const newMessages = [...prev, errorChatMessage];
        console.log('🔍 Updated messages with error:', newMessages);
        return newMessages;
      });
    } finally {
      setIsLoading(false);
      setIsTyping(false);
      setIsStreaming(false);
      setStreamingProgress(0);
    }
  }, [onMessageReceived, onMessageSent, onError, onHabitChange]);

  const clearChat = useCallback(() => {
    setMessages([]);
    setError(null);
    sessionIdRef.current = chatApi.generateSessionId();
  }, []);

  const sendVoiceMessage = useCallback(async (text: string) => {
    await sendMessage(text, true);
  }, [sendMessage]);

  // Context-specific quick suggestions
  const getQuickSuggestions = (context: string): string[] => {
    const suggestions: Record<string, string[]> = {
      kaori: [
        "Help me plan my day",
        "I'm feeling unmotivated",
        "Review my goals",
        "Suggest a productivity tip",
        "Help me build a habit",
        "I need time management advice",
        "What are my goal statistics?",
        "Show me my habits progress",
        "Help me with task management"
      ],
      dashboard: [
        "Help me plan my day",
        "I'm feeling unmotivated", 
        "Review my goals",
        "Suggest a productivity tip"
      ],
      general: [
        "Hello",
        "How can you help me?",
        "What can you do?",
        "Tell me about yourself"
      ]
    };
    return suggestions[context] || suggestions.general;
  };

  const quickSuggestions = getQuickSuggestions(context);
  const memoryFeatures = "AI Enhanced • Memory Active";

  return {
    messages,
    sendMessage,
    isLoading,
    error,
    clearChat,
    sessionId: sessionIdRef.current,
    sendVoiceMessage,
    quickSuggestions,
    memoryFeatures,
    isTyping,
    isStreaming,
    streamingProgress,
  };
}