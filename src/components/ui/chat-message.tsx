'use client';

import React from 'react';
import { KaoriAvatar } from './kaori-avatar';
import { motion } from 'framer-motion';

interface ChatMessageProps {
  message: string;
  isKaori?: boolean;
  isTyping?: boolean;
  delay?: number;
  onComplete?: () => void;
}

export function ChatMessage({ 
  message, 
  isKaori = false, 
  isTyping = false, 
  delay = 0,
  onComplete 
}: ChatMessageProps) {
  const [displayedMessage, setDisplayedMessage] = React.useState('');
  const [isComplete, setIsComplete] = React.useState(false);

  React.useEffect(() => {
    if (isTyping) {
      setDisplayedMessage('');
      setIsComplete(false);
      
      const timer = setTimeout(() => {
        let index = 0;
        const interval = setInterval(() => {
          if (index < message.length) {
            setDisplayedMessage(message.slice(0, index + 1));
            index++;
          } else {
            clearInterval(interval);
            setIsComplete(true);
            onComplete?.();
          }
        }, 30); // Typing speed

        return () => clearInterval(interval);
      }, delay);

      return () => clearTimeout(timer);
    } else {
      setDisplayedMessage(message);
      setIsComplete(true);
    }
  }, [message, isTyping, delay, onComplete]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: delay / 1000 }}
      className={`flex ${isKaori ? 'justify-start' : 'justify-end'} mb-4`}
    >
      <div className={`flex ${isKaori ? 'flex-row' : 'flex-row-reverse'} items-start gap-3 max-w-[85%]`}>
        {isKaori && (
          <div className="flex-shrink-0">
            <KaoriAvatar isTyping={isTyping && !isComplete} size="md" />
          </div>
        )}
        
        <div
          className={`px-4 py-3 rounded-2xl min-w-0 flex-1 ${
            isKaori
              ? 'bg-white dark:bg-gray-800 text-gray-900 dark:text-white shadow-sm border border-gray-200 dark:border-gray-700'
              : 'bg-emerald-500 text-white'
          }`}
        >
          <p className="text-sm leading-relaxed whitespace-pre-wrap break-words">
            {displayedMessage}
            {isTyping && !isComplete && (
              <motion.span
                animate={{ opacity: [0, 1, 0] }}
                transition={{ duration: 0.8, repeat: Infinity }}
                className="ml-1 inline-block text-emerald-500"
              >
                |
              </motion.span>
            )}
          </p>
          {/* Typing indicator dots below message when typing */}
          {isTyping && !isComplete && (
            <div className="flex space-x-1 mt-2">
              {[0, 1, 2].map((i) => (
                <motion.div
                  key={i}
                  className="w-1 h-1 bg-emerald-400 rounded-full"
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
          )}
        </div>
      </div>
    </motion.div>
  );
}
