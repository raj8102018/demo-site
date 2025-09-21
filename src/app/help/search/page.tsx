'use client';

import React, { useState, useEffect, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { 
  MagnifyingGlassIcon, 
  ArrowLeftIcon,
  ClockIcon,
  DocumentTextIcon,
  BookOpenIcon,
  LightBulbIcon,
  ChatBubbleLeftRightIcon,
  CogIcon,
  ShieldCheckIcon,
  RocketLaunchIcon
} from '@heroicons/react/24/outline';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { PublicHeader } from '@/components/layout/public-header';

interface SearchResult {
  id: string;
  title: string;
  excerpt: string;
  category: string;
  categoryId: string;
  readTime: string;
  slug: string;
  relevanceScore: number;
}

function SearchContent() {
  const searchParams = useSearchParams();
  const [searchQuery, setSearchQuery] = useState(searchParams?.get('q') || '');
  const [results, setResults] = useState<SearchResult[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);

  // Mock search results - in a real app, this would be an API call
  const mockResults: SearchResult[] = [
    {
      id: '1',
      title: 'Getting started with Kaori AI',
      excerpt: 'Learn how to set up and start using Kaori, your AI productivity coach. This guide covers the basics of mood tracking, task management, and AI conversations.',
      category: 'Getting Started',
      categoryId: 'getting-started',
      readTime: '3 min read',
      slug: 'getting-started-with-kaori',
      relevanceScore: 0.95
    },
    {
      id: '2',
      title: 'Understanding Kaori\'s AI responses',
      excerpt: 'Discover how Kaori analyzes your mood patterns and provides personalized productivity recommendations based on your behavior.',
      category: 'Kaori AI Coach',
      categoryId: 'kaori-ai',
      readTime: '5 min read',
      slug: 'understanding-kaori-ai-responses',
      relevanceScore: 0.88
    },
    {
      id: '3',
      title: 'Setting up mood tracking',
      excerpt: 'Configure mood tracking to help Kaori understand your emotional patterns and optimize your productivity schedule.',
      category: 'Features & Usage',
      categoryId: 'features',
      readTime: '2 min read',
      slug: 'setting-up-mood-tracking',
      relevanceScore: 0.82
    },
    {
      id: '4',
      title: 'Kaori AI conversation limits',
      excerpt: 'Learn about AI conversation limits in different plans and how to make the most of your interactions with Kaori.',
      category: 'Kaori AI Coach',
      categoryId: 'kaori-ai',
      readTime: '3 min read',
      slug: 'kaori-ai-conversation-limits',
      relevanceScore: 0.75
    },
    {
      id: '5',
      title: 'Creating your first habit',
      excerpt: 'Step-by-step guide to creating and tracking habits with Kriyzen\'s habit management system.',
      category: 'Features & Usage',
      categoryId: 'features',
      readTime: '4 min read',
      slug: 'creating-your-first-habit',
      relevanceScore: 0.70
    }
  ];

  const categoryIcons = {
    'getting-started': RocketLaunchIcon,
    'features': LightBulbIcon,
    'kaori-ai': ChatBubbleLeftRightIcon,
    'troubleshooting': CogIcon,
    'account-security': ShieldCheckIcon,
    'billing': BookOpenIcon
  };

  const getCategoryColorClasses = (categoryId: string) => {
    const colorMap = {
      'getting-started': 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-300',
      'features': 'bg-blue-100 text-blue-700 dark:bg-blue-900/20 dark:text-blue-300',
      'kaori-ai': 'bg-purple-100 text-purple-700 dark:bg-purple-900/20 dark:text-purple-300',
      'troubleshooting': 'bg-orange-100 text-orange-700 dark:bg-orange-900/20 dark:text-orange-300',
      'account-security': 'bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-300',
      'billing': 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/20 dark:text-indigo-300'
    };
    return colorMap[categoryId as keyof typeof colorMap] || colorMap['getting-started'];
  };

  useEffect(() => {
    if (searchQuery.trim()) {
      performSearch(searchQuery);
    }
  }, [searchQuery]);

  const performSearch = (query: string) => {
    setIsLoading(true);
    setHasSearched(true);
    
    // Simulate API delay
    setTimeout(() => {
      const filteredResults = mockResults.filter(result => 
        result.title.toLowerCase().includes(query.toLowerCase()) ||
        result.excerpt.toLowerCase().includes(query.toLowerCase()) ||
        result.category.toLowerCase().includes(query.toLowerCase())
      );
      
      // Sort by relevance score
      filteredResults.sort((a, b) => b.relevanceScore - a.relevanceScore);
      
      setResults(filteredResults);
      setIsLoading(false);
    }, 500);
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      performSearch(searchQuery);
    }
  };

  const highlightText = (text: string, query: string) => {
    if (!query.trim()) return text;
    
    const regex = new RegExp(`(${query})`, 'gi');
    const parts = text.split(regex);
    
    return parts.map((part, index) => 
      regex.test(part) ? (
        <mark key={index} className="bg-emerald-200 dark:bg-emerald-800 px-1 rounded">
          {part}
        </mark>
      ) : part
    );
  };

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      {/* Header */}
      <PublicHeader />

      <main>
        {/* Search Header */}
        <div className="relative isolate overflow-hidden bg-white dark:bg-gray-900 pt-14">
          <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
            <div className="flex items-center mb-8">
              <Button variant="ghost" size="sm" asChild>
                <Link href="/help">
                  <ArrowLeftIcon className="h-4 w-4 mr-2" />
                  Back to Help Center
                </Link>
              </Button>
            </div>
            
            <div className="max-w-4xl">
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
                Search Results
              </h1>
              
              <form onSubmit={handleSearch} className="relative mb-8">
                <div className="relative">
                  <MagnifyingGlassIcon className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
                  <Input
                    type="text"
                    placeholder="Search help articles, guides, and FAQs..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-12 pr-4 py-4 text-lg border-2 border-gray-200 dark:border-gray-700 focus:border-emerald-500 focus:ring-emerald-500 rounded-xl"
                  />
                  <Button 
                    type="submit"
                    className="absolute right-2 top-1/2 -translate-y-1/2 !bg-emerald-600 hover:!bg-emerald-600"
                  >
                    Search
                  </Button>
                </div>
              </form>
            </div>
          </div>
        </div>

        {/* Search Results */}
        <div className="bg-white dark:bg-gray-900 py-16">
          <div className="mx-auto max-w-4xl px-6 lg:px-8">
            {isLoading ? (
              <div className="text-center py-12">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-emerald-600 mx-auto mb-4"></div>
                <p className="text-gray-600 dark:text-gray-400">Searching...</p>
              </div>
            ) : hasSearched ? (
              <>
                <div className="mb-8">
                  <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                    {results.length} result{results.length !== 1 ? 's' : ''} for "{searchQuery}"
                  </h2>
                  {results.length === 0 && (
                    <p className="text-gray-600 dark:text-gray-400">
                      No results found. Try different keywords or browse our categories.
                    </p>
                  )}
                </div>

                {results.length > 0 && (
                  <div className="space-y-6">
                    {results.map((result) => {
                      const IconComponent = categoryIcons[result.categoryId as keyof typeof categoryIcons] || DocumentTextIcon;
                      
                      return (
                        <Card key={result.id} className="hover:shadow-lg transition-shadow duration-300">
                          <CardContent className="p-6">
                            <div className="flex items-start space-x-4">
                              <div className={`p-3 rounded-lg ${getCategoryColorClasses(result.categoryId)} flex-shrink-0`}>
                                <IconComponent className="h-5 w-5" />
                              </div>
                              
                              <div className="flex-1 min-w-0">
                                <div className="flex items-center space-x-3 mb-2">
                                  <Badge variant="outline" className="text-xs">
                                    {result.category}
                                  </Badge>
                                  <div className="flex items-center text-xs text-gray-500 dark:text-gray-400">
                                    <ClockIcon className="h-3 w-3 mr-1" />
                                    {result.readTime}
                                  </div>
                                </div>
                                
                                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                                  {highlightText(result.title, searchQuery)}
                                </h3>
                                
                                <p className="text-gray-600 dark:text-gray-400 mb-4 line-clamp-2">
                                  {highlightText(result.excerpt, searchQuery)}
                                </p>
                                
                                <Link 
                                  href={`/help/article/${result.slug}`}
                                  className="inline-flex items-center text-emerald-600 hover:text-emerald-700 text-sm font-medium"
                                >
                                  Read article
                                  <ArrowLeftIcon className="ml-1 h-4 w-4 rotate-180" />
                                </Link>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      );
                    })}
                  </div>
                )}
              </>
            ) : (
              <div className="text-center py-12">
                <MagnifyingGlassIcon className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
                  Start your search
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Enter a search term above to find help articles and guides.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* No Results Help */}
        {hasSearched && results.length === 0 && (
          <div className="bg-gray-50 dark:bg-gray-800 py-16">
            <div className="mx-auto max-w-4xl px-6 lg:px-8 text-center">
              <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">
                Didn't find what you're looking for?
              </h3>
              <p className="text-gray-600 dark:text-gray-400 mb-8">
                Try browsing our categories or contact our support team for personalized help.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button variant="outline" asChild>
                  <Link href="/help">
                    Browse Categories
                  </Link>
                </Button>
                <Button className="!bg-emerald-600 hover:!bg-emerald-600" asChild>
                  <Link href="/help/contact">
                    Contact Support
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="mt-32" aria-labelledby="footer-heading">
        <h2 id="footer-heading" className="sr-only">Footer</h2>
        <div className="mx-auto max-w-7xl px-6 pb-8 lg:px-8">
          <div className="border-t border-gray-900/10 dark:border-gray-700/10 pt-8">
            <p className="text-xs leading-5 text-gray-500 dark:text-gray-400">&copy; 2025 Kriyzen. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <SearchContent />
    </Suspense>
  );
}
