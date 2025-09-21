'use client';

import React from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { 
  ArrowLeftIcon,
  ClockIcon,
  CalendarIcon,
  UserIcon,
  ChevronRightIcon,
  CheckCircleIcon,
  InformationCircleIcon,
  ExclamationTriangleIcon
} from '@heroicons/react/24/outline';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { PublicHeader } from '@/components/layout/public-header';

interface Article {
  id: string;
  title: string;
  content: string;
  category: string;
  categoryId: string;
  readTime: string;
  lastUpdated: string;
  author: string;
  slug: string;
  relatedArticles: string[];
}

export default function ArticlePage() {
  const params = useParams();
  const slug = params?.slug as string;

  // Mock article data - in a real app, this would be fetched from a CMS or API
  const mockArticles: Record<string, Article> = {
    'getting-started-with-kaori': {
      id: '1',
      title: 'Getting started with Kaori AI',
      content: `
        <h2>Welcome to Kaori, your AI productivity coach!</h2>
        
        <p>Kaori is designed to be your personal productivity companion, learning from your patterns and helping you achieve your goals. This guide will walk you through everything you need to know to get started.</p>
        
        <h3>What is Kaori?</h3>
        <p>Kaori is an advanced AI system that combines:</p>
        <ul>
          <li><strong>Mood-aware planning:</strong> Adapts to your emotional state</li>
          <li><strong>Behavioral learning:</strong> Learns from your productivity patterns</li>
          <li><strong>Context-aware memory:</strong> Remembers your preferences and goals</li>
          <li><strong>Privacy-first design:</strong> Your data stays secure</li>
        </ul>
        
        <h3>Starting your first conversation</h3>
        <p>To begin chatting with Kaori:</p>
        <ol>
          <li>Click on the chat icon in the bottom right corner</li>
          <li>Type "Hello Kaori" or ask a question about your productivity</li>
          <li>Kaori will respond and start learning about your needs</li>
        </ol>
        
        <div class="tip">
          <strong>💡 Pro tip:</strong> Be specific about your goals and challenges. The more context you provide, the better Kaori can help you.
        </div>
        
        <h3>Understanding Kaori's responses</h3>
        <p>Kaori uses three tiers of intelligence:</p>
        <ul>
          <li><strong>Tier 1:</strong> Basic CRUD operations and simple responses</li>
          <li><strong>Tier 2:</strong> RAG-enhanced memory with contextual understanding</li>
          <li><strong>Tier 3:</strong> Context-aware memory with deep behavioral insights</li>
        </ul>
        
        <h3>Making the most of Kaori</h3>
        <p>To get the best experience:</p>
        <ul>
          <li>Share your mood regularly through mood tracking</li>
          <li>Be honest about your productivity challenges</li>
          <li>Ask specific questions about your tasks and habits</li>
          <li>Provide feedback on Kaori's suggestions</li>
        </ul>
        
        <div class="warning">
          <strong>⚠️ Important:</strong> Kaori learns from your interactions, so the more you use it, the better it becomes at helping you.
        </div>
      `,
      category: 'Getting Started',
      categoryId: 'getting-started',
      readTime: '3 min read',
      lastUpdated: '2024-12-15',
      author: 'Kriyzen Team',
      slug: 'getting-started-with-kaori',
      relatedArticles: ['setting-up-mood-tracking', 'understanding-kaori-ai-responses']
    },
    'setting-up-mood-tracking': {
      id: '2',
      title: 'Setting up mood tracking',
      content: `
        <h2>Configure mood tracking for better productivity</h2>
        
        <p>Mood tracking is a core feature of Kriyzen that helps Kaori understand your emotional patterns and optimize your productivity schedule accordingly.</p>
        
        <h3>Why mood tracking matters</h3>
        <p>Your mood affects your productivity in significant ways:</p>
        <ul>
          <li><strong>Energy levels:</strong> Different moods correlate with different energy levels</li>
          <li><strong>Task preferences:</strong> Some tasks are easier when you're in certain moods</li>
          <li><strong>Decision making:</strong> Mood influences your ability to make good decisions</li>
          <li><strong>Focus and concentration:</strong> Emotional state affects your ability to focus</li>
        </ul>
        
        <h3>How to set up mood tracking</h3>
        <p>Follow these steps to configure mood tracking:</p>
        <ol>
          <li>Go to Settings → Mood Tracking</li>
          <li>Enable automatic mood prompts</li>
          <li>Choose your preferred mood categories</li>
          <li>Set up reminder notifications</li>
        </ol>
        
        <h3>Types of mood prompts</h3>
        <p>Kriyzen offers three types of mood prompts:</p>
        <ul>
          <li><strong>Session Start:</strong> When you begin a new work session</li>
          <li><strong>Accomplishment:</strong> After completing a task or goal</li>
          <li><strong>Conversational:</strong> During chats with Kaori</li>
        </ul>
        
        <div class="tip">
          <strong>💡 Pro tip:</strong> Enable all three types for the most comprehensive mood data.
        </div>
        
        <h3>Using mood data effectively</h3>
        <p>Once you start tracking your mood:</p>
        <ul>
          <li>Kaori will suggest optimal times for different types of tasks</li>
          <li>You'll get insights about your productivity patterns</li>
          <li>Kaori can recommend breaks when you're feeling overwhelmed</li>
          <li>Your schedule will adapt based on your emotional state</li>
        </ul>
      `,
      category: 'Getting Started',
      categoryId: 'getting-started',
      readTime: '2 min read',
      lastUpdated: '2024-12-14',
      author: 'Kriyzen Team',
      slug: 'setting-up-mood-tracking',
      relatedArticles: ['getting-started-with-kaori', 'mood-tracking-features']
    }
  };

  const article = mockArticles[slug];

  if (!slug || !article) {
    return (
      <div className="min-h-screen bg-white dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            Article not found
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mb-8">
            The article you're looking for doesn't exist.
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

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      {/* Header */}
      <PublicHeader />

      <main>
        {/* Article Header */}
        <div className="relative isolate overflow-hidden bg-white dark:bg-gray-900 pt-14">
          <div className="mx-auto max-w-4xl px-6 py-16 lg:px-8">
            <div className="flex items-center mb-8">
              <Button variant="ghost" size="sm" asChild>
                <Link href={`/help/category/${article.categoryId}`}>
                  <ArrowLeftIcon className="h-4 w-4 mr-2" />
                  Back to {article.category}
                </Link>
              </Button>
            </div>
            
            <div className="max-w-3xl">
              <div className="mb-6">
                <Badge variant="outline" className="mb-4">
                  {article.category}
                </Badge>
                <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
                  {article.title}
                </h1>
                
                <div className="flex items-center space-x-6 text-sm text-gray-500 dark:text-gray-400">
                  <div className="flex items-center">
                    <ClockIcon className="h-4 w-4 mr-2" />
                    {article.readTime}
                  </div>
                  <div className="flex items-center">
                    <CalendarIcon className="h-4 w-4 mr-2" />
                    Updated {new Date(article.lastUpdated).toLocaleDateString()}
                  </div>
                  <div className="flex items-center">
                    <UserIcon className="h-4 w-4 mr-2" />
                    {article.author}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Article Content */}
        <div className="bg-white dark:bg-gray-900 py-16">
          <div className="mx-auto max-w-3xl px-6 lg:px-8">
            <div 
              className="prose prose-lg max-w-none dark:prose-invert prose-headings:text-gray-900 dark:prose-headings:text-white prose-p:text-gray-700 dark:prose-p:text-gray-300 prose-strong:text-gray-900 dark:prose-strong:text-white prose-ul:text-gray-700 dark:prose-ul:text-gray-300 prose-ol:text-gray-700 dark:prose-ol:text-gray-300"
              dangerouslySetInnerHTML={{ __html: article.content }}
            />
          </div>
        </div>

        {/* Related Articles */}
        {article.relatedArticles.length > 0 && (
          <div className="bg-gray-50 dark:bg-gray-800 py-16">
            <div className="mx-auto max-w-4xl px-6 lg:px-8">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-8">
                Related Articles
              </h2>
              
              <div className="space-y-4">
                {article.relatedArticles.map((relatedSlug) => {
                  const relatedArticle = mockArticles[relatedSlug];
                  if (!relatedArticle) return null;
                  
                  return (
                    <Link key={relatedSlug} href={`/help/article/${relatedSlug}`}>
                      <Card className="hover:shadow-lg transition-shadow duration-300 cursor-pointer">
                        <CardContent className="p-6">
                          <div className="flex items-center justify-between">
                            <div className="flex-1">
                              <h3 className="font-semibold text-gray-900 dark:text-white mb-1">
                                {relatedArticle.title}
                              </h3>
                              <div className="flex items-center space-x-4 text-sm text-gray-500 dark:text-gray-400">
                                <span>{relatedArticle.category}</span>
                                <span>•</span>
                                <span>{relatedArticle.readTime}</span>
                              </div>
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
        )}

        {/* Help Feedback */}
        <div className="bg-white dark:bg-gray-900 py-16">
          <div className="mx-auto max-w-4xl px-6 lg:px-8 text-center">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              Was this article helpful?
            </h2>
            <p className="text-gray-600 dark:text-gray-400 mb-8">
              Help us improve our documentation by providing feedback.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button className="!bg-emerald-600 hover:!bg-emerald-600">
                Yes, it was helpful
              </Button>
              <Button variant="outline">
                No, I need more help
              </Button>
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
