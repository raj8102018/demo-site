'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface KaoriAvatarProps {
  isTyping?: boolean;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export function KaoriAvatar({ isTyping = false, size = 'md', className = '' }: KaoriAvatarProps) {
  const sizeClasses = {
    sm: 'w-8 h-8',
    md: 'w-12 h-12',
    lg: 'w-16 h-16',
  };

  const textSizes = {
    sm: 'text-sm',
    md: 'text-lg',
    lg: 'text-xl',
  };

  return (
    <div className={`relative flex-shrink-0 ${sizeClasses[size]} ${className}`}>
      {/* Kaori's Avatar - A friendly AI assistant representation */}
      <div className="w-full h-full rounded-full accent-bg flex items-center justify-center shadow-lg overflow-hidden">
        <motion.div
          animate={isTyping ? { scale: [1, 1.05, 1] } : {}}
          transition={{ duration: 0.8, repeat: isTyping ? Infinity : 0 }}
          className={`text-white font-bold ${textSizes[size]} select-none`}
        >
          K
        </motion.div>
      </div>
      
    </div>
  );
}
