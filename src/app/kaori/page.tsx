'use client';

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { OnboardingWrapper } from '@/components/onboarding/onboarding-wrapper';
import { Button } from '@/components/ui/button';
import { KaoriAvatar } from '@/components/ui/kaori-avatar';
import { 
  SendIcon, 
  MicIcon, 
  MicOffIcon,
  SparklesIcon,
  SpeakerIcon,
  BrainIcon
} from 'lucide-react';
import { KaoriPageSkeleton } from '@/components/ui/advanced-skeletons';
import { useChat } from '@/lib/hooks/use-chat';
import { ChatMessage } from '@/lib/api/chat';
import { useAuth } from '@/lib/contexts/auth-context';

export default function KaoriPage() {
  const [inputValue, setInputValue] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const { user } = useAuth();

  // Use the real chat hook
  const {
    messages,
    isTyping,
    isLoading: chatLoading,
    error,
    sendMessage,
    sendVoiceMessage,
    quickSuggestions,
    memoryFeatures
  } = useChat({
    context: 'kaori',
    initialMessage: "Hello! I'm Kaori, your AI productivity coach. I'm here to help you achieve your goals through voice and text conversations. What would you like to work on today? ✨ Premium AI Coach"
  });

  useEffect(() => {
    // Simulate loading time
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async () => {
    if (!inputValue.trim() || isTyping || chatLoading) return;
    
    await sendMessage(inputValue);
    setInputValue('');
  };

  const handleVoiceInput = async () => {
    if (isListening) {
      // Stop listening
      setIsListening(false);
      // Simulate voice recognition result
      setTimeout(() => {
        setInputValue("Help me prioritize my tasks for today");
      }, 500);
    } else {
      // Start listening
      setIsListening(true);
      // Simulate listening for 3 seconds
      setTimeout(() => {
        setIsListening(false);
        setInputValue("I need help with my morning routine");
      }, 3000);
    }
  };

  const handleQuickSuggestion = (suggestion: string) => {
    setInputValue(suggestion);
  };

  if (isLoading) {
    return (
      <OnboardingWrapper>
        <KaoriPageSkeleton />
      </OnboardingWrapper>
    );
  }

  return (
    <OnboardingWrapper>
      <div className="h-screen bg-gray-50 dark:bg-gray-900 flex flex-col">
          {/* Header */}
          <div className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="py-4">
                <div className="flex items-center space-x-3">
                  <KaoriAvatar size="md" />
                  <div>
                    <h1 className="text-2xl font-semibold text-gray-900 dark:text-white">
                      Kaori
                    </h1>
                    <div className="flex items-center space-x-1 text-sm text-gray-600 dark:text-gray-400">
                      <div className="w-2 h-2 accent-bg rounded-full"></div>
                      <span>Online</span>
                      <span>•</span>
                      <SpeakerIcon className="h-3 w-3 accent-text-600 dark:accent-text-400" />
                      <span className="accent-text-600 dark:accent-text-400">Voice Ready</span>
                      {memoryFeatures && (
                        <>
                          <span>•</span>
                          <BrainIcon className="h-3 w-3 accent-text-600 dark:accent-text-400" />
                          <span className="accent-text-600 dark:accent-text-400">AI Enhanced</span>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Chat Interface */}
          <div className="flex-1 flex flex-col max-w-4xl mx-auto w-full">
            {/* Messages */}
            <div className="flex-1 overflow-y-auto px-4 py-6 space-y-6">
              <AnimatePresence>
                {messages.map((message) => (
                  <motion.div
                    key={message.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    className={`flex ${message.sender === 'kaori' ? 'justify-start' : 'justify-end'}`}
                  >
                    <div className={`flex items-start gap-4 max-w-[80%] ${message.sender === 'kaori' ? 'flex-row' : 'flex-row-reverse'}`}>
                      {message.sender === 'kaori' && (
                        <KaoriAvatar size="sm" />
                      )}
                      <div
                        className={`px-4 py-3 rounded-2xl text-sm ${
                          message.sender === 'kaori'
                            ? 'bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white'
                            : 'accent-bg text-white'
                        }`}
                      >
                        <p>{message.text}</p>
                        <div className={`text-xs mt-2 ${
                          message.sender === 'kaori' 
                            ? 'text-gray-500 dark:text-gray-400' 
                            : 'accent-text-100'
                        }`}>
                          {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </div>
                      </div>
                      {message.sender === 'user' && (
                        <div className="w-8 h-8 rounded-full overflow-hidden flex items-center justify-center">
                          {user?.avatar_url ? (
                            <img 
                              src={user.avatar_url} 
                              alt={user.full_name || 'User'} 
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <div className="w-full h-full bg-gray-300 dark:bg-gray-600 flex items-center justify-center">
                              <span className="text-sm font-semibold text-gray-700 dark:text-gray-200">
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
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex justify-start"
                >
                  <div className="flex items-start gap-3">
                    <KaoriAvatar size="sm" isTyping={true} />
                    <div className="px-4 py-3 rounded-2xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
                      <div className="flex items-center space-x-2">
                        <span className="text-sm text-gray-600 dark:text-gray-400">Kaori is thinking</span>
                        <div className="flex space-x-1">
                          {[0, 1, 2].map((i) => (
                            <motion.div
                              key={i}
                              className="w-1.5 h-1.5 bg-gray-500 rounded-full"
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

              {/* Error message */}
              {error && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex justify-start"
                >
                  <div className="px-4 py-3 rounded-2xl bg-red-100 dark:bg-red-900/20 border border-red-200 dark:border-red-800">
                    <p className="text-red-700 dark:text-red-300 text-sm">{error}</p>
                  </div>
                </motion.div>
              )}
              
              <div ref={messagesEndRef} />
            </div>

            {/* Memory Features Display */}
            {memoryFeatures && (
              <div className="px-6 py-3 border-t border-gray-200 dark:border-gray-700">
                <div className="flex items-center text-xs text-gray-600 dark:text-gray-400">
                  <BrainIcon className="h-3 w-3 mr-1" />
                  <span>{memoryFeatures}</span>
                </div>
              </div>
            )}

            {/* Quick Suggestions */}
            <div className="px-6 py-4 border-t border-gray-200 dark:border-gray-700">
              <div className="flex flex-wrap gap-2 mb-4">
                {quickSuggestions?.map((suggestion) => (
                  <Button
                    key={suggestion}
                    size="sm"
                    variant="outline"
                    className="text-xs h-8 px-3"
                    onClick={() => handleQuickSuggestion(suggestion)}
                  >
                    {suggestion}
                  </Button>
                ))}
              </div>
            </div>

            {/* Input Area - Sticky Footer */}
            <div className="flex-shrink-0 p-6 border-t border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800">
              <div className="flex items-end gap-3">
                {/* Voice Input Button */}
                <button
                  onClick={handleVoiceInput}
                  className={`h-10 w-10 rounded-full flex items-center justify-center ${
                    isListening 
                      ? 'bg-red-500 hover:bg-red-600 text-white animate-pulse' 
                      : 'accent-bg hover:opacity-90 text-white'
                  }`}
                >
                  {isListening ? (
                    <MicOffIcon className="h-5 w-5 text-white" />
                  ) : (
                    <MicIcon className="h-5 w-5 text-white" />
                  )}
                </button>

                {/* Text Input */}
                <div className="flex-1">
                  <textarea
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    placeholder={isListening ? "Listening..." : isTyping ? "Kaori is typing..." : "Message Kaori..."}
                    disabled={isTyping || chatLoading}
                    className="w-full px-4 py-3 text-sm border border-gray-300 dark:border-gray-600 rounded-2xl bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-accent-500 resize-none disabled:opacity-50 disabled:cursor-not-allowed"
                    rows={1}
                    style={{ minHeight: '48px', maxHeight: '120px' }}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && !e.shiftKey) {
                        e.preventDefault();
                        handleSendMessage();
                      }
                    }}
                  />
                </div>

                {/* Send Button */}
                <button
                  onClick={handleSendMessage}
                  disabled={!inputValue.trim() || isTyping || chatLoading}
                  className="h-10 w-10 rounded-full accent-bg hover:opacity-90 text-white flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {chatLoading ? (
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <SendIcon className="h-5 w-5 text-white" />
                  )}
                </button>
              </div>

              {/* Voice Status */}
              {isListening && (
                <div className="mt-3 flex items-center justify-center space-x-2 accent-text-600 dark:accent-text-400">
                  <div className="w-2 h-2 accent-bg rounded-full animate-pulse"></div>
                  <span className="text-sm">Listening... Speak now</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </OnboardingWrapper>
  );
}
