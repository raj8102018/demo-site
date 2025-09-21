'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowLeftIcon, SparklesIcon, CpuChipIcon, HeartIcon } from '@heroicons/react/24/outline';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function WhatIsKaoriPage() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white">
      <div className="container mx-auto px-4 py-8 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <Link href="/help" className="inline-flex items-center text-emerald-600 hover:text-emerald-500 mb-4">
            <ArrowLeftIcon className="h-4 w-4 mr-2" />
            Back to Help Center
          </Link>
          <h1 className="text-4xl font-bold mb-4">What is KAORI?</h1>
          <p className="text-lg text-gray-600 dark:text-gray-400">
            Your personal AI productivity coach that learns how you work best
          </p>
        </div>

        {/* Main Content */}
        <div className="max-w-4xl mx-auto">
          <Card className="mb-8">
            <CardContent className="p-8">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-gradient-to-r from-emerald-500 to-emerald-600 rounded-lg flex items-center justify-center mr-4">
                  <SparklesIcon className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold">Meet KAORI</h2>
                  <p className="text-gray-600 dark:text-gray-400">Your AI Productivity Coach</p>
                </div>
              </div>
              
              <p className="text-lg leading-relaxed mb-6">
                KAORI is your personal <strong>AI productivity coach that learns how you work best</strong>. 
                It helps you manage tasks, set goals, and build habits through natural conversation. 
                Unlike traditional apps that impose rigid systems, KAORI adapts to how you're feeling and 
                what you actually get done each day, providing productivity that works with your natural rhythms.
              </p>

              <div className="bg-emerald-50 dark:bg-emerald-900/20 rounded-lg p-6 mb-6">
                <h3 className="text-xl font-semibold mb-3 text-emerald-800 dark:text-emerald-200">
                  Why KAORI is Different
                </h3>
                <p className="text-emerald-700 dark:text-emerald-300">
                  Traditional productivity tools force you to adapt to their system. KAORI adapts to you, 
                  learning your patterns, preferences, and energy levels to provide truly personalized guidance.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Key Features */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  <CpuChipIcon className="h-8 w-8 text-emerald-600 mr-3" />
                  <h3 className="text-xl font-semibold">Natural Conversations</h3>
                </div>
                <p className="text-gray-600 dark:text-gray-400">
                  Chat with KAORI like you would with a real coach. Ask questions, share challenges, 
                  and get personalized advice through natural dialogue.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  <HeartIcon className="h-8 w-8 text-emerald-600 mr-3" />
                  <h3 className="text-xl font-semibold">Mood-Aware Planning</h3>
                </div>
                <p className="text-gray-600 dark:text-gray-400">
                  KAORI understands how your mood affects your productivity and adjusts your schedule 
                  accordingly, helping you work with your natural energy patterns.
                </p>
              </CardContent>
            </Card>
          </div>

          {/* What You Can Do */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="text-2xl">What You Can Do with KAORI</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-start">
                  <div className="w-2 h-2 bg-emerald-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                  <p><strong>Chat naturally</strong> with your AI coach about your goals and challenges</p>
                </div>
                <div className="flex items-start">
                  <div className="w-2 h-2 bg-emerald-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                  <p><strong>Smart task management</strong> - organize tasks, set goals, and track habits effortlessly</p>
                </div>
                <div className="flex items-start">
                  <div className="w-2 h-2 bg-emerald-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                  <p><strong>Mood-aware planning</strong> where your schedule adjusts to how you're feeling</p>
                </div>
                <div className="flex items-start">
                  <div className="w-2 h-2 bg-emerald-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                  <p><strong>Behavioral insights</strong> to understand your productivity patterns</p>
                </div>
                <div className="flex items-start">
                  <div className="w-2 h-2 bg-emerald-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                  <p><strong>Beautiful visualizations</strong> to track streaks and progress</p>
                </div>
                <div className="flex items-start">
                  <div className="w-2 h-2 bg-emerald-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                  <p><strong>Cross-platform sync</strong> - seamless access across all your devices</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* CTA */}
          <div className="text-center">
            <h3 className="text-xl font-semibold mb-4">Ready to meet KAORI?</h3>
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              Start your journey with your personal AI productivity coach today.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button className="bg-emerald-600 hover:bg-emerald-700" asChild>
                <Link href="/register">Get Started Free</Link>
              </Button>
              <Button variant="outline" asChild>
                <Link href="/help/article/how-to-get-started">Learn How to Get Started</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
