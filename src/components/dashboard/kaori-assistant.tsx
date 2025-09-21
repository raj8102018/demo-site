'use client';

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useDashboardData } from '@/lib/hooks/use-dashboard';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { KaoriAvatar } from '@/components/ui/kaori-avatar';
import { 
  SendIcon, 
  SparklesIcon, 
  LightbulbIcon,
  TrendingUpIcon,
  ClockIcon,
  BrainIcon
} from 'lucide-react';
import { useChat } from '@/lib/hooks/use-chat';
import { ChatMessage } from '@/lib/api/chat';
import { useAuth } from '@/lib/contexts/auth-context';

export function KaoriAssistant() {
  const { todaysTasks, todaysHabits } = useDashboardData();
  const [activeTask] = useState<any>(null); // For now, we'll use a placeholder
  const [inputValue, setInputValue] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const { user } = useAuth();

  // Use the real chat hook
  const {
    messages,
    isTyping,
    isLoading,
    error,
    sendMessage,
    quickSuggestions,
    memoryFeatures
  } = useChat({
    context: 'dashboard',
    initialMessage: "Hi! I'm here to help you stay focused and productive. What would you like to work on today?"
  });

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async () => {
    if (!inputValue.trim() || isTyping || isLoading) return;
    
    await sendMessage(inputValue);
    setInputValue('');
  };

  const handleQuickSuggestion = (suggestion: string) => {
    setInputValue(suggestion);
  };

  return (
    <div className="space-y-6 h-full flex flex-col">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
          Kaori Assistant
        </h2>
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 accent-bg rounded-full"></div>
          <span className="text-sm text-gray-600 dark:text-gray-400">Online</span>
        </div>
      </div>

      {/* Quick Insights */}
      <Card className="bg-gradient-to-r from-accent-50 to-accent-100 dark:from-accent-900/20 dark:to-accent-800/20 accent-border-200 dark:accent-border-700">
        <CardHeader className="pb-3">
          <CardTitle className="text-sm font-medium accent-text-800 dark:accent-text-200 flex items-center">
            <SparklesIcon className="h-4 w-4 mr-2" />
            Today's Insight
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm accent-text-700 dark:accent-text-300">
            {activeTask 
              ? `Focus on "${activeTask.title}" - it's your highest priority task today.`
              : "You have a clean slate today! Start by selecting a task to focus on."
            }
          </p>
          {memoryFeatures && (
            <div className="mt-2 flex items-center text-xs accent-text-600 dark:accent-text-400">
              <BrainIcon className="h-3 w-3 mr-1" />
              <span>{memoryFeatures}</span>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Error Display */}
      {error && (
        <Card className="border-red-200 dark:border-red-800 bg-red-50 dark:bg-red-900/20">
          <CardContent className="p-3">
            <p className="text-sm text-red-700 dark:text-red-300">{error}</p>
          </CardContent>
        </Card>
      )}

      {/* Chat Interface */}
      <Card className="flex flex-col flex-1 min-h-0">
        <CardHeader className="pb-3 flex-shrink-0">
          <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">
            Chat with Kaori
          </CardTitle>
        </CardHeader>
        <CardContent className="flex-1 flex flex-col p-0 min-h-0">
          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 min-h-0">
            <AnimatePresence>
              {messages.map((message) => (
                <motion.div
                  key={message.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className={`flex ${message.sender === 'kaori' ? 'justify-start' : 'justify-end'}`}
                >
                  <div className={`flex items-start gap-2 max-w-[80%] ${message.sender === 'kaori' ? 'flex-row' : 'flex-row-reverse'}`}>
                    {message.sender === 'kaori' && (
                      <KaoriAvatar size="sm" />
                    )}
                    <div
                      className={`px-3 py-2 rounded-lg text-sm ${
                        message.sender === 'kaori'
                          ? 'bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white'
                          : 'accent-bg text-white'
                      }`}
                    >
                      {message.text}
                    </div>
                    {message.sender === 'user' && (
                      <div className="w-6 h-6 rounded-full overflow-hidden flex items-center justify-center">
                        {user?.avatar_url ? (
                          <img 
                            src={user.avatar_url} 
                            alt={user.full_name || 'User'} 
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="w-full h-full bg-gray-300 dark:bg-gray-600 flex items-center justify-center">
                            <span className="text-xs font-semibold text-gray-700 dark:text-gray-200">
                              {user?.full_name?.charAt(0)?.toUpperCase() || 'U'}
                            </span>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
            
            {/* Typing indicator */}
            {isTyping && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex justify-start"
              >
                <div className="flex items-start gap-2">
                  <KaoriAvatar size="sm" isTyping={true} />
                  <div className="px-3 py-2 rounded-lg bg-gray-100 dark:bg-gray-700">
                    <div className="flex items-center space-x-2">
                      <span className="text-xs text-gray-600 dark:text-gray-400">Kaori is thinking</span>
                      <div className="flex space-x-1">
                        {[0, 1, 2].map((i) => (
                          <motion.div
                            key={i}
                            className="w-1 h-1 bg-gray-500 rounded-full"
                            animate={{
                              scale: [1, 1.2, 1],
                              opacity: [0.4, 1, 0.4],
                            }}
                            transition={{
                              duration: 0.6,
                              repeat: Infinity,
                              delay: i * 0.1,
                            }}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
            
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Suggestions */}
          <div className="p-3 border-t border-gray-200 dark:border-gray-700 flex-shrink-0">
            <div className="flex flex-wrap gap-1 mb-2">
              {quickSuggestions?.map((suggestion) => (
                <Button
                  key={suggestion}
                  size="sm"
                  variant="ghost"
                  className="text-xs h-6 px-2"
                  onClick={() => handleQuickSuggestion(suggestion)}
                >
                  {suggestion}
                </Button>
              ))}
            </div>
            
            {/* Input */}
            <div className="flex gap-2">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                placeholder={isTyping ? "Kaori is thinking..." : "Ask Kaori anything..."}
                disabled={isTyping || isLoading}
                className="flex-1 px-3 py-2 text-sm border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 accent-ring disabled:opacity-50 disabled:cursor-not-allowed"
              />
              <Button
                size="sm"
                onClick={handleSendMessage}
                disabled={!inputValue.trim() || isTyping || isLoading}
                className="px-3"
              >
                {isLoading ? (
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : (
                  <SendIcon className="h-4 w-4" />
                )}
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
