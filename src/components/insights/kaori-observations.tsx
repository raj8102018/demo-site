'use client';

import { motion } from 'framer-motion';
import { SparklesIcon, LightBulbIcon, ArrowTrendingUpIcon } from '@heroicons/react/24/outline';

interface KaoriObservationsProps {
  observations: string[];
}

export function KaoriObservations({ observations }: KaoriObservationsProps) {
  if (!observations || observations.length === 0) {
    return (
      <div className="space-y-4">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
          Kaori's Observations
        </h2>
        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
          <div className="text-center py-8">
            <SparklesIcon className="h-12 w-12 text-gray-400 dark:text-gray-500 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
              Analyzing your data...
            </h3>
            <p className="text-gray-500 dark:text-gray-400">
              Complete more activities to unlock personalized insights from Kaori.
            </p>
          </div>
        </div>
      </div>
    );
  }

  const getObservationIcon = (index: number) => {
    const icons = [LightBulbIcon, ArrowTrendingUpIcon, SparklesIcon];
    return icons[index % icons.length];
  };

  const getObservationColor = (index: number) => {
    const colors = ['emerald', 'blue', 'purple'];
    return colors[index % colors.length];
  };

  const getColorClasses = (color: string) => {
    // All observation cards now use the dynamic accent color with proper dark mode backgrounds
    return 'bg-white dark:bg-gray-800 accent-border-200 accent-text-700 dark:accent-border-800 dark:accent-text-300';
  };

  const getIconColor = (color: string) => {
    // All icons now use the dynamic accent color
    return 'accent-text-600 dark:accent-text-400';
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center space-x-3">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
          Kaori's Observations
        </h2>
        <div className="flex items-center space-x-2 px-3 py-1 accent-bg-100 dark:accent-bg-900/20 rounded-full">
          <SparklesIcon className="h-4 w-4 accent-text-600 dark:accent-text-400" />
          <span className="text-sm font-medium accent-text-700 dark:accent-text-300">
            AI Powered
          </span>
        </div>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
        {/* Header */}
        <div className="flex items-center space-x-3 mb-6">
          <div className="p-2 accent-bg-100 dark:accent-bg-900/20 rounded-lg">
            <SparklesIcon className="h-6 w-6 accent-text-600 dark:accent-text-400" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              Your AI Coach Analysis
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Personalized insights based on your recent activity
            </p>
          </div>
        </div>

        {/* Observations */}
        <div className="space-y-4">
          {observations.map((observation, index) => {
            const IconComponent = getObservationIcon(index);
            const color = getObservationColor(index);
            
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.2 }}
                className={`p-4 rounded-lg border-2 ${getColorClasses(color)}`}
              >
                <div className="flex items-start space-x-3">
                  <div className={`p-2 rounded-lg bg-white dark:bg-gray-700 shadow-sm flex-shrink-0`}>
                    <IconComponent className={`h-5 w-5 ${getIconColor(color)}`} />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm leading-relaxed">
                      {observation}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Footer */}
        <div className="mt-6 pt-4 border-t border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <div className="text-sm text-gray-600 dark:text-gray-400">
              <span className="font-medium">Kaori AI</span> analyzes your patterns to provide personalized coaching
            </div>
            <div className="flex items-center space-x-2 text-xs text-gray-500 dark:text-gray-400">
              <div className="w-2 h-2 accent-bg rounded-full animate-pulse"></div>
              <span>Live Analysis</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
