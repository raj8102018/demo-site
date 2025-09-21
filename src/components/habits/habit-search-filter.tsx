'use client';

import React, { useEffect } from 'react';
import { Search, X } from 'lucide-react';

interface HabitSearchFilterProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

export default function HabitSearchFilter({ searchQuery, onSearchChange }: HabitSearchFilterProps) {

  // Debounced search
  useEffect(() => {
    const timer = setTimeout(() => {
      onSearchChange(searchQuery.trim());
    }, 300);

    return () => clearTimeout(timer);
  }, [searchQuery, onSearchChange]);

  const clearSearch = () => {
    onSearchChange('');
  };

  const hasActiveSearch = searchQuery.trim().length > 0;

  return (
    <div className="space-y-3 sm:space-y-4">
      {/* Search Bar */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4 sm:w-5 sm:h-5" />
        <input
          type="text"
          placeholder="Search habits..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          className="w-full pl-9 sm:pl-10 pr-4 py-2.5 sm:py-3 border border-gray-200 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 text-sm sm:text-base"
        />
        {hasActiveSearch && (
          <button
            onClick={clearSearch}
            className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300"
          >
            <X className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>
        )}
      </div>

    </div>
  );
}

