'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowLeftIcon, BookOpenIcon, ClockIcon } from '@heroicons/react/24/outline';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

export default function BillingCategoryPage() {
  const articles = [
    {
      title: 'KAORI Pricing Plans',
      description: 'Complete overview of all pricing tiers from Free to Ultimate Privacy, with feature comparisons.',
      slug: 'pricing-plans',
      readTime: '5 min read',
      featured: true
    },
    {
      title: 'Upgrading your KAORI plan',
      description: 'Step-by-step guide to upgrading your subscription and unlocking new features.',
      slug: 'upgrading-your-plan',
      readTime: '3 min read',
      featured: true
    },
    {
      title: 'Understanding billing cycles',
      description: 'Learn about monthly and annual billing, proration, and payment schedules.',
      slug: 'understanding-billing-cycles',
      readTime: '3 min read',
      featured: false
    },
    {
      title: 'Managing payment methods',
      description: 'How to add, update, or remove payment methods from your account.',
      slug: 'managing-payment-methods',
      readTime: '2 min read',
      featured: false
    },
    {
      title: 'Canceling your subscription',
      description: 'How to cancel your subscription and what happens to your data.',
      slug: 'canceling-subscription',
      readTime: '3 min read',
      featured: false
    },
    {
      title: 'Refund policy and requests',
      description: 'Our refund policy and how to request a refund if eligible.',
      slug: 'refund-policy-requests',
      readTime: '2 min read',
      featured: false
    },
    {
      title: 'Student discounts',
      description: 'How to get 50% off any paid plan with a valid student email.',
      slug: 'student-discounts',
      readTime: '2 min read',
      featured: false
    },
    {
      title: 'Enterprise and team plans',
      description: 'Custom pricing and features for teams and organizations.',
      slug: 'enterprise-team-plans',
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
            <div className="w-12 h-12 bg-indigo-100 dark:bg-indigo-900/20 rounded-lg flex items-center justify-center mr-4">
              <BookOpenIcon className="h-6 w-6 text-indigo-600 dark:text-indigo-400" />
            </div>
            <div>
              <h1 className="text-4xl font-bold">Billing & Plans</h1>
              <p className="text-lg text-gray-600 dark:text-gray-400">Questions about subscriptions and payments</p>
            </div>
          </div>
        </div>

        {/* Featured Articles */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold mb-6">Featured Articles</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {articles.filter(article => article.featured).map((article, index) => (
              <Link key={index} href={`/help/article/${article.slug}`}>
                <Card className="hover:shadow-lg transition-shadow duration-300 cursor-pointer border-indigo-200 dark:border-indigo-700">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-3">
                      <Badge className="bg-indigo-600 text-white text-xs">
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
          <h2 className="text-2xl font-bold mb-6">All Billing & Plans Articles</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {articles.map((article, index) => (
              <Link key={index} href={`/help/article/${article.slug}`}>
                <Card className="hover:shadow-lg transition-shadow duration-300 cursor-pointer">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-3">
                      <Badge variant="outline" className="text-xs">
                        Billing & Plans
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
          <h3 className="text-xl font-semibold mb-4">Ready to Upgrade?</h3>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            Choose the plan that fits your needs and unlock KAORI's full potential.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button className="bg-emerald-600 hover:bg-emerald-700" asChild>
              <Link href="/pricing">View All Plans</Link>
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
