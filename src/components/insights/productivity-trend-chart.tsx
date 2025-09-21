'use client';

import { motion } from 'framer-motion';
import { ChartBarIcon } from '@heroicons/react/24/outline';

interface ProductivityData {
  day: string;
  tasks: number;
  mood: number;
  habits: number;
}

interface ProductivityTrendChartProps {
  data: ProductivityData[];
}

export function ProductivityTrendChart({ data }: ProductivityTrendChartProps) {
  if (!data || data.length === 0) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
        <div className="text-center py-12">
          <ChartBarIcon className="h-12 w-12 text-gray-400 dark:text-gray-500 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
            No data available
          </h3>
          <p className="text-gray-500 dark:text-gray-400">
            Complete some tasks to see your productivity trend.
          </p>
        </div>
      </div>
    );
  }

  const maxTasks = Math.max(...data.map(d => d.tasks));
  const maxMood = Math.max(...data.map(d => d.mood));
  const maxHabits = Math.max(...data.map(d => d.habits));

  const getBarHeight = (value: number, max: number) => {
    return Math.max((value / max) * 100, 8); // Minimum 8% height for visibility
  };

  const getMoodColor = (mood: number) => {
    if (mood >= 8) return 'accent-text-600 dark:accent-text-400';
    if (mood >= 6) return 'accent-text-500 dark:accent-text-400';
    if (mood >= 4) return 'text-yellow-600 dark:text-yellow-400';
    return 'text-red-600 dark:text-red-400';
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
          Productivity Trend
        </h2>
        <div className="text-sm text-gray-500 dark:text-gray-400">
          Last 7 days
        </div>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
        {/* Chart */}
        <div className="mb-6">
          <div className="flex items-end justify-between h-64 space-x-2">
            {data.map((day, index) => (
              <motion.div
                key={day.day}
                initial={{ opacity: 0, scaleY: 0 }}
                animate={{ opacity: 1, scaleY: 1 }}
                transition={{ delay: index * 0.1 }}
                className="flex-1 flex flex-col items-center space-y-2"
              >
                {/* Bars */}
                <div className="flex items-end space-x-1 h-48 w-full">
                  {/* Tasks Bar */}
                  <div className="flex-1 flex flex-col items-center">
                    <div
                      className="w-full accent-bg rounded-t transition-all duration-500 hover:opacity-90"
                      style={{ height: `${getBarHeight(day.tasks, maxTasks)}%` }}
                    />
                    <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                      {day.tasks}
                    </div>
                  </div>

                  {/* Habits Bar */}
                  <div className="flex-1 flex flex-col items-center">
                    <div
                      className="w-full accent-bg rounded-t transition-all duration-500 hover:opacity-90"
                      style={{ height: `${getBarHeight(day.habits, maxHabits)}%` }}
                    />
                    <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                      {day.habits}
                    </div>
                  </div>
                </div>

                {/* Day Label */}
                <div className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  {day.day}
                </div>

                {/* Mood Indicator */}
                <div className={`text-xs font-medium ${getMoodColor(day.mood)}`}>
                  {day.mood.toFixed(1)}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Legend */}
        <div className="flex items-center justify-center space-x-6 text-sm">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 accent-bg rounded"></div>
            <span className="text-gray-600 dark:text-gray-400">Tasks</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 accent-bg rounded"></div>
            <span className="text-gray-600 dark:text-gray-400">Habits</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-gray-400 rounded"></div>
            <span className="text-gray-600 dark:text-gray-400">Mood Score</span>
          </div>
        </div>

        {/* Summary Stats */}
        <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
            <div className="text-center">
              <div className="text-2xl font-bold accent-text-600 dark:accent-text-400">
                {data.reduce((sum, day) => sum + day.tasks, 0)}
              </div>
              <div className="text-gray-600 dark:text-gray-400">Total Tasks</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold accent-text-600 dark:accent-text-400">
                {data.reduce((sum, day) => sum + day.habits, 0)}
              </div>
              <div className="text-gray-600 dark:text-gray-400">Total Habits</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold accent-text-600 dark:accent-text-400">
                {(data.reduce((sum, day) => sum + day.mood, 0) / data.length).toFixed(1)}
              </div>
              <div className="text-gray-600 dark:text-gray-400">Avg Mood</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
