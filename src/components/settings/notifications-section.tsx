'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { BellIcon, DevicePhoneMobileIcon, EnvelopeIcon } from '@heroicons/react/24/outline';

interface NotificationSetting {
  id: string;
  name: string;
  description: string;
  enabled: boolean;
  type: 'push' | 'email' | 'both';
}

export function NotificationsSection() {
  const [notifications, setNotifications] = useState<NotificationSetting[]>([
    {
      id: 'task_reminders',
      name: 'Task Reminders',
      description: 'Get notified about upcoming and overdue tasks',
      enabled: true,
      type: 'both'
    },
    {
      id: 'habit_reminders',
      name: 'Habit Reminders',
      description: 'Daily reminders to complete your habits',
      enabled: true,
      type: 'push'
    },
    {
      id: 'kaori_checkins',
      name: 'Kaori Check-ins',
      description: 'Weekly check-ins and insights from your AI coach',
      enabled: true,
      type: 'email'
    },
    {
      id: 'weekly_summary',
      name: 'Weekly Summary',
      description: 'Receive a summary of your weekly progress',
      enabled: false,
      type: 'email'
    },
    {
      id: 'goal_milestones',
      name: 'Goal Milestones',
      description: 'Celebrate when you reach important milestones',
      enabled: true,
      type: 'both'
    },
    {
      id: 'productivity_insights',
      name: 'Productivity Insights',
      description: 'Get notified about new insights and patterns',
      enabled: false,
      type: 'email'
    },
    {
      id: 'streak_achievements',
      name: 'Streak Achievements',
      description: 'Celebrate your habit streak milestones',
      enabled: true,
      type: 'push'
    },
    {
      id: 'system_updates',
      name: 'System Updates',
      description: 'Important updates about Kriyzen features',
      enabled: true,
      type: 'email'
    }
  ]);

  const toggleNotification = (id: string) => {
    setNotifications(prev => prev.map(notification =>
      notification.id === id
        ? { ...notification, enabled: !notification.enabled }
        : notification
    ));
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'push':
        return <DevicePhoneMobileIcon className="h-4 w-4" />;
      case 'email':
        return <EnvelopeIcon className="h-4 w-4" />;
      case 'both':
        return (
          <div className="flex space-x-1">
            <DevicePhoneMobileIcon className="h-4 w-4" />
            <EnvelopeIcon className="h-4 w-4" />
          </div>
        );
      default:
        return <BellIcon className="h-4 w-4" />;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'push':
        return 'accent-text-600 dark:accent-text-400';
      case 'email':
        return 'accent-text-600 dark:accent-text-400';
      case 'both':
        return 'accent-text-600 dark:accent-text-400';
      default:
        return 'text-gray-600 dark:text-gray-400';
    }
  };

  return (
    <div className="p-6">
      {/* Header */}
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
          Notifications
        </h2>
        <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
          Control how Kriyzen communicates with you
        </p>
      </div>

      {/* Notification Settings */}
      <div className="space-y-4">
        {notifications.map((notification, index) => (
          <motion.div
            key={notification.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg border border-gray-200 dark:border-gray-600"
          >
            <div className="flex items-start space-x-3 flex-1">
              <div className={`mt-1 ${getTypeColor(notification.type)}`}>
                {getTypeIcon(notification.type)}
              </div>
              <div className="flex-1">
                <h3 className="text-sm font-medium text-gray-900 dark:text-white">
                  {notification.name}
                </h3>
                <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
                  {notification.description}
                </p>
              </div>
            </div>
            
            {/* Toggle Switch */}
            <button
              onClick={() => toggleNotification(notification.id)}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 accent-ring focus:ring-offset-2 ${
                notification.enabled
                  ? 'accent-bg'
                  : 'bg-gray-200 dark:bg-gray-600'
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  notification.enabled ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </motion.div>
        ))}
      </div>

      {/* Notification Preferences */}
      <div className="mt-8 space-y-6">
        <div>
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">
            Notification Preferences
          </h3>
          
          <div className="space-y-4">
            {/* Quiet Hours */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Quiet Hours
              </label>
              <div className="flex items-center space-x-4">
                <input
                  type="time"
                  defaultValue="22:00"
                  className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                />
                <span className="text-gray-600 dark:text-gray-400">to</span>
                <input
                  type="time"
                  defaultValue="08:00"
                  className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                />
              </div>
              <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">
                No notifications will be sent during these hours
              </p>
            </div>

            {/* Frequency */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Reminder Frequency
              </label>
              <select className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-emerald-500 focus:border-transparent">
                <option value="immediate">Immediate</option>
                <option value="hourly">Hourly</option>
                <option value="daily">Daily</option>
                <option value="weekly">Weekly</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Notification Summary */}
      <div className="mt-8 p-4 accent-bg-50 dark:accent-bg-900/20 border accent-border-200 dark:accent-border-800 rounded-lg">
        <h3 className="text-sm font-medium accent-text-800 dark:accent-text-300 mb-2">
          Notification Summary
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          <div>
            <span className="accent-text-700 dark:accent-text-400 font-medium">
              {notifications.filter(n => n.enabled).length}
            </span>
            <span className="accent-text-600 dark:accent-text-400 ml-1">
              notifications enabled
            </span>
          </div>
          <div>
            <span className="accent-text-700 dark:accent-text-400 font-medium">
              {notifications.filter(n => n.enabled && n.type === 'push').length}
            </span>
            <span className="accent-text-600 dark:accent-text-400 ml-1">
              push notifications
            </span>
          </div>
          <div>
            <span className="accent-text-700 dark:accent-text-400 font-medium">
              {notifications.filter(n => n.enabled && n.type === 'email').length}
            </span>
            <span className="accent-text-600 dark:accent-text-400 ml-1">
              email notifications
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
