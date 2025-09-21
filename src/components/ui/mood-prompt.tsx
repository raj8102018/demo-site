'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { XMarkIcon, FaceSmileIcon } from '@heroicons/react/24/outline';

interface MoodPromptProps {
  isVisible: boolean;
  onMoodRecorded: (mood: number, energy?: number) => void;
  onDismiss: () => void;
  type: 'session_start' | 'accomplishment' | 'conversation';
  title?: string;
  subtitle?: string;
}

const moodLabels = {
  1: '😴 Exhausted',
  2: '😔 Low', 
  3: '😐 Neutral',
  4: '🙂 Okay',
  5: '😊 Good',
  6: '😄 Great',
  7: '🤩 Excellent',
  8: '🚀 Energetic',
  9: '⚡ Amazing',
  10: '🔥 On Fire'
};

const energyLabels = {
  1: 'Drained',
  2: 'Low',
  3: 'Fair', 
  4: 'Moderate',
  5: 'Good',
  6: 'High',
  7: 'Very High',
  8: 'Peak',
  9: 'Maximum',
  10: 'Unlimited'
};

export function MoodPrompt({ 
  isVisible, 
  onMoodRecorded, 
  onDismiss, 
  type,
  title,
  subtitle 
}: MoodPromptProps) {
  const [selectedMood, setSelectedMood] = useState<number | null>(null);
  const [selectedEnergy, setSelectedEnergy] = useState<number | null>(null);

  const defaultTitle = type === 'session_start' 
    ? "Welcome back! How are you feeling?" 
    : type === 'accomplishment' ? "Great work! How do you feel now?" :
    "Kaori noticed you're talking about your mood. How are you feeling right now?";
  
  const defaultSubtitle = type === 'session_start'
    ? "Let's set the right tone for this session"
    : type === 'accomplishment' ? "Your mood helps Kaori understand your patterns" :
    "This helps Kaori understand your emotional state better";

  const handleSubmit = () => {
    if (selectedMood) {
      onMoodRecorded(selectedMood, selectedEnergy || undefined);
      setSelectedMood(null);
      setSelectedEnergy(null);
    }
  };

  const handleDismiss = () => {
    onDismiss();
    setSelectedMood(null);
    setSelectedEnergy(null);
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="fixed top-2 right-2 z-50 w-72 max-w-[calc(100vw-1rem)]"
        >
          <div className="bg-white/95 dark:bg-gray-800/95 backdrop-blur-sm rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 p-3">
            {/* Header */}
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center space-x-1">
                <FaceSmileIcon className="h-3 w-3 text-emerald-600" />
                <h3 className="text-xs font-medium text-gray-900 dark:text-white">
                  Quick mood check
                </h3>
              </div>
              <button
                onClick={handleDismiss}
                className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
              >
                <XMarkIcon className="h-3 w-3" />
              </button>
            </div>

            {/* Mood Selection */}
            <div className="mb-3">
              <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">
                Mood: {selectedMood ? moodLabels[selectedMood as keyof typeof moodLabels] : 'Select'}
              </label>
              <div className="relative">
                <input
                  type="range"
                  min="1"
                  max="10"
                  value={selectedMood || 5}
                  onChange={(e) => setSelectedMood(parseInt(e.target.value))}
                  className="w-full h-1.5 bg-gray-200 dark:bg-gray-700 rounded-lg appearance-none cursor-pointer slider"
                  style={{
                    background: `linear-gradient(to right, #ef4444 0%, #f97316 25%, #eab308 50%, #22c55e 75%, #10b981 100%)`
                  }}
                />
                <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400 mt-1">
                  <span>1</span>
                  <span>5</span>
                  <span>10</span>
                </div>
              </div>
            </div>

            {/* Energy Selection - Optional */}
            <div className="mb-3">
              <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">
                Energy (optional): {selectedEnergy ? energyLabels[selectedEnergy as keyof typeof energyLabels] : 'Skip'}
              </label>
              <div className="relative">
                <input
                  type="range"
                  min="1"
                  max="10"
                  value={selectedEnergy || 5}
                  onChange={(e) => setSelectedEnergy(parseInt(e.target.value))}
                  className="w-full h-1.5 bg-gray-200 dark:bg-gray-700 rounded-lg appearance-none cursor-pointer slider"
                  style={{
                    background: `linear-gradient(to right, #dc2626 0%, #ea580c 25%, #d97706 50%, #16a34a 75%, #059669 100%)`
                  }}
                />
                <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400 mt-1">
                  <span>1</span>
                  <span>5</span>
                  <span>10</span>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex space-x-1">
              <button
                onClick={handleDismiss}
                className="flex-1 px-2 py-1.5 text-xs font-medium text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-gray-700 rounded-md hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
              >
                Skip
              </button>
              <button
                onClick={handleSubmit}
                disabled={!selectedMood}
                className="flex-1 px-2 py-1.5 text-xs font-medium text-white bg-emerald-600 rounded-md hover:bg-emerald-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                Record
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
