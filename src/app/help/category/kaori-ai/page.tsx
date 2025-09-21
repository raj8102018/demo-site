'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowLeftIcon, ChatBubbleLeftRightIcon, ClockIcon } from '@heroicons/react/24/outline';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

export default function KaoriAICategoryPage() {
  const articles = [
    {
      title: 'How is KAORI different from other tools?',
      description: 'Discover what makes KAORI unique as a privacy-first, behavioral-adaptive productivity coach.',
      slug: 'how-is-kaori-different',
      readTime: '4 min read',
      featured: true
    },
    {
      title: 'Understanding KAORI\'s AI responses',
      description: 'Learn how KAORI communicates and provides personalized coaching through natural conversations.',
      slug: 'understanding-kaori-ai-responses',
      readTime: '5 min read',
      featured: true
    },
    {
      title: 'How to chat with KAORI effectively',
      description: 'Tips and best practices for getting the most out of your conversations with KAORI.',
      slug: 'chatting-with-kaori-effectively',
      readTime: '3 min read',
      featured: false
    },
    {
      title: 'Understanding mood tracking',
      description: 'Learn how KAORI uses mood data to provide better productivity insights and scheduling.',
      slug: 'understanding-mood-tracking',
      readTime: '4 min read',
      featured: false
    },
    {
      title: 'Behavioral insights explained',
      description: 'Discover how KAORI analyzes your patterns to provide personalized productivity recommendations.',
      slug: 'behavioral-insights-explained',
      readTime: '4 min read',
      featured: false
    },
    {
      title: 'AI conversation memory',
      description: 'Understand how KAORI remembers your conversations and uses context to provide better guidance.',
      slug: 'ai-conversation-memory',
      readTime: '3 min read',
      featured: false
    },
    {
      title: 'Customizing KAORI\'s personality',
      description: 'Personalize how KAORI communicates with you to match your preferences and working style.',
      slug: 'customizing-kaori-personality',
      readTime: '3 min read',
      featured: false
    },
    {
      title: 'Advanced AI features',
      description: 'Explore premium AI capabilities and how they can enhance your productivity experience.',
      slug: 'advanced-ai-features',
      readTime: '5 min read',
      featured: false
    },
    {
      title: 'Troubleshooting AI responses',
      description: 'Common issues with KAORI\'s AI and how to resolve them.',
      slug: 'troubleshooting-ai-responses',
      readTime: '3 min read',
      featured: false
    },
    {
      title: 'AI privacy and data handling',
      description: 'Learn how KAORI protects your conversations and personal data.',
      slug: 'ai-privacy-data-handling',
      readTime: '4 min read',
      featured: false
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white">
      <div className="container mx-auto px-4 py-8 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <Link href="/help" className="inline-flex items-center text-emerald-600 hover:text-emerald-500 mb-4">
            <ArrowLeftIcon className="h-4 w-4 mr-2" />
            Back to Help Center
          </Link>
          
          <div className="flex items-center mb-4">
            <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/20 rounded-lg flex items-center justify-center mr-4">
              <ChatBubbleLeftRightIcon className="h-6 w-6 text-purple-600 dark:text-purple-400" />
            </div>
            <div>
              <h1 className="text-4xl font-bold">Kaori AI Coach</h1>
              <p className="text-lg text-gray-600 dark:text-gray-400">Everything about your AI productivity coach</p>
            </div>
          </div>
        </div>

        {/* Featured Articles */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold mb-6">Featured Articles</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {articles.filter(article => article.featured).map((article, index) => (
              <Link key={index} href={`/help/article/${article.slug}`}>
                <Card className="hover:shadow-lg transition-shadow duration-300 cursor-pointer border-purple-200 dark:border-purple-700">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-3">
                      <Badge className="bg-purple-600 text-white text-xs">
                        Featured
                      </Badge>
                      <span className="text-xs text-gray-500 dark:text-gray-400 flex items-center">
                        <ClockIcon className="h-3 w-3 mr-1" />
                        {article.readTime}
                      </span>
                    </div>
                    <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                      {article.title}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">
                      {article.description}
                    </p>
                    <div className="flex items-center text-emerald-600 text-sm font-medium">
                      Read article
                      <ArrowLeftIcon className="ml-1 h-4 w-4 rotate-180" />
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>

        {/* All Articles */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold mb-6">All Kaori AI Coach Articles</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {articles.map((article, index) => (
              <Link key={index} href={`/help/article/${article.slug}`}>
                <Card className="hover:shadow-lg transition-shadow duration-300 cursor-pointer">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-3">
                      <Badge variant="outline" className="text-xs">
                        Kaori AI Coach
                      </Badge>
                      <span className="text-xs text-gray-500 dark:text-gray-400 flex items-center">
                        <ClockIcon className="h-3 w-3 mr-1" />
                        {article.readTime}
                      </span>
                    </div>
                    <h3 className="font-semibold text-gray-900 dark:text-white mb-2 line-clamp-2">
                      {article.title}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 line-clamp-3">
                      {article.description}
                    </p>
                    <div className="flex items-center text-emerald-600 text-sm font-medium">
                      Read article
                      <ArrowLeftIcon className="ml-1 h-4 w-4 rotate-180" />
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center bg-white dark:bg-gray-800 rounded-lg p-8">
          <h3 className="text-xl font-semibold mb-4">Ready to Chat with KAORI?</h3>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            Start a conversation with your AI productivity coach and experience personalized guidance.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button className="bg-emerald-600 hover:bg-emerald-700" asChild>
              <Link href="/register">Start Free Trial</Link>
            </Button>
            <Button variant="outline" asChild>
              <Link href="/help">Browse More Help</Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
