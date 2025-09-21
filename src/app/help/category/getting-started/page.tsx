'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowLeftIcon, RocketLaunchIcon, ClockIcon } from '@heroicons/react/24/outline';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

export default function GettingStartedCategoryPage() {
  const articles = [
    {
      title: 'What is KAORI?',
      description: 'Learn about your personal AI productivity coach and how it can help you achieve your goals.',
      slug: 'what-is-kaori',
      readTime: '3 min read',
      featured: true
    },
    {
      title: 'Who can benefit from KAORI?',
      description: 'Discover if KAORI is right for you and how different users benefit from our AI coach.',
      slug: 'who-can-benefit',
      readTime: '3 min read',
      featured: true
    },
    {
      title: 'How to get started with KAORI',
      description: 'Step-by-step guide to setting up your account and taking your first steps with KAORI.',
      slug: 'getting-started-with-kaori',
      readTime: '5 min read',
      featured: false
    },
    {
      title: 'Setting up your first task',
      description: 'Learn how to create and manage your first task in KAORI.',
      slug: 'setting-up-first-task',
      readTime: '2 min read',
      featured: false
    },
    {
      title: 'Creating your first goal',
      description: 'Guide to setting up meaningful goals that KAORI can help you achieve.',
      slug: 'creating-first-goal',
      readTime: '3 min read',
      featured: false
    },
    {
      title: 'Understanding the dashboard',
      description: 'Navigate your KAORI dashboard and understand all the key features.',
      slug: 'understanding-dashboard',
      readTime: '4 min read',
      featured: false
    },
    {
      title: 'Account setup and preferences',
      description: 'Configure your account settings and personalize your KAORI experience.',
      slug: 'account-setup-preferences',
      readTime: '3 min read',
      featured: false
    },
    {
      title: 'Mobile app setup',
      description: 'Get KAORI on your mobile device and sync across all your devices.',
      slug: 'mobile-app-setup',
      readTime: '2 min read',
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
            <div className="w-12 h-12 bg-emerald-100 dark:bg-emerald-900/20 rounded-lg flex items-center justify-center mr-4">
              <RocketLaunchIcon className="h-6 w-6 text-emerald-600 dark:text-emerald-400" />
            </div>
            <div>
              <h1 className="text-4xl font-bold">Getting Started</h1>
              <p className="text-lg text-gray-600 dark:text-gray-400">Learn the basics and set up your account</p>
            </div>
          </div>
        </div>

        {/* Featured Articles */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold mb-6">Featured Articles</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {articles.filter(article => article.featured).map((article, index) => (
              <Link key={index} href={`/help/article/${article.slug}`}>
                <Card className="hover:shadow-lg transition-shadow duration-300 cursor-pointer border-emerald-200 dark:border-emerald-700">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-3">
                      <Badge className="bg-emerald-600 text-white text-xs">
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
          <h2 className="text-2xl font-bold mb-6">All Getting Started Articles</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {articles.map((article, index) => (
              <Link key={index} href={`/help/article/${article.slug}`}>
                <Card className="hover:shadow-lg transition-shadow duration-300 cursor-pointer">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-3">
                      <Badge variant="outline" className="text-xs">
                        Getting Started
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
          <h3 className="text-xl font-semibold mb-4">Ready to Get Started?</h3>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            Create your free account and begin your journey with KAORI today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button className="bg-emerald-600 hover:bg-emerald-700" asChild>
              <Link href="/register">Get Started Free</Link>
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
