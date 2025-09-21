'use client';

import { motion } from 'framer-motion';
import { CheckIcon, ArrowTrendingUpIcon, FireIcon, FaceSmileIcon } from '@heroicons/react/24/outline';
import { KeyMetrics } from '@/lib/api/analytics';

interface KeyMetricCardsProps {
  metrics: KeyMetrics;
  loading?: boolean;
}

export function KeyMetricCards({ metrics, loading = false }: KeyMetricCardsProps) {
  const cards = [
    {
      title: 'Tasks Completed',
      value: metrics?.tasksCompleted || 0,
      subtitle: 'This week',
      icon: CheckIcon,
      color: 'emerald',
      trend: '+12%',
      trendDirection: 'up' as const
    },
    {
      title: 'Productivity %',
      value: `${metrics?.productivityPercentage || 0}%`,
      subtitle: 'Average efficiency',
      icon: ArrowTrendingUpIcon,
      color: 'blue',
      trend: '+5%',
      trendDirection: 'up' as const
    },
    {
      title: 'Longest Streak',
      value: `${metrics?.longestStreak || 0} days`,
      subtitle: 'Current streak',
      icon: FireIcon,
      color: 'orange',
      trend: '+3 days',
      trendDirection: 'up' as const
    },
    {
      title: 'Average Mood',
      value: (metrics?.averageMood || 0).toFixed(1),
      subtitle: 'Out of 10',
      icon: FaceSmileIcon,
      color: 'purple',
      trend: '+0.3',
      trendDirection: 'up' as const
    }
  ];

  const getColorClasses = (color: string) => {
    // All metric cards now use the dynamic accent color
    return 'accent-bg-50 accent-border-200 accent-text-700 dark:accent-bg-900/20 dark:accent-border-800 dark:accent-text-300';
  };

  const getIconColor = (color: string) => {
    // All icons now use the dynamic accent color
    return 'accent-text-600 dark:accent-text-400';
  };

  const getTrendColor = (direction: 'up' | 'down' | 'stable') => {
    switch (direction) {
      case 'up': return 'accent-text-600 dark:accent-text-400';
      case 'down': return 'text-red-600 dark:text-red-400'; // Keep red for negative trends
      default: return 'text-gray-600 dark:text-gray-400';
    }
  };

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
        Key Metrics
      </h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {cards.map((card, index) => (
          <motion.div
            key={card.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className={`bg-white dark:bg-gray-800 rounded-lg border-2 ${getColorClasses(card.color)} hover:shadow-lg transition-all duration-200`}
          >
            <div className="p-6">
              {/* Header */}
              <div className="flex items-center justify-between mb-4">
                <div className={`p-3 rounded-lg bg-white dark:bg-gray-700 shadow-sm`}>
                  <card.icon className={`h-6 w-6 ${getIconColor(card.color)}`} />
                </div>
                <div className={`text-sm font-medium ${getTrendColor(card.trendDirection)}`}>
                  {card.trend}
                </div>
              </div>

              {/* Content */}
              <div>
                <h3 className="text-sm font-medium opacity-75 mb-1">
                  {card.title}
                </h3>
                <p className="text-3xl font-bold mb-1">
                  {card.value}
                </p>
                <p className="text-sm opacity-75">
                  {card.subtitle}
                </p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
