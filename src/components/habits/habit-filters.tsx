'use client';

import { motion } from 'framer-motion';

interface HabitFiltersProps {
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
  activeFilters: {
    category?: string;
    status?: string;
    frequency?: string;
    is_active?: boolean;
    min_streak?: number;
    max_streak?: number;
  };
  onFiltersChange: (filters: {
    category?: string;
    status?: string;
    frequency?: string;
    is_active?: boolean;
    min_streak?: number;
    max_streak?: number;
  }) => void;
}

const categories = [
  { id: 'all', name: 'All Habits', icon: '🎯', count: 0 },
  { id: 'wellness', name: 'Wellness', icon: '🧘', count: 0 },
  { id: 'fitness', name: 'Fitness', icon: '🏃', count: 0 },
  { id: 'health', name: 'Health', icon: '💊', count: 0 },
  { id: 'learning', name: 'Learning', icon: '📚', count: 0 },
  { id: 'productivity', name: 'Productivity', icon: '⚡', count: 0 },
  { id: 'social', name: 'Social', icon: '👥', count: 0 },
  { id: 'creative', name: 'Creative', icon: '🎨', count: 0 }
];

export function HabitFilters({ selectedCategory, onCategoryChange, activeFilters, onFiltersChange }: HabitFiltersProps) {
  return (
    <div className="space-y-3 sm:space-y-4">
      <h3 className="text-sm sm:text-base lg:text-lg font-medium text-gray-900 dark:text-white">
        Filter by Category
      </h3>
      
      <div className="flex flex-wrap gap-2 sm:gap-3">
        {categories.map((category) => (
          <motion.button
            key={category.id}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => onCategoryChange(category.id)}
            className={`flex items-center space-x-1 sm:space-x-2 px-3 sm:px-4 py-2 rounded-full border-2 transition-all duration-200 ${
              selectedCategory === category.id
                ? 'accent-border-500 accent-bg-50 dark:accent-bg-900/20 accent-text-700 dark:accent-text-300'
                : 'border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:border-gray-300 dark:hover:border-gray-600'
            }`}
          >
            <span className="text-sm sm:text-base lg:text-lg">{category.icon}</span>
            <span className="text-xs sm:text-sm lg:text-base font-medium">{category.name}</span>
            {category.count > 0 && (
              <span className={`px-2 py-1 text-xs rounded-full ${
                selectedCategory === category.id
                  ? 'accent-bg-200 dark:accent-bg-800 accent-text-800 dark:accent-text-200'
                  : 'bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-400'
              }`}>
                {category.count}
              </span>
            )}
          </motion.button>
        ))}
      </div>

    </div>
  );
}
