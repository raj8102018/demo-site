'use client';

import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { XMarkIcon, MagnifyingGlassIcon, TagIcon, SparklesIcon } from '@heroicons/react/24/outline';
import { useHabitTemplates, useHabitTemplateCategories, useHabitTemplateTags, useSearchHabitTemplates, useHabitTemplatesByCategory } from '@/lib/api/hooks/use-habits';

interface EnhancedTemplateBrowserProps {
  onClose: () => void;
  onSelectTemplate: (template: any) => void;
}

function EnhancedTemplateBrowser({ onClose, onSelectTemplate }: EnhancedTemplateBrowserProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedTag, setSelectedTag] = useState('');
  // Fetch all templates
  const { data: allTemplates = [], isLoading: isLoadingTemplates } = useHabitTemplates();
  
  // Fetch categories and tags
  const { data: categories = [] } = useHabitTemplateCategories();
  const { data: tags = [] } = useHabitTemplateTags();
  
  // Search query
  const { data: searchResults = [], isLoading: isSearching } = useSearchHabitTemplates(searchQuery);
  
  // Category filter
  const { data: categoryResults = [], isLoading: isLoadingCategory } = useHabitTemplatesByCategory(selectedCategory);

  // Determine which templates to display using useMemo to prevent infinite loops
  const displayedTemplates = useMemo(() => {
    let templatesToDisplay = allTemplates;

    // Apply search results if searching
    if (searchQuery.trim()) {
      templatesToDisplay = searchResults;
    }
    // Apply category filter if no search
    else if (selectedCategory !== 'all') {
      templatesToDisplay = categoryResults;
    }
    // Apply tag filter if no search and no category
    else if (selectedTag) {
      templatesToDisplay = allTemplates.filter(template => 
        template.tags && template.tags.includes(selectedTag)
      );
    }

    return templatesToDisplay;
  }, [allTemplates, searchResults, categoryResults, searchQuery, selectedCategory, selectedTag]);

  const isLoading = isLoadingTemplates || isSearching || isLoadingCategory;

  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category);
    setSelectedTag(''); // Clear tag when changing category
  };

  const handleTagClick = (tag: string) => {
    setSelectedTag(tag);
    setSelectedCategory('all'); // Clear category when selecting tag
  };

  const clearFilters = () => {
    setSearchQuery('');
    setSelectedCategory('all');
    setSelectedTag('');
  };

  const hasActiveFilters = searchQuery.trim() || selectedCategory !== 'all' || selectedTag;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          className="bg-white dark:bg-gray-800 rounded-lg shadow-xl max-w-6xl w-full max-h-[90vh] overflow-hidden"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700">
            <div className="flex items-center space-x-3">
              <SparklesIcon className="h-6 w-6 text-purple-600 dark:text-purple-400" />
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                Habit Templates
              </h2>
            </div>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
            >
              <XMarkIcon className="h-6 w-6" />
            </button>
          </div>

          {/* Search and Filters */}
          <div className="p-6 border-b border-gray-200 dark:border-gray-700 space-y-4">
            {/* Search Bar */}
            <div className="relative">
              <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search templates by name, description, or tags..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent bg-white dark:bg-gray-700 dark:border-gray-600 dark:text-white"
              />
            </div>

            {/* Category Filters */}
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => handleCategoryChange('all')}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  selectedCategory === 'all'
                    ? 'bg-purple-100 text-purple-700 dark:bg-purple-900 dark:text-purple-300'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600'
                }`}
              >
                All Categories
              </button>
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => handleCategoryChange(category)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors capitalize ${
                    selectedCategory === category
                      ? 'bg-purple-100 text-purple-700 dark:bg-purple-900 dark:text-purple-300'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            {/* Tag Filters */}
            {tags.length > 0 && (
              <div className="flex flex-wrap gap-2">
                <span className="text-sm text-gray-600 dark:text-gray-400 flex items-center">
                  <TagIcon className="h-4 w-4 mr-1" />
                  Popular Tags:
                </span>
                {tags.slice(0, 8).map((tag) => (
                  <button
                    key={tag}
                    onClick={() => handleTagClick(tag)}
                    className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
                      selectedTag === tag
                        ? 'bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-400 dark:hover:bg-gray-600'
                    }`}
                  >
                    #{tag}
                  </button>
                ))}
              </div>
            )}

            {/* Active Filters Summary */}
            {hasActiveFilters && (
              <div className="flex items-center justify-between">
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {isLoading ? (
                    'Loading...'
                  ) : (
                    `Showing ${displayedTemplates.length} template${displayedTemplates.length !== 1 ? 's' : ''}`
                  )}
                </p>
                <button
                  onClick={clearFilters}
                  className="text-sm text-purple-600 hover:text-purple-700 dark:text-purple-400 dark:hover:text-purple-300"
                >
                  Clear all filters
                </button>
              </div>
            )}
          </div>

          {/* Templates Grid */}
          <div className="p-6 overflow-y-auto max-h-[60vh]">
            {isLoading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {[...Array(6)].map((_, i) => (
                  <div key={i} className="bg-gray-100 dark:bg-gray-700 rounded-lg p-4 animate-pulse">
                    <div className="h-4 bg-gray-200 dark:bg-gray-600 rounded w-3/4 mb-2"></div>
                    <div className="h-3 bg-gray-200 dark:bg-gray-600 rounded w-full mb-2"></div>
                    <div className="h-3 bg-gray-200 dark:bg-gray-600 rounded w-1/2"></div>
                  </div>
                ))}
              </div>
            ) : displayedTemplates.length === 0 ? (
              <div className="text-center py-12">
                <SparklesIcon className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
                  No templates found
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  {hasActiveFilters 
                    ? 'Try adjusting your search or filters'
                    : 'No habit templates are available at the moment'
                  }
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {displayedTemplates.map((template) => (
                  <motion.div
                    key={template.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg p-4 hover:shadow-md transition-shadow cursor-pointer"
                    onClick={() => onSelectTemplate(template)}
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900 dark:text-white mb-1">
                          {template.name}
                        </h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2">
                          {template.description}
                        </p>
                      </div>
                      <div className="ml-2">
                        <span className={`inline-block w-3 h-3 rounded-full ${
                          template.category === 'health' ? 'bg-green-500' :
                          template.category === 'productivity' ? 'bg-blue-500' :
                          template.category === 'fitness' ? 'bg-red-500' :
                          template.category === 'learning' ? 'bg-purple-500' :
                          template.category === 'mindfulness' ? 'bg-yellow-500' :
                          'bg-gray-500'
                        }`}></span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-sm text-gray-500 dark:text-gray-400">
                      <span className="capitalize">{template.category}</span>
                      <span className="flex items-center">
                        <span className="mr-1">•</span>
                        {template.frequency}
                      </span>
                    </div>

                    {template.tags && template.tags.length > 0 && (
                      <div className="mt-3 flex flex-wrap gap-1">
                        {template.tags.slice(0, 3).map((tag: string) => (
                          <span
                            key={tag}
                            className="px-2 py-1 bg-gray-100 dark:bg-gray-600 text-gray-600 dark:text-gray-300 text-xs rounded-full"
                          >
                            #{tag}
                          </span>
                        ))}
                        {template.tags.length > 3 && (
                          <span className="px-2 py-1 bg-gray-100 dark:bg-gray-600 text-gray-600 dark:text-gray-300 text-xs rounded-full">
                            +{template.tags.length - 3}
                          </span>
                        )}
                      </div>
                    )}
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

export default EnhancedTemplateBrowser;
