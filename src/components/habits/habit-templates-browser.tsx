'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { XMarkIcon, PlusIcon, StarIcon } from '@heroicons/react/24/outline';
import { StarIcon as StarIconSolid } from '@heroicons/react/24/solid';
import { habitsApi } from '@/lib/api/habits';

interface HabitTemplate {
  id: string;
  name: string;
  description: string;
  category: string;
  icon: string;
  color: string;
  target: number;
  unit: string;
  frequency: string;
  difficulty: 'easy' | 'medium' | 'hard';
  popular: boolean;
  tags: string[];
}

interface HabitTemplatesBrowserProps {
  onClose: () => void;
  onSelectTemplate: (template: HabitTemplate) => void;
}

const habitTemplates: HabitTemplate[] = [
  // Wellness Templates
  {
    id: 'meditation',
    name: 'Daily Meditation',
    description: 'Practice mindfulness and reduce stress',
    category: 'wellness',
    icon: '🧘',
    color: 'emerald',
    target: 10,
    unit: 'minutes',
    frequency: 'daily',
    difficulty: 'easy',
    popular: true,
    tags: ['mindfulness', 'stress relief', 'mental health']
  },
  {
    id: 'journaling',
    name: 'Gratitude Journal',
    description: 'Write down three things you\'re grateful for',
    category: 'wellness',
    icon: '✍️',
    color: 'purple',
    target: 3,
    unit: 'items',
    frequency: 'daily',
    difficulty: 'easy',
    popular: true,
    tags: ['gratitude', 'reflection', 'positivity']
  },
  {
    id: 'sleep',
    name: 'Consistent Sleep Schedule',
    description: 'Go to bed and wake up at the same time',
    category: 'wellness',
    icon: '😴',
    color: 'blue',
    target: 1,
    unit: 'schedule',
    frequency: 'daily',
    difficulty: 'medium',
    popular: false,
    tags: ['sleep', 'routine', 'health']
  },

  // Fitness Templates
  {
    id: 'walking',
    name: 'Daily Walk',
    description: 'Take a 30-minute walk for physical health',
    category: 'fitness',
    icon: '🚶',
    color: 'green',
    target: 30,
    unit: 'minutes',
    frequency: 'daily',
    difficulty: 'easy',
    popular: true,
    tags: ['cardio', 'outdoor', 'low impact']
  },
  {
    id: 'pushups',
    name: 'Push-ups Challenge',
    description: 'Build upper body strength progressively',
    category: 'fitness',
    icon: '💪',
    color: 'orange',
    target: 20,
    unit: 'reps',
    frequency: 'daily',
    difficulty: 'medium',
    popular: false,
    tags: ['strength', 'bodyweight', 'progressive']
  },
  {
    id: 'yoga',
    name: 'Morning Yoga',
    description: 'Start your day with gentle stretching',
    category: 'fitness',
    icon: '🧘‍♀️',
    color: 'pink',
    target: 15,
    unit: 'minutes',
    frequency: 'daily',
    difficulty: 'easy',
    popular: true,
    tags: ['flexibility', 'mindfulness', 'morning routine']
  },

  // Health Templates
  {
    id: 'water',
    name: 'Stay Hydrated',
    description: 'Drink 8 glasses of water throughout the day',
    category: 'health',
    icon: '💧',
    color: 'cyan',
    target: 8,
    unit: 'glasses',
    frequency: 'daily',
    difficulty: 'easy',
    popular: true,
    tags: ['hydration', 'health', 'energy']
  },
  {
    id: 'vegetables',
    name: 'Eat More Vegetables',
    description: 'Include vegetables in every meal',
    category: 'health',
    icon: '🥗',
    color: 'green',
    target: 5,
    unit: 'servings',
    frequency: 'daily',
    difficulty: 'medium',
    popular: false,
    tags: ['nutrition', 'healthy eating', 'vitamins']
  },

  // Learning Templates
  {
    id: 'reading',
    name: 'Daily Reading',
    description: 'Read for personal growth and knowledge',
    category: 'learning',
    icon: '📚',
    color: 'blue',
    target: 30,
    unit: 'minutes',
    frequency: 'daily',
    difficulty: 'easy',
    popular: true,
    tags: ['knowledge', 'growth', 'focus']
  },
  {
    id: 'language',
    name: 'Language Learning',
    description: 'Practice a new language daily',
    category: 'learning',
    icon: '🗣️',
    color: 'yellow',
    target: 15,
    unit: 'minutes',
    frequency: 'daily',
    difficulty: 'medium',
    popular: false,
    tags: ['language', 'communication', 'skill building']
  },

  // Productivity Templates
  {
    id: 'planning',
    name: 'Daily Planning',
    description: 'Plan your day the night before',
    category: 'productivity',
    icon: '📋',
    color: 'indigo',
    target: 1,
    unit: 'session',
    frequency: 'daily',
    difficulty: 'easy',
    popular: true,
    tags: ['planning', 'organization', 'efficiency']
  },
  {
    id: 'deep-work',
    name: 'Deep Work Session',
    description: 'Focus on important tasks without distractions',
    category: 'productivity',
    icon: '🎯',
    color: 'red',
    target: 90,
    unit: 'minutes',
    frequency: 'daily',
    difficulty: 'hard',
    popular: false,
    tags: ['focus', 'productivity', 'concentration']
  }
];

