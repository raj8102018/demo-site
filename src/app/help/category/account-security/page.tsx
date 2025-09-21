'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowLeftIcon, ShieldCheckIcon, ClockIcon } from '@heroicons/react/24/outline';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

export default function AccountSecurityCategoryPage() {
  const articles = [
    {
      title: 'Privacy & Security',
      description: 'Comprehensive guide to KAORI\'s privacy-first design and security measures.',
      slug: 'privacy-security',
      readTime: '4 min read',
      featured: true
    },
    {
      title: 'Managing your account settings',
      description: 'How to update your profile, preferences, and account information.',
      slug: 'managing-account-settings',
      readTime: '3 min read',
      featured: true
    },
    {
      title: 'Two-factor authentication (2FA)',
      description: 'Set up and manage two-factor authentication for enhanced account security.',
      slug: 'two-factor-authentication',
      readTime: '3 min read',
      featured: false
    },
    {
      title: 'Password security best practices',
      description: 'Tips for creating and managing strong passwords for your KAORI account.',
      slug: 'password-security-best-practices',
      readTime: '2 min read',
      featured: false
    },
    {
      title: 'Data export and portability',
      description: 'How to export your data and understand your data portability rights.',
      slug: 'data-export-portability',
      readTime: '3 min read',
      featured: false
    },
    {
      title: 'Account deletion and data removal',
      description: 'How to permanently delete your account and remove all your data.',
      slug: 'account-deletion-data-removal',
      readTime: '2 min read',
      featured: false
    },
    {
      title: 'Privacy controls and preferences',
      description: 'Manage your privacy settings and control how your data is used.',
      slug: 'privacy-controls-preferences',
      readTime: '3 min read',
      featured: false
    },
    {
      title: 'Security notifications and alerts',
      description: 'Understanding security alerts and how to respond to them.',
      slug: 'security-notifications-alerts',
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
            <div className="w-12 h-12 bg-green-100 dark:bg-green-900/20 rounded-lg flex items-center justify-center mr-4">
              <ShieldCheckIcon className="h-6 w-6 text-green-600 dark:text-green-400" />
            </div>
            <div>
              <h1 className="text-4xl font-bold">Account & Security</h1>
              <p className="text-lg text-gray-600 dark:text-gray-400">Manage your account and privacy settings</p>
            </div>
          </div>
        </div>

        {/* Featured Articles */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold mb-6">Featured Articles</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {articles.filter(article => article.featured).map((article, index) => (
              <Link key={index} href={`/help/article/${article.slug}`}>
                <Card className="hover:shadow-lg transition-shadow duration-300 cursor-pointer border-green-200 dark:border-green-700">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-3">
                      <Badge className="bg-green-600 text-white text-xs">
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
          <h2 className="text-2xl font-bold mb-6">All Account & Security Articles</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {articles.map((article, index) => (
              <Link key={index} href={`/help/article/${article.slug}`}>
                <Card className="hover:shadow-lg transition-shadow duration-300 cursor-pointer">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-3">
                      <Badge variant="outline" className="text-xs">
                        Account & Security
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
          <h3 className="text-xl font-semibold mb-4">Need Help with Your Account?</h3>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            Our support team is here to help with any account or security questions.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button className="bg-emerald-600 hover:bg-emerald-700" asChild>
              <Link href="/help/contact">Contact Support</Link>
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
