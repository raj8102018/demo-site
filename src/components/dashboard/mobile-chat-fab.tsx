'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { SparklesIcon } from 'lucide-react';

interface MobileChatFabProps {
  onClick: () => void;
}

export function MobileChatFab({ onClick }: MobileChatFabProps) {
  return (
    <motion.button
      onClick={onClick}
      className="lg:hidden fixed bottom-20 right-4 z-40 h-11 w-11 accent-bg hover:opacity-90 text-white rounded-full shadow-lg hover:shadow-xl flex items-center justify-center transition-all duration-200"
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ delay: 0.5, type: 'spring', stiffness: 200 }}
    >
      <SparklesIcon className="h-5 w-5" />
    </motion.button>
  );
}
