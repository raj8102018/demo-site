'use client';

import { motion } from 'framer-motion';
import { FlagIcon, CheckCircleIcon, ClockIcon, ArrowTrendingUpIcon } from '@heroicons/react/24/outline';

interface Goal {
  id: string;
  title: string;
  status: string;
  due_date?: string;
  milestones?: Array<{ completed: boolean }>;
}

interface GoalMetricCardsProps {
  goals: Goal[];
  loading?: boolean;
}

export function GoalMetricCards({ goals, loading = false }: GoalMetricCardsProps) {
  // Calculate metrics from real goal data
  const metrics = {
    total: goals.length,
    active: goals.filter(g => g.status === 'active').length,
    completed: goals.filter(g => g.status === 'completed').length,
    dueSoon: goals.filter(g => {
      if (!g.due_date || g.status === 'completed') return false;
      const dueDate = new Date(g.due_date);
      const today = new Date();
      const daysUntilDue = Math.ceil((dueDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
      return daysUntilDue <= 7 && daysUntilDue >= 0;
    }).length,
    avgProgress: goals.length > 0 
      ? Math.round(goals.reduce((sum, g) => {
          const completedMilestones = g.milestones?.filter(m => m.completed).length || 0;
          const totalMilestones = g.milestones?.length || 1;
          return sum + (completedMilestones / totalMilestones) * 100;
        }, 0) / goals.length)
      : 0
  };

  const cards = [
    {
      title: 'Active Goals',
      value: metrics.active,
      subtitle: 'In progress',
      icon: FlagIcon,
      iconColor: 'text-red-500',
      borderColor: 'border-red-200 dark:border-red-800'
    },
    {
      title: 'Avg Progress',
      value: `${metrics.avgProgress}%`,
      subtitle: 'Overall completion',
      icon: ArrowTrendingUpIcon,
      iconColor: 'text-blue-500',
      borderColor: 'border-blue-200 dark:border-blue-800'
    },
    {
      title: 'Completed',
      value: metrics.completed,
      subtitle: 'Achieved goals',
      icon: CheckCircleIcon,
      iconColor: 'text-green-500',
      borderColor: 'border-green-200 dark:border-green-800'
    },
    {
      title: 'Due Soon',
      value: metrics.dueSoon,
      subtitle: 'Next 7 days',
      icon: ClockIcon,
      iconColor: 'text-orange-500',
      borderColor: 'border-orange-200 dark:border-orange-800'
    }
  ];

  if (loading) {
    return (
      <div className="space-y-4">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
          Goal Metrics
        </h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="bg-white dark:bg-gray-800 rounded-lg p-4 sm:p-6 border border-gray-200 dark:border-gray-700 animate-pulse">
              <div className="flex items-center space-x-3">
                <div className="h-8 w-8 sm:h-10 sm:w-10 bg-gray-200 dark:bg-gray-700 rounded-full"></div>
                <div className="flex-1">
                  <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded mb-2"></div>
                  <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded mb-1"></div>
                  <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-2/3"></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
        Goal Metrics
      </h2>
      
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {cards.map((card, index) => (
          <motion.div
            key={card.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className={`bg-white dark:bg-gray-800 rounded-lg p-4 sm:p-6 border ${card.borderColor} shadow-sm hover:shadow-md transition-shadow`}
          >
            <div className="flex items-center space-x-3">
              <div className={`h-8 w-8 sm:h-10 sm:w-10 rounded-full flex items-center justify-center ${
                card.iconColor === 'text-red-500' ? 'bg-red-100 dark:bg-red-900' :
                card.iconColor === 'text-blue-500' ? 'bg-blue-100 dark:bg-blue-900' :
                card.iconColor === 'text-green-500' ? 'bg-green-100 dark:bg-green-900' :
                'bg-orange-100 dark:bg-orange-900'
              }`}>
                <card.icon className={`h-4 w-4 sm:h-5 sm:w-5 ${card.iconColor}`} />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">
                  {card.title}
                </p>
                <p className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white mb-1">
                  {card.value}
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-500">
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