function HabitTemplatesBrowser({ onClose, onSelectTemplate }: HabitTemplatesBrowserProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [templates, setTemplates] = useState<HabitTemplate[]>([]);
  const [loading, setLoading] = useState(true);

  // Fetch templates from API
  useEffect(() => {
    const fetchTemplates = async () => {
      try {
        setLoading(true);
        const templatesData = await habitsApi.getHabitTemplates();
        setTemplates(templatesData);
      } catch (error) {
        console.error('Error fetching templates:', error);
        // Fallback to mock data
        setTemplates(habitTemplates);
      } finally {
        setLoading(false);
      }
    };

    fetchTemplates();
  }, []);

  const categories = [
    { id: 'all', name: 'All Templates', icon: '🎯' },
    { id: 'wellness', name: 'Wellness', icon: '🧘' },
    { id: 'fitness', name: 'Fitness', icon: '🏃' },
    { id: 'health', name: 'Health', icon: '💊' },
    { id: 'learning', name: 'Learning', icon: '📚' },
    { id: 'productivity', name: 'Productivity', icon: '⚡' }
  ];

  const filteredTemplates = templates.filter(template => {
    const matchesCategory = selectedCategory === 'all' || template.category === selectedCategory;
    const matchesSearch = template.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         template.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         template.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy': return 'text-green-600 bg-green-100 dark:bg-green-900/20 dark:text-green-400';
      case 'medium': return 'text-yellow-600 bg-yellow-100 dark:bg-yellow-900/20 dark:text-yellow-400';
      case 'hard': return 'text-red-600 bg-red-100 dark:bg-red-900/20 dark:text-red-400';
      default: return 'text-gray-600 bg-gray-100 dark:bg-gray-900/20 dark:text-gray-400';
    }
  };

  const getColorClasses = (color: string) => {
    // All habit template cards now use the dynamic accent color
    return 'accent-bg-50 accent-border-200 dark:accent-bg-900/20 dark:accent-border-800';
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          className="bg-white dark:bg-gray-800 rounded-lg shadow-xl max-w-4xl w-full max-h-[90vh] overflow-hidden"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                Habit Templates
              </h2>
              <p className="text-gray-600 dark:text-gray-400 mt-1">
                Choose from pre-built habits to get started quickly
              </p>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
            >
              <XMarkIcon className="h-6 w-6 text-gray-500" />
            </button>
          </div>

          {/* Search and Filters */}
          <div className="p-6 border-b border-gray-200 dark:border-gray-700">
            <div className="flex flex-col md:flex-row gap-4">
              {/* Search */}
              <div className="flex-1">
                <input
                  type="text"
                  placeholder="Search habits..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                />
              </div>

              {/* Category Filters */}
              <div className="flex flex-wrap gap-2">
                {categories.map((category) => (
                  <button
                    key={category.id}
                    onClick={() => setSelectedCategory(category.id)}
                    className={`flex items-center space-x-2 px-3 py-2 rounded-lg border transition-colors ${
                      selectedCategory === category.id
                        ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-300'
                        : 'border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:border-gray-400 dark:hover:border-gray-500'
                    }`}
                  >
                    <span>{category.icon}</span>
                    <span className="text-sm font-medium">{category.name}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Templates Grid */}
          <div className="p-6 overflow-y-auto max-h-[60vh]">
            {loading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {[...Array(6)].map((_, i) => (
                  <div key={i} className="bg-gray-100 dark:bg-gray-700 rounded-lg p-4 animate-pulse">
                    <div className="h-4 bg-gray-200 dark:bg-gray-600 rounded mb-4"></div>
                    <div className="h-3 bg-gray-200 dark:bg-gray-600 rounded mb-2"></div>
                    <div className="h-3 bg-gray-200 dark:bg-gray-600 rounded w-2/3"></div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredTemplates.map((template) => (
                <motion.div
                  key={template.id}
                  whileHover={{ scale: 1.02 }}
                  className={`border-2 rounded-lg p-4 cursor-pointer transition-all duration-200 hover:shadow-lg ${getColorClasses(template.color)}`}
                  onClick={() => onSelectTemplate(template)}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center space-x-3">
                      <div className="text-2xl">{template.icon}</div>
                      <div>
                        <h3 className="font-semibold text-lg">{template.name}</h3>
                        <p className="text-sm opacity-75">{template.description}</p>
                      </div>
                    </div>
                    {template.popular && (
                      <StarIconSolid className="h-5 w-5 text-yellow-500" />
                    )}
                  </div>

                  <div className="space-y-2 mb-4">
                    <div className="flex items-center justify-between text-sm">
                      <span className="opacity-75">Target:</span>
                      <span className="font-medium">{template.target} {template.unit}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="opacity-75">Frequency:</span>
                      <span className="font-medium capitalize">{template.frequency}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="opacity-75">Difficulty:</span>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(template.difficulty)}`}>
                        {template.difficulty}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1 mb-4">
                    {template.tags.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-1 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 text-xs rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <button className="w-full flex items-center justify-center space-x-2 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg transition-colors">
                    <PlusIcon className="h-4 w-4" />
                    <span>Add Habit</span>
                  </button>
                </motion.div>
                ))}
              </div>
            )}

            {!loading && filteredTemplates.length === 0 && (
              <div className="text-center py-12">
                <div className="text-gray-400 dark:text-gray-500 text-6xl mb-4">🔍</div>
                <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
                  No templates found
                </h3>
                <p className="text-gray-500 dark:text-gray-400">
                  Try adjusting your search or filter criteria.
                </p>
              </div>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

export default HabitTemplatesBrowser;
