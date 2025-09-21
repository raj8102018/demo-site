'use client';

import { motion } from 'framer-motion';
import { CalendarIcon } from '@heroicons/react/24/outline';

interface InsightsFiltersProps {
  selectedTimeframe: string;
  onTimeframeChange: (timeframe: string) => void;
}

const timeframes = [
  { id: 'week', name: 'This Week', icon: '📅' },
  { id: 'month', name: 'This Month', icon: '📊' },
  { id: 'quarter', name: 'This Quarter', icon: '📈' },
  { id: 'year', name: 'This Year', icon: '🎯' }
];

export function InsightsFilters({ selectedTimeframe, onTimeframeChange }: InsightsFiltersProps) {
  return (
    <div className="space-y-4">
      <div className="flex items-center space-x-2">
        <CalendarIcon className="h-5 w-5 text-gray-600 dark:text-gray-400" />
        <h3 className="text-lg font-medium text-gray-900 dark:text-white">
          Time Period
        </h3>
      </div>
      
      <div className="flex flex-wrap gap-2">
        {timeframes.map((timeframe) => (
          <motion.button
            key={timeframe.id}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => onTimeframeChange(timeframe.id)}
            className={`flex items-center space-x-2 px-4 py-2 rounded-full border-2 transition-all duration-200 ${
              selectedTimeframe === timeframe.id
                ? 'accent-border-500 accent-bg-50 dark:accent-bg-900/20 accent-text-700 dark:accent-text-300'
                : 'border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:border-gray-300 dark:hover:border-gray-600'
            }`}
          >
            <span className="text-lg">{timeframe.icon}</span>
            <span className="font-medium">{timeframe.name}</span>
          </motion.button>
        ))}
      </div>

      {/* Quick Stats Summary */}
      <div className="bg-gradient-to-r from-emerald-50 to-blue-50 dark:from-emerald-900/20 dark:to-blue-900/20 rounded-lg p-4 border border-emerald-200 dark:border-emerald-800">
        <div className="flex items-center space-x-3">
          <div className="p-2 accent-bg-100 dark:accent-bg-900/20 rounded-lg">
            <span className="accent-text-600 dark:accent-text-400 text-xl">📊</span>
          </div>
          <div>
            <h4 className="font-semibold text-gray-900 dark:text-white">
              Insights Overview
            </h4>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Your performance data is analyzed in real-time to provide personalized coaching insights
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
