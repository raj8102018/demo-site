'use client';

import React, { useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { 
  MagnifyingGlassIcon, 
  BookOpenIcon, 
  QuestionMarkCircleIcon,
  ChatBubbleLeftRightIcon,
  LightBulbIcon,
  CogIcon,
  ShieldCheckIcon,
  RocketLaunchIcon,
  ArrowRightIcon,
  ChevronRightIcon
} from '@heroicons/react/24/outline';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { PublicHeader } from '@/components/layout/public-header';

export default function HelpPage() {
  const [searchQuery, setSearchQuery] = useState('');

  const helpCategories = [
    {
      id: 'getting-started',
      name: 'Getting Started',
      description: 'Learn the basics and set up your account',
      icon: RocketLaunchIcon,
      color: 'emerald',
      articleCount: 8,
      popular: true
    },
    {
      id: 'features',
      name: 'Features & Usage',
      description: 'Master Kriyzen\'s powerful productivity tools',
      icon: LightBulbIcon,
      color: 'blue',
      articleCount: 12,
      popular: true
    },
    {
      id: 'kaori-ai',
      name: 'Kaori AI Coach',
      description: 'Everything about your AI productivity coach',
      icon: ChatBubbleLeftRightIcon,
      color: 'purple',
      articleCount: 10,
      popular: true
    },
    {
      id: 'troubleshooting',
      name: 'Troubleshooting',
      description: 'Fix common issues and get back on track',
      icon: CogIcon,
      color: 'orange',
      articleCount: 6,
      popular: false
    },
    {
      id: 'account-security',
      name: 'Account & Security',
      description: 'Manage your account and privacy settings',
      icon: ShieldCheckIcon,
      color: 'green',
      articleCount: 5,
      popular: false
    },
    {
      id: 'billing',
      name: 'Billing & Plans',
      description: 'Questions about subscriptions and payments',
      icon: BookOpenIcon,
      color: 'indigo',
      articleCount: 4,
      popular: false
    }
  ];

  const popularArticles = [
    {
      title: 'What is KAORI?',
      category: 'Getting Started',
      readTime: '3 min read',
      slug: 'what-is-kaori'
    },
    {
      title: 'How is KAORI different from other tools?',
      category: 'Kaori AI Coach',
      readTime: '4 min read',
      slug: 'how-is-kaori-different'
    },
    {
      title: 'Who can benefit from KAORI?',
      category: 'Getting Started',
      readTime: '3 min read',
      slug: 'who-can-benefit'
    },
    {
      title: 'KAORI Pricing Plans',
      category: 'Billing & Plans',
      readTime: '5 min read',
      slug: 'pricing-plans'
    },
    {
      title: 'Privacy & Security',
      category: 'Account & Security',
      readTime: '4 min read',
      slug: 'privacy-security'
    }
  ];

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

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      // Navigate to search results
      window.location.href = `/help/search?q=${encodeURIComponent(searchQuery.trim())}`;
    }
  };

  return (
    <>
      <Head>
        <title>Help Center - Kriyzen AI Productivity Coach</title>
        <meta name="description" content="Get help with Kriyzen - your AI productivity coach. Find answers to common questions, learn about features, and get support." />
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no" />
        <meta name="theme-color" content="#059669" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="apple-mobile-web-app-title" content="Kriyzen Help" />
      </Head>
      <div className="min-h-screen bg-white dark:bg-gray-900">
      {/* Header */}
      <PublicHeader />

      <main>
        {/* Hero Section */}
        <div className="relative isolate overflow-hidden bg-white dark:bg-gray-900 pt-14">
          <div className="absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-80" aria-hidden="true">
            <div className="relative left-[calc(50%-11rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-[#34d399] to-[#065f46] opacity-30 sm:left-[calc(50%-30rem)] sm:w-[72.1875rem]" style={{clipPath: 'polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)'}}></div>
          </div>
          <div className="mx-auto max-w-7xl px-6 py-24 sm:py-32 lg:px-8">
            <div className="mx-auto max-w-2xl lg:text-center">
              <h1 className="mt-10 text-4xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-6xl">
                How can we{' '}
                <span className="text-gradient">help you?</span>
              </h1>
              <p className="mt-6 text-lg leading-8 text-gray-600 dark:text-gray-300">
                Find answers, learn new features, and get the most out of your Kriyzen experience. 
                Our comprehensive help center has everything you need.
              </p>
            </div>
          </div>
        </div>

        {/* Search Section */}
        <div className="bg-white dark:bg-gray-900 py-16">
          <div className="mx-auto max-w-4xl px-6 lg:px-8">
            <form onSubmit={handleSearch} className="relative">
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
            <p className="mt-4 text-center text-sm text-gray-500 dark:text-gray-400">
              Try searching for "mood tracking", "Kaori AI", or "getting started"
            </p>
          </div>
        </div>

        {/* Popular Articles */}
        <div className="bg-white dark:bg-gray-900 py-16">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                Popular Articles
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-400">
                Most helpful articles to get you started
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {popularArticles.map((article, index) => (
                <Link key={index} href={`/help/article/${article.slug}`}>
                  <Card className="hover:shadow-lg transition-shadow duration-300 cursor-pointer">
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between mb-3">
                        <Badge variant="outline" className="text-xs">
                          {article.category}
                        </Badge>
                        <span className="text-xs text-gray-500 dark:text-gray-400">
                          {article.readTime}
                        </span>
                      </div>
                      <h3 className="font-semibold text-gray-900 dark:text-white mb-2 line-clamp-2">
                        {article.title}
                      </h3>
                      <div className="flex items-center text-emerald-600 text-sm font-medium">
                        Read article
                        <ArrowRightIcon className="ml-1 h-4 w-4" />
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Help Categories */}
        <div className="bg-gray-50 dark:bg-gray-800 py-24 sm:py-32">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                Browse by Category
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-400">
                Find help organized by topic
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {helpCategories.map((category) => {
                const IconComponent = category.icon;
                return (
                  <Link key={category.id} href={`/help/category/${category.id}`}>
                    <Card className="hover:shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer h-full">
                      <CardHeader className="pb-4">
                        <div className="flex items-center justify-between mb-4">
                          <div className={`p-3 rounded-lg ${getCategoryColorClasses(category.color)}`}>
                            <IconComponent className="h-6 w-6" />
                          </div>
                          {category.popular && (
                            <Badge className="bg-emerald-600 text-white text-xs">
                              Popular
                            </Badge>
                          )}
                        </div>
                        <CardTitle className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                          {category.name}
                        </CardTitle>
                        <p className="text-gray-600 dark:text-gray-400 text-sm">
                          {category.description}
                        </p>
                      </CardHeader>
                      <CardContent className="pt-0">
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-500 dark:text-gray-400">
                            {category.articleCount} articles
                          </span>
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

        {/* Contact Support Section */}
        <div className="bg-white dark:bg-gray-900 py-24 sm:py-32">
          <div className="mx-auto max-w-4xl px-6 lg:px-8 text-center">
            <div className="mx-auto w-16 h-16 bg-emerald-100 dark:bg-emerald-900/20 rounded-full flex items-center justify-center mb-8">
              <QuestionMarkCircleIcon className="h-8 w-8 text-emerald-600" />
            </div>
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              Still need help?
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 mb-8">
              Can't find what you're looking for? Our support team is here to help you succeed.
            </p>
            <div className="flex justify-center">
              <Button className="!bg-emerald-600 hover:!bg-emerald-600" size="lg" asChild>
                <a href="/help/contact">
                  Contact Support
                </a>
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
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 mb-8">
              <div>
                <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4">Product</h3>
                <ul className="space-y-3">
                  <li><a href="/pricing" className="text-sm text-gray-600 dark:text-gray-400 hover:text-emerald-600">Plans & Pricing</a></li>
                  <li><a href="/features" className="text-sm text-gray-600 dark:text-gray-400 hover:text-emerald-600">Features</a></li>
                  <li><a href="/security" className="text-sm text-gray-600 dark:text-gray-400 hover:text-emerald-600">Security</a></li>
                </ul>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4">Support</h3>
                <ul className="space-y-3">
                  <li><a href="/help" className="text-sm text-gray-600 dark:text-gray-400 hover:text-emerald-600">Help Center</a></li>
                  <li><a href="/help/contact" className="text-sm text-gray-600 dark:text-gray-400 hover:text-emerald-600">Contact Support</a></li>
                  <li><a href="/status" className="text-sm text-gray-600 dark:text-gray-400 hover:text-emerald-600">System Status</a></li>
                </ul>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4">Company</h3>
                <ul className="space-y-3">
                  <li><a href="/about" className="text-sm text-gray-600 dark:text-gray-400 hover:text-emerald-600">About Us</a></li>
                  <li><a href="/blog" className="text-sm text-gray-600 dark:text-gray-400 hover:text-emerald-600">Blog</a></li>
                  <li><a href="/careers" className="text-sm text-gray-600 dark:text-gray-400 hover:text-emerald-600">Careers</a></li>
                </ul>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4">Legal</h3>
                <ul className="space-y-3">
                  <li><a href="/privacy" className="text-sm text-gray-600 dark:text-gray-400 hover:text-emerald-600">Privacy Policy</a></li>
                  <li><a href="/terms" className="text-sm text-gray-600 dark:text-gray-400 hover:text-emerald-600">Terms of Service</a></li>
                  <li><a href="/cookies" className="text-sm text-gray-600 dark:text-gray-400 hover:text-emerald-600">Cookie Policy</a></li>
                </ul>
              </div>
            </div>
            <div className="border-t border-gray-900/10 dark:border-gray-700/10 pt-8">
              <p className="text-xs leading-5 text-gray-500 dark:text-gray-400">&copy; 2025 Kriyzen. All rights reserved.</p>
            </div>
          </div>
        </div>
      </footer>
      </div>
    </>
  );
}
