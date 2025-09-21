import { useState, useCallback, useRef } from 'react';
import { ChatMessage, chatApi } from '@/lib/api/chat';

interface UseStreamingChatOptions {
  onMessageReceived?: (message: ChatMessage) => void;
  onMessageSent?: (message: ChatMessage) => void;
  onError?: (error: string) => void;
  onStreamingStart?: () => void;
  onStreamingComplete?: () => void;
}

interface UseStreamingChatReturn {
  messages: ChatMessage[];
  sendMessage: (text: string, isVoice?: boolean) => Promise<void>;
  isLoading: boolean;
  error: string | null;
  clearChat: () => void;
  sessionId: string;
  isStreaming: boolean;
  streamingProgress: number;
}

export function useStreamingChat({
  onMessageReceived,
  onMessageSent,
  onError,
  onStreamingStart,
  onStreamingComplete,
}: UseStreamingChatOptions = {}): UseStreamingChatReturn {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isStreaming, setIsStreaming] = useState(false);
  const [streamingProgress, setStreamingProgress] = useState(0);
  const [error, setError] = useState<string | null>(null);
  
  const sessionId = useRef(chatApi.generateSessionId()).current;
  const currentStreamingMessage = useRef<string>('');

  const sendMessage = useCallback(async (text: string, isVoice: boolean = false) => {
    if (!text.trim() || isLoading) return;

    setIsLoading(true);
    setIsStreaming(true); // Show typing indicator immediately
    setStreamingProgress(0);
    setError(null);

    // Add user message
    const userMessage = chatApi.createUserMessage(text, isVoice);
    setMessages(prev => [...prev, userMessage]);
    onMessageSent?.(userMessage);

    // Don't create empty message immediately - wait for streaming to start
    const streamingMessageId = (Date.now() + 1).toString();

    try {

      // Start streaming connection
      const token = localStorage.getItem('access_token');
      if (!token) {
        throw new Error('No authentication token found');
      }

      // Use the same API URL logic as the main API client
      const getStreamingBaseUrl = () => {
        // If NEXT_PUBLIC_API_URL is set, use it (for production)
        if (process.env.NEXT_PUBLIC_API_URL && process.env.NEXT_PUBLIC_API_URL !== '__NEXT_PUBLIC_API_URL__') {
          return process.env.NEXT_PUBLIC_API_URL;
        }
        
        if (typeof window !== 'undefined') {
          const hostname = window.location.hostname;
          
          // For production domain (kriyzen.com), use HTTPS API
          if (hostname === 'kriyzen.com') {
            return 'https://api.kriyzen.com/api/v1';
          }
          
          if (hostname !== 'localhost' && hostname !== '127.0.0.1') {
            return `http://${hostname}:8000/api/v1`;
          }
          return 'http://localhost:8000/api/v1';
        }
        return '/api/v1';
      };
      const baseUrl = getStreamingBaseUrl();
      const url = `${baseUrl}/streaming/stream`;
      
      currentStreamingMessage.current = '';

      // Send the message via POST with streaming response
      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({
          message: text,
          session_id: sessionId,
          ai_mode: 'auto',
          use_memory: true,
          use_rag: true
        })
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      // Check if response is streaming
      const contentType = response.headers.get('content-type');
      const isStreaming = contentType?.includes('text/event-stream') || contentType?.includes('text/plain');
      
      if (!isStreaming) {
        // Handle non-streaming response
        const data = await response.json();
        const message: ChatMessage = {
          id: streamingMessageId,
          text: data.message || 'Response received',
          sender: 'kaori',
          timestamp: new Date(),
        };
        setMessages(prev => [...prev, message]);
        setIsStreaming(false);
        setStreamingProgress(100);
        onStreamingComplete?.();
        return;
      }

      // Handle streaming response
      const reader = response.body?.getReader();
      if (!reader) {
        throw new Error('No response body reader available');
      }

      onStreamingStart?.();

      const decoder = new TextDecoder();
      let buffer = '';
      let messageCreated = false;

      // Add timeout for streaming
      const timeoutId = setTimeout(() => {
        console.warn('Streaming timeout - falling back to regular response');
        setIsStreaming(false);
        setStreamingProgress(100);
      }, 30000); // 30 second timeout

      while (true) {
        const { done, value } = await reader.read();
        if (done) {
          clearTimeout(timeoutId);
          break;
        }

        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split('\n');
        buffer = lines.pop() || '';

        for (const line of lines) {
          if (line.startsWith('data: ')) {
            const jsonString = line.slice(6).trim();
            try {
              
              // Skip empty lines or non-JSON content
              if (!jsonString || jsonString === '' || jsonString === '[DONE]') {
                continue;
              }
              
              // Validate JSON before parsing
              if (!jsonString.startsWith('{') && !jsonString.startsWith('[')) {
                console.warn('Skipping non-JSON line:', jsonString);
                continue;
              }
              
              const data = JSON.parse(jsonString);
              
              if (data.type === 'start') {
                // Connection established - create message now
                if (!messageCreated) {
                  const placeholderMessage: ChatMessage = {
                    id: streamingMessageId,
                    text: '',
                    sender: 'kaori',
                    timestamp: new Date(),
                  };
                  setMessages(prev => [...prev, placeholderMessage]);
                  messageCreated = true;
                }
                continue;
              } else if (data.type === 'typing') {
                // Typing indicator is handled by the UI component, not as a message
                continue;
              } else if (data.type === 'chunk') {
                // Create message if not created yet
                if (!messageCreated) {
                  const placeholderMessage: ChatMessage = {
                    id: streamingMessageId,
                    text: '',
                    sender: 'kaori',
                    timestamp: new Date(),
                  };
                  setMessages(prev => [...prev, placeholderMessage]);
                  messageCreated = true;
                }
                
                // Update streaming message
                currentStreamingMessage.current += data.content;
                setStreamingProgress(data.progress || 0);
                
                setMessages(prev => prev.map(msg => 
                  msg.id === streamingMessageId 
                    ? { ...msg, text: currentStreamingMessage.current }
                    : msg
                ));
              } else if (data.type === 'complete') {
                // Streaming complete
                setIsStreaming(false);
                setStreamingProgress(100);
                onStreamingComplete?.();
                
                // Update final message
                setMessages(prev => prev.map(msg => 
                  msg.id === streamingMessageId 
                    ? { ...msg, text: data.message }
                    : msg
                ));
                
                // Trigger message received callback
                const finalMessage: ChatMessage = {
                  id: streamingMessageId,
                  text: data.message,
                  sender: 'kaori',
                  timestamp: new Date(),
                };
                onMessageReceived?.(finalMessage);
              } else if (data.type === 'error') {
                // Handle error
                setIsStreaming(false);
                setStreamingProgress(0);
                setError(data.message);
                onError?.(data.message);
                
                // Create error message if not created yet
                if (!messageCreated) {
                  const errorMessage: ChatMessage = {
                    id: streamingMessageId,
                    text: data.message,
                    sender: 'kaori',
                    timestamp: new Date(),
                    isError: true
                  };
                  setMessages(prev => [...prev, errorMessage]);
                } else {
                  // Update existing message with error
                  setMessages(prev => prev.map(msg => 
                    msg.id === streamingMessageId 
                      ? { ...msg, text: data.message, isError: true }
                      : msg
                  ));
                }
              }
            } catch (parseError) {
              console.error('Error parsing SSE data:', parseError);
              console.error('Problematic line:', line);
              console.error('JSON string:', jsonString);
            }
          }
        }
      }

    } catch (err: any) {
      setIsStreaming(false);
      setStreamingProgress(0);
      const errorMessage = 'Sorry, I encountered an error. Please try again.';
      setError(errorMessage);
      onError?.(errorMessage);
      
      // Add error message
      const errorChatMessage: ChatMessage = {
        id: streamingMessageId,
        text: errorMessage,
        sender: 'kaori',
        timestamp: new Date(),
        isError: true
      };
      setMessages(prev => [...prev, errorChatMessage]);
    } finally {
      setIsLoading(false);
    }
  }, [isLoading, sessionId, onMessageReceived, onMessageSent, onError, onStreamingStart, onStreamingComplete]);

  const clearChat = useCallback(() => {
    setMessages([]);
    setError(null);
    setIsStreaming(false);
    setStreamingProgress(0);
  }, []);

  return {
    messages,
    sendMessage,
    isLoading,
    error,
    clearChat,
    sessionId,
    isStreaming,
    streamingProgress,
  };
}

