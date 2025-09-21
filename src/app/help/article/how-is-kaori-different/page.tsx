'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowLeftIcon, ShieldCheckIcon, CpuChipIcon, HeartIcon, ClockIcon } from '@heroicons/react/24/outline';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function HowIsKaoriDifferentPage() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white">
      <div className="container mx-auto px-4 py-8 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <Link href="/help" className="inline-flex items-center text-emerald-600 hover:text-emerald-500 mb-4">
            <ArrowLeftIcon className="h-4 w-4 mr-2" />
            Back to Help Center
          </Link>
          <h1 className="text-4xl font-bold mb-4">How is KAORI Different?</h1>
          <p className="text-lg text-gray-600 dark:text-gray-400">
            A privacy-first, behavioral-adaptive productivity coach unlike any other tool
          </p>
        </div>

        {/* Main Content */}
        <div className="max-w-4xl mx-auto">
          <Card className="mb-8">
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold mb-6">The KAORI Difference</h2>
              
              <p className="text-lg leading-relaxed mb-6">
                KAORI stands out as a <strong>privacy-first, behavioral-adaptive productivity coach</strong> 
                deeply integrated with your mood, habits, and real-time context. Unlike traditional productivity 
                tools that force rigid systems, KAORI adapts to you.
              </p>

              <div className="bg-gradient-to-r from-emerald-50 to-blue-50 dark:from-emerald-900/20 dark:to-blue-900/20 rounded-lg p-6 mb-6">
                <h3 className="text-xl font-semibold mb-3 text-emerald-800 dark:text-emerald-200">
                  Traditional Apps vs. KAORI
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <h4 className="font-semibold text-red-600 dark:text-red-400 mb-2">Traditional Tools</h4>
                    <ul className="text-sm space-y-1 text-gray-600 dark:text-gray-400">
                      <li>• Rigid, one-size-fits-all systems</li>
                      <li>• Manual data entry and updates</li>
                      <li>• Fixed schedules regardless of mood</li>
                      <li>• Generic advice and tips</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold text-emerald-600 dark:text-emerald-400 mb-2">KAORI</h4>
                    <ul className="text-sm space-y-1 text-gray-600 dark:text-gray-400">
                      <li>• Adapts to your unique patterns</li>
                      <li>• Learns from your behavior</li>
                      <li>• Mood-aware scheduling</li>
                      <li>• Personalized coaching</li>
                    </ul>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Key Differentiators */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  <ShieldCheckIcon className="h-8 w-8 text-emerald-600 mr-3" />
                  <h3 className="text-xl font-semibold">Privacy-First Design</h3>
                </div>
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  Your data stays private with options for on-device processing. 
                  KAORI respects your privacy while providing powerful insights.
                </p>
                <ul className="text-sm space-y-1 text-gray-500 dark:text-gray-400">
                  <li>• On-device processing options</li>
                  <li>• User-controlled data retention</li>
                  <li>• GDPR compliance</li>
                  <li>• No third-party data sharing</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  <CpuChipIcon className="h-8 w-8 text-emerald-600 mr-3" />
                  <h3 className="text-xl font-semibold">Behavioral Adaptation</h3>
                </div>
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  KAORI learns from your behavior patterns and adapts its recommendations 
                  to match your natural working style and preferences.
                </p>
                <ul className="text-sm space-y-1 text-gray-500 dark:text-gray-400">
                  <li>• Learns your productivity patterns</li>
                  <li>• Adapts to your energy cycles</li>
                  <li>• Personalized recommendations</li>
                  <li>• Continuous improvement</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  <HeartIcon className="h-8 w-8 text-emerald-600 mr-3" />
                  <h3 className="text-xl font-semibold">Mood Integration</h3>
                </div>
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  Unlike other tools that ignore your emotional state, KAORI integrates 
                  mood tracking to provide more effective and sustainable productivity.
                </p>
                <ul className="text-sm space-y-1 text-gray-500 dark:text-gray-400">
                  <li>• Mood-aware scheduling</li>
                  <li>• Emotional state consideration</li>
                  <li>• Sustainable productivity</li>
                  <li>• Mental health awareness</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  <ClockIcon className="h-8 w-8 text-emerald-600 mr-3" />
                  <h3 className="text-xl font-semibold">Real-Time Context</h3>
                </div>
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  KAORI provides proactive check-ins and real-time adjustments based on 
                  your current context, not just static schedules.
                </p>
                <ul className="text-sm space-y-1 text-gray-500 dark:text-gray-400">
                  <li>• Proactive check-ins</li>
                  <li>• Real-time adjustments</li>
                  <li>• Context-aware suggestions</li>
                  <li>• Dynamic scheduling</li>
                </ul>
              </CardContent>
            </Card>
          </div>

          {/* Two-Way Conversations */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="text-2xl">Real Conversations, Not Just Commands</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-lg leading-relaxed mb-6">
                KAORI offers <strong>real, two-way conversations</strong> and proactive check-ins, 
                with a schedule that adapts to your energy and mood signals, rather than just fixed time slots. 
                KAORI learns from your behavior and provides personalized insights to help you build sustainable 
                routines, acting like a digital coach or therapist, not just a static tool.
              </p>
              
              <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-6">
                <h4 className="font-semibold mb-3">What This Means for You:</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <h5 className="font-medium text-emerald-600 dark:text-emerald-400 mb-2">Instead of...</h5>
                    <ul className="text-sm space-y-1 text-gray-600 dark:text-gray-400">
                      <li>• Rigid task lists</li>
                      <li>• Fixed schedules</li>
                      <li>• One-way commands</li>
                      <li>• Generic advice</li>
                    </ul>
                  </div>
                  <div>
                    <h5 className="font-medium text-emerald-600 dark:text-emerald-400 mb-2">You get...</h5>
                    <ul className="text-sm space-y-1 text-gray-600 dark:text-gray-400">
                      <li>• Flexible, adaptive planning</li>
                      <li>• Mood-responsive scheduling</li>
                      <li>• Interactive conversations</li>
                      <li>• Personalized coaching</li>
                    </ul>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* CTA */}
          <div className="text-center">
            <h3 className="text-xl font-semibold mb-4">Experience the Difference</h3>
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              See how KAORI's adaptive approach can transform your productivity.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button className="bg-emerald-600 hover:bg-emerald-700" asChild>
                <Link href="/register">Try KAORI Free</Link>
              </Button>
              <Button variant="outline" asChild>
                <Link href="/help/article/who-can-benefit">Who Can Benefit?</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
