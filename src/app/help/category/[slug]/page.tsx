'use client';

import React from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { 
  ArrowLeftIcon,
  ClockIcon,
  DocumentTextIcon,
  BookOpenIcon,
  LightBulbIcon,
  ChatBubbleLeftRightIcon,
  CogIcon,
  ShieldCheckIcon,
  RocketLaunchIcon,
  ChevronRightIcon
} from '@heroicons/react/24/outline';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { PublicHeader } from '@/components/layout/public-header';

interface Article {
  id: string;
  title: string;
  excerpt: string;
  readTime: string;
  slug: string;
  isNew?: boolean;
  isUpdated?: boolean;
}

interface Category {
  id: string;
  name: string;
  description: string;
  icon: any;
  color: string;
  articles: Article[];
}

export default function CategoryPage() {
  const params = useParams();
  const slug = params?.slug as string;

  const categories: Record<string, Category> = {
    'getting-started': {
      id: 'getting-started',
      name: 'Getting Started',
      description: 'Learn the basics and set up your account to get the most out of Kriyzen.',
      icon: RocketLaunchIcon,
      color: 'emerald',
      articles: [
        {
          id: '1',
          title: 'Welcome to Kriyzen - Your AI Productivity Coach',
          excerpt: 'Get introduced to Kriyzen and learn how it can transform your productivity with AI-powered insights.',
          readTime: '5 min read',
          slug: 'welcome-to-kriyzen',
          isNew: true
        },
        {
          id: '2',
          title: 'Setting up your account',
          excerpt: 'Step-by-step guide to create your Kriyzen account and complete the onboarding process.',
          readTime: '3 min read',
          slug: 'setting-up-your-account'
        },
        {
          id: '3',
          title: 'Getting started with Kaori AI',
          excerpt: 'Learn how to start your first conversation with Kaori and understand how AI coaching works.',
          readTime: '4 min read',
          slug: 'getting-started-with-kaori'
        },
        {
          id: '4',
          title: 'Understanding the dashboard',
          excerpt: 'Navigate your Kriyzen dashboard and understand all the key features and sections.',
          readTime: '3 min read',
          slug: 'understanding-the-dashboard'
        },
        {
          id: '5',
          title: 'Setting up mood tracking',
          excerpt: 'Configure mood tracking to help Kaori understand your emotional patterns.',
          readTime: '2 min read',
          slug: 'setting-up-mood-tracking'
        },
        {
          id: '6',
          title: 'Creating your first task',
          excerpt: 'Learn how to create, organize, and manage tasks in Kriyzen.',
          readTime: '3 min read',
          slug: 'creating-your-first-task'
        },
        {
          id: '7',
          title: 'Setting up your first habit',
          excerpt: 'Create and track habits to build lasting positive behaviors.',
          readTime: '4 min read',
          slug: 'setting-up-your-first-habit'
        },
        {
          id: '8',
          title: 'Mobile app setup',
          excerpt: 'Download and set up the Kriyzen mobile app for productivity on the go.',
          readTime: '2 min read',
          slug: 'mobile-app-setup'
        }
      ]
    },
    'features': {
      id: 'features',
      name: 'Features & Usage',
      description: 'Master Kriyzen\'s powerful productivity tools and features.',
      icon: LightBulbIcon,
      color: 'blue',
      articles: [
        {
          id: '1',
          title: 'Task management basics',
          excerpt: 'Learn how to create, organize, and manage tasks effectively in Kriyzen.',
          readTime: '4 min read',
          slug: 'task-management-basics'
        },
        {
          id: '2',
          title: 'Creating your first habit',
          excerpt: 'Step-by-step guide to creating and tracking habits with Kriyzen.',
          readTime: '5 min read',
          slug: 'creating-your-first-habit'
        },
        {
          id: '3',
          title: 'Goal setting and tracking',
          excerpt: 'Set meaningful goals and track your progress towards achieving them.',
          readTime: '4 min read',
          slug: 'goal-setting-and-tracking'
        },
        {
          id: '4',
          title: 'Mood tracking features',
          excerpt: 'Understand how mood tracking works and how it helps optimize your productivity.',
          readTime: '3 min read',
          slug: 'mood-tracking-features'
        },
        {
          id: '5',
          title: 'Insights and analytics',
          excerpt: 'Learn how to interpret your productivity insights and analytics.',
          readTime: '4 min read',
          slug: 'insights-and-analytics'
        },
        {
          id: '6',
          title: 'Time tracking',
          excerpt: 'Track time spent on tasks and analyze your productivity patterns.',
          readTime: '3 min read',
          slug: 'time-tracking'
        },
        {
          id: '7',
          title: 'Notifications and reminders',
          excerpt: 'Configure notifications to stay on top of your tasks and habits.',
          readTime: '2 min read',
          slug: 'notifications-and-reminders'
        },
        {
          id: '8',
          title: 'Data export and backup',
          excerpt: 'Learn how to export your data and create backups of your information.',
          readTime: '3 min read',
          slug: 'data-export-and-backup'
        }
      ]
    },
    'kaori-ai': {
      id: 'kaori-ai',
      name: 'Kaori AI Coach',
      description: 'Everything you need to know about your AI productivity coach.',
      icon: ChatBubbleLeftRightIcon,
      color: 'purple',
      articles: [
        {
          id: '1',
          title: 'Understanding Kaori\'s AI responses',
          excerpt: 'Learn how Kaori analyzes your patterns and provides personalized recommendations.',
          readTime: '5 min read',
          slug: 'understanding-kaori-ai-responses'
        },
        {
          id: '2',
          title: 'AI conversation best practices',
          excerpt: 'Tips for getting the most out of your conversations with Kaori.',
          readTime: '4 min read',
          slug: 'ai-conversation-best-practices'
        },
        {
          id: '3',
          title: 'Kaori AI conversation limits',
          excerpt: 'Understand conversation limits in different plans and how to optimize your usage.',
          readTime: '3 min read',
          slug: 'kaori-ai-conversation-limits'
        },
        {
          id: '4',
          title: 'Personalizing Kaori\'s responses',
          excerpt: 'Customize how Kaori interacts with you based on your preferences.',
          readTime: '3 min read',
          slug: 'personalizing-kaori-responses'
        },
        {
          id: '5',
          title: 'AI-powered insights',
          excerpt: 'Learn about the advanced insights Kaori provides based on your data.',
          readTime: '4 min read',
          slug: 'ai-powered-insights'
        },
        {
          id: '6',
          title: 'Voice interactions with Kaori',
          excerpt: 'Use voice commands and interactions with Kaori (coming soon).',
          readTime: '2 min read',
          slug: 'voice-interactions-with-kaori'
        }
      ]
    }
  };

  const category = categories[slug];

  if (!slug || !category) {
    return (
      <div className="min-h-screen bg-white dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            Category not found
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mb-8">
            The category you're looking for doesn't exist.
          </p>
          <Button asChild>
            <Link href="/help">
              Back to Help Center
            </Link>
          </Button>
        </div>
      </div>
    );
  }

  const getCategoryColorClasses = (color: string) => {
    const colorMap = {
      emerald: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-300',
      blue: 'bg-blue-100 text-blue-700 dark:bg-blue-900/20 dark:text-blue-300',
      purple: 'bg-purple-100 text-purple-700 dark:bg-purple-900/20 dark:text-purple-300',
      orange: 'bg-orange-100 text-orange-700 dark:bg-orange-900/20 dark:text-orange-300',
      green: 'bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-300',
      indigo: 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/20 dark:text-indigo-300'
    };
    return colorMap[color as keyof typeof colorMap] || colorMap.emerald;
  };

  const IconComponent = category.icon;

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      {/* Header */}
      <PublicHeader />

      <main>
        {/* Category Header */}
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
              <div className="flex items-center space-x-4 mb-6">
                <div className={`p-4 rounded-xl ${getCategoryColorClasses(category.color)}`}>
                  <IconComponent className="h-8 w-8" />
                </div>
                <div>
                  <h1 className="text-4xl font-bold text-gray-900 dark:text-white">
                    {category.name}
                  </h1>
                  <p className="text-lg text-gray-600 dark:text-gray-400 mt-2">
                    {category.description}
                  </p>
                </div>
              </div>
              
              <div className="flex items-center space-x-4 text-sm text-gray-500 dark:text-gray-400">
                <span>{category.articles.length} articles</span>
                <span>•</span>
                <span>Updated regularly</span>
              </div>
            </div>
          </div>
        </div>

        {/* Articles List */}
        <div className="bg-white dark:bg-gray-900 py-16">
          <div className="mx-auto max-w-4xl px-6 lg:px-8">
            <div className="space-y-6">
              {category.articles.map((article, index) => (
                <Card key={article.id} className="hover:shadow-lg transition-shadow duration-300">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-3">
                          <span className="text-sm font-medium text-gray-500 dark:text-gray-400">
                            {String(index + 1).padStart(2, '0')}
                          </span>
                          {article.isNew && (
                            <Badge className="bg-emerald-600 text-white text-xs">
                              New
                            </Badge>
                          )}
                          {article.isUpdated && (
                            <Badge variant="outline" className="text-xs">
                              Updated
                            </Badge>
                          )}
                          <div className="flex items-center text-xs text-gray-500 dark:text-gray-400">
                            <ClockIcon className="h-3 w-3 mr-1" />
                            {article.readTime}
                          </div>
                        </div>
                        
                        <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                          {article.title}
                        </h3>
                        
                        <p className="text-gray-600 dark:text-gray-400 mb-4">
                          {article.excerpt}
                        </p>
                        
                        <Link 
                          href={`/help/article/${article.slug}`}
                          className="inline-flex items-center text-emerald-600 hover:text-emerald-700 font-medium"
                        >
                          Read article
                          <ChevronRightIcon className="ml-1 h-4 w-4" />
                        </Link>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>

        {/* Related Categories */}
        <div className="bg-gray-50 dark:bg-gray-800 py-16">
          <div className="mx-auto max-w-4xl px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-8">
              Related Categories
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {Object.entries(categories)
                .filter(([id]) => id !== slug)
                .slice(0, 2)
                .map(([id, relatedCategory]) => {
                  const RelatedIcon = relatedCategory.icon;
                  return (
                    <Link key={id} href={`/help/category/${id}`}>
                      <Card className="hover:shadow-lg transition-all duration-300 hover:-translate-y-1 cursor-pointer">
                        <CardContent className="p-6">
                          <div className="flex items-center space-x-4">
                            <div className={`p-3 rounded-lg ${getCategoryColorClasses(relatedCategory.color)}`}>
                              <RelatedIcon className="h-6 w-6" />
                            </div>
                            <div className="flex-1">
                              <h3 className="font-semibold text-gray-900 dark:text-white mb-1">
                                {relatedCategory.name}
                              </h3>
                              <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                                {relatedCategory.description}
                              </p>
                              <span className="text-xs text-gray-500 dark:text-gray-400">
                                {relatedCategory.articles.length} articles
                              </span>
                            </div>
                            <ChevronRightIcon className="h-5 w-5 text-gray-400" />
                          </div>
                        </CardContent>
                      </Card>
                    </Link>
                  );
                })}
            </div>
          </div>
        </div>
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
