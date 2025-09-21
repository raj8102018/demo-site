"use client";

import React, { useState, useEffect } from 'react';
import { TaskCategory, CategoryOption } from '@/lib/types/api';
import { apiClient } from '@/lib/api/client';
import { ChevronDownIcon, CheckIcon } from '@heroicons/react/24/outline';

interface CategorySelectorProps {
  value?: TaskCategory;
  onChange: (category: TaskCategory | undefined) => void;
  placeholder?: string;
  className?: string;
  disabled?: boolean;
}

export default function CategorySelector({
  value,
  onChange,
  placeholder = "Select category",
  className = "",
  disabled = false
}: CategorySelectorProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [categories, setCategories] = useState<CategoryOption[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        setLoading(true);
        const response = await apiClient.getCategories();
        if (response.success && response.data) {
          setCategories(response.data);
        } else {
          setError('Failed to load categories');
        }
      } catch (err) {
        setError('Failed to load categories');
        console.error('Error fetching categories:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchCategories();
  }, []);

  const selectedCategory = categories.find(cat => cat.value === value);

  const handleSelect = (category: CategoryOption) => {
    onChange(category.value as TaskCategory);
    setIsOpen(false);
  };

  const handleClear = (e: React.MouseEvent) => {
    e.stopPropagation();
    onChange(undefined);
  };

  if (loading) {
    return (
      <div className={`relative ${className}`}>
        <div className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-gray-50 animate-pulse">
          <div className="h-4 bg-gray-200 rounded w-24"></div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className={`relative ${className}`}>
        <div className="w-full px-3 py-2 border border-red-300 rounded-lg bg-red-50 text-red-600 text-sm">
          {error}
        </div>
      </div>
    );
  }

  return (
    <div className={`relative ${className}`}>
      <button
        type="button"
        onClick={() => !disabled && setIsOpen(!isOpen)}
        disabled={disabled}
        className={`
          w-full px-3 py-2 text-left border rounded-lg transition-colors
          ${disabled 
            ? 'bg-gray-50 text-gray-400 cursor-not-allowed' 
            : 'bg-white hover:border-blue-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500'
          }
          ${isOpen ? 'border-blue-500 ring-1 ring-blue-500' : 'border-gray-300'}
        `}
      >
        <div className="flex items-center justify-between">
          <span className={selectedCategory ? 'text-gray-900' : 'text-gray-500'}>
            {selectedCategory ? selectedCategory.label : placeholder}
          </span>
          <div className="flex items-center space-x-1">
            {selectedCategory && !disabled && (
              <div
                onClick={handleClear}
                className="p-1 hover:bg-gray-100 rounded-full transition-colors cursor-pointer"
              >
                <svg className="w-3 h-3 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </div>
            )}
            <ChevronDownIcon 
              className={`w-4 h-4 text-gray-400 transition-transform ${isOpen ? 'rotate-180' : ''}`} 
            />
          </div>
        </div>
      </button>

      {isOpen && (
        <>
          {/* Backdrop for mobile */}
          <div 
            className="fixed inset-0 z-10 md:hidden" 
            onClick={() => setIsOpen(false)}
          />
          
          {/* Dropdown */}
          <div className="absolute z-20 w-full mt-1 bg-white border border-gray-300 rounded-lg shadow-lg max-h-60 overflow-auto">
            {categories.map((category) => (
              <button
                key={category.value}
                type="button"
                onClick={() => handleSelect(category)}
                className={`
                  w-full px-3 py-2 text-left hover:bg-gray-50 transition-colors
                  ${value === category.value ? 'bg-blue-50 text-blue-700' : 'text-gray-900'}
                `}
              >
                <div className="flex items-center justify-between">
                  <span>{category.label}</span>
                  {value === category.value && (
                    <CheckIcon className="w-4 h-4 text-blue-600" />
                  )}
                </div>
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
