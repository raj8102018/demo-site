"use client";

import React, { useState, useEffect } from 'react';
import { TaskCategory, CategoryOption } from '@/lib/types/api';
import { apiClient } from '@/lib/api/client';
import { 
  FunnelIcon, 
  XMarkIcon, 
  MagnifyingGlassIcon,
  TagIcon,
  CalendarIcon
} from '@heroicons/react/24/outline';

interface TaskFiltersProps {
  filters: {
    view: 'todo' | 'done';
    priority: 'all' | 'high' | 'medium' | 'low';
    sortBy: 'dueDate' | 'priority' | 'duration';
    status: 'all' | 'pending' | 'in_progress' | 'completed' | 'cancelled';
    search: string;
    dueAfter: string;
    dueBefore: string;
    durationFilter: 'all' | 'short' | 'medium' | 'long';
  };
  onFiltersChange: (filters: any) => void;
  onSearchChange: (value: string) => void;
  onSearch: () => void;
  onSearchKeyPress: (e: React.KeyboardEvent) => void;
  searchInput: string;
  tasks: any[];
  className?: string;
}

export default function TaskFilters({ 
  filters, 
  onFiltersChange, 
  onSearchChange, 
  onSearch, 
  onSearchKeyPress, 
  searchInput, 
  tasks, 
  className = "" 
}: TaskFiltersProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [categories, setCategories] = useState<CategoryOption[]>([]);
  const [advancedFilters, setAdvancedFilters] = useState({
    category: '',
    tags: [] as string[],
  });

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await apiClient.getCategories();
        if (response.success && response.data) {
          setCategories(response.data);
        }
      } catch (err) {
        console.error('Error fetching categories:', err);
      }
    };

    fetchCategories();
  }, []);

  const handleAdvancedFilterChange = (key: string, value: any) => {
    const newFilters = { ...advancedFilters, [key]: value };
    setAdvancedFilters(newFilters);
    
    // Update the main filters with advanced filter data
    onFiltersChange({
      ...filters,
      category: newFilters.category,
      tags: newFilters.tags
    });
  };

  const handleTagAdd = (tag: string) => {
    if (tag && !advancedFilters.tags.includes(tag)) {
      handleAdvancedFilterChange('tags', [...advancedFilters.tags, tag]);
    }
  };

  const handleTagRemove = (tagToRemove: string) => {
    handleAdvancedFilterChange('tags', advancedFilters.tags.filter(tag => tag !== tagToRemove));
  };

  const clearAdvancedFilters = () => {
    setAdvancedFilters({ category: '', tags: [] });
    onFiltersChange({
      ...filters,
      category: '',
      tags: []
    });
  };

  const hasAdvancedFilters = advancedFilters.category !== '' || advancedFilters.tags.length > 0;

  return (
    <div className={`${className}`}>
      {/* Mobile Filter Toggle */}
      <div className="md:hidden mb-4">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex items-center space-x-2 px-4 py-2 bg-white border border-gray-300 rounded-lg shadow-sm hover:bg-gray-50 transition-colors"
        >
          <FunnelIcon className="w-4 h-4" />
          <span>Advanced Filters</span>
          {hasAdvancedFilters && (
            <span className="px-2 py-0.5 bg-blue-100 text-blue-800 text-xs rounded-full">
              {[advancedFilters.category, ...advancedFilters.tags].filter(Boolean).length}
            </span>
          )}
        </button>
      </div>

      {/* Filter Panel */}
      <div className={`
        ${isOpen ? 'block' : 'hidden md:block'}
        bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-sm p-4 space-y-4
      `}>
        {/* Header */}
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-medium text-gray-900 dark:text-white">Advanced Filters</h3>
          {hasAdvancedFilters && (
            <button
              onClick={clearAdvancedFilters}
              className="text-sm text-blue-600 hover:text-blue-800 transition-colors"
            >
              Clear all
            </button>
          )}
        </div>

        {/* Category */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Category
          </label>
          <select
            value={advancedFilters.category}
            onChange={(e) => handleAdvancedFilterChange('category', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
          >
            <option value="">All Categories</option>
            {categories.map((category) => (
              <option key={category.value} value={category.value}>
                {category.label}
              </option>
            ))}
          </select>
        </div>

        {/* Tags */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Tags
          </label>
          <div className="space-y-2">
            {/* Selected Tags */}
            {advancedFilters.tags.length > 0 && (
              <div className="flex flex-wrap gap-1">
                {advancedFilters.tags.map((tag, index) => (
                  <span
                    key={index}
                    className="inline-flex items-center px-2 py-1 text-xs bg-blue-100 text-blue-800 rounded-md"
                  >
                    {tag}
                    <button
                      type="button"
                      onClick={() => handleTagRemove(tag)}
                      className="ml-1 hover:bg-blue-200 rounded-full p-0.5 transition-colors"
                    >
                      <XMarkIcon className="w-3 h-3" />
                    </button>
                  </span>
                ))}
              </div>
            )}
            
            {/* Tag Input */}
            <input
              type="text"
              placeholder="Add tags..."
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ',') {
                  e.preventDefault();
                  const tag = e.currentTarget.value.trim();
                  if (tag) {
                    handleTagAdd(tag);
                    e.currentTarget.value = '';
                  }
                }
              }}
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
            />
          </div>
        </div>

        {/* Mobile Close Button */}
        <div className="md:hidden pt-4 border-t border-gray-200">
          <button
            onClick={() => setIsOpen(false)}
            className="w-full px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
          >
            Close Filters
          </button>
        </div>
      </div>
    </div>
  );
}