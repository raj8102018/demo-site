'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowLeftIcon, BriefcaseIcon, AcademicCapIcon, LightBulbIcon, HeartIcon, CogIcon } from '@heroicons/react/24/outline';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function WhoCanBenefitPage() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white">
      <div className="container mx-auto px-4 py-8 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <Link href="/help" className="inline-flex items-center text-emerald-600 hover:text-emerald-500 mb-4">
            <ArrowLeftIcon className="h-4 w-4 mr-2" />
            Back to Help Center
          </Link>
          <h1 className="text-4xl font-bold mb-4">Who Can Benefit from KAORI?</h1>
          <p className="text-lg text-gray-600 dark:text-gray-400">
            KAORI is designed for diverse users who want productivity that adapts to their unique needs
          </p>
        </div>

        {/* Main Content */}
        <div className="max-w-4xl mx-auto">
          <Card className="mb-8">
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold mb-6">Built for Everyone</h2>
              
              <p className="text-lg leading-relaxed mb-6">
                KAORI is designed for a diverse range of users, each with unique productivity challenges 
                and goals. Whether you're managing a startup, studying for exams, or balancing multiple 
                projects, KAORI adapts to your specific needs and working style.
              </p>

              <div className="bg-emerald-50 dark:bg-emerald-900/20 rounded-lg p-6">
                <h3 className="text-xl font-semibold mb-3 text-emerald-800 dark:text-emerald-200">
                  The Common Thread
                </h3>
                <p className="text-emerald-700 dark:text-emerald-300">
                  All KAORI users share one thing: they want productivity that works with their natural 
                  rhythms, not against them. They value personalized guidance over rigid systems.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* User Types */}
          <div className="space-y-6 mb-8">
            {/* Busy Professionals */}
            <Card>
              <CardContent className="p-6">
                <div className="flex items-start">
                  <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/20 rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
                    <BriefcaseIcon className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">Busy Professionals & Founders</h3>
                    <p className="text-gray-600 dark:text-gray-400 mb-4">
                      Need adaptable schedules and fewer manual updates? KAORI helps you manage 
                      complex workloads without the overhead of traditional productivity systems.
                    </p>
                    <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4">
                      <h4 className="font-semibold text-blue-800 dark:text-blue-200 mb-2">Perfect for:</h4>
                      <ul className="text-sm space-y-1 text-blue-700 dark:text-blue-300">
                        <li>• Entrepreneurs juggling multiple priorities</li>
                        <li>• Executives managing teams and projects</li>
                        <li>• Consultants with varying client demands</li>
                        <li>• Anyone with unpredictable schedules</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Students & Creatives */}
            <Card>
              <CardContent className="p-6">
                <div className="flex items-start">
                  <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/20 rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
                    <AcademicCapIcon className="h-6 w-6 text-purple-600 dark:text-purple-400" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">Students & Creatives</h3>
                    <p className="text-gray-600 dark:text-gray-400 mb-4">
                      Looking to break down large goals and reduce procrastination? KAORI helps you 
                      tackle big projects by understanding your creative rhythms and energy patterns.
                    </p>
                    <div className="bg-purple-50 dark:bg-purple-900/20 rounded-lg p-4">
                      <h4 className="font-semibold text-purple-800 dark:text-purple-200 mb-2">Perfect for:</h4>
                      <ul className="text-sm space-y-1 text-purple-700 dark:text-purple-300">
                        <li>• Students managing coursework and deadlines</li>
                        <li>• Writers and artists with irregular inspiration</li>
                        <li>• Researchers tackling long-term projects</li>
                        <li>• Anyone who struggles with procrastination</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Wellbeing-Minded Individuals */}
            <Card>
              <CardContent className="p-6">
                <div className="flex items-start">
                  <div className="w-12 h-12 bg-green-100 dark:bg-green-900/20 rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
                    <HeartIcon className="h-6 w-6 text-green-600 dark:text-green-400" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">Wellbeing-Minded Individuals</h3>
                    <p className="text-gray-600 dark:text-gray-400 mb-4">
                      Interested in understanding how your mood impacts your productivity? KAORI 
                      helps you build sustainable habits that support both your goals and your mental health.
                    </p>
                    <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-4">
                      <h4 className="font-semibold text-green-800 dark:text-green-200 mb-2">Perfect for:</h4>
                      <ul className="text-sm space-y-1 text-green-700 dark:text-green-300">
                        <li>• People focused on work-life balance</li>
                        <li>• Those recovering from burnout</li>
                        <li>• Individuals tracking mood patterns</li>
                        <li>• Anyone prioritizing mental health</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Remote Workers */}
            <Card>
              <CardContent className="p-6">
                <div className="flex items-start">
                  <div className="w-12 h-12 bg-orange-100 dark:bg-orange-900/20 rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
                    <LightBulbIcon className="h-6 w-6 text-orange-600 dark:text-orange-400" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">Remote Workers</h3>
                    <p className="text-gray-600 dark:text-gray-400 mb-4">
                      Juggling multiple projects and maintaining focus? KAORI helps remote workers 
                      stay organized and motivated without the structure of a traditional office.
                    </p>
                    <div className="bg-orange-50 dark:bg-orange-900/20 rounded-lg p-4">
                      <h4 className="font-semibold text-orange-800 dark:text-orange-200 mb-2">Perfect for:</h4>
                      <ul className="text-sm space-y-1 text-orange-700 dark:text-orange-300">
                        <li>• Freelancers managing multiple clients</li>
                        <li>• Remote employees staying connected</li>
                        <li>• Digital nomads maintaining routines</li>
                        <li>• Anyone working from home</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* ADHD & Executive Function */}
            <Card>
              <CardContent className="p-6">
                <div className="flex items-start">
                  <div className="w-12 h-12 bg-indigo-100 dark:bg-indigo-900/20 rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
                    <CogIcon className="h-6 w-6 text-indigo-600 dark:text-indigo-400" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">ADHD & Executive Function Challenges</h3>
                    <p className="text-gray-600 dark:text-gray-400 mb-4">
                      Facing ADHD or executive function challenges? KAORI provides gentle, adaptive 
                      support that works with your brain's natural patterns rather than against them.
                    </p>
                    <div className="bg-indigo-50 dark:bg-indigo-900/20 rounded-lg p-4">
                      <h4 className="font-semibold text-indigo-800 dark:text-indigo-200 mb-2">Perfect for:</h4>
                      <ul className="text-sm space-y-1 text-indigo-700 dark:text-indigo-300">
                        <li>• People with ADHD seeking structure</li>
                        <li>• Those with executive function difficulties</li>
                        <li>• Individuals needing gentle reminders</li>
                        <li>• Anyone who benefits from adaptive systems</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Success Stories */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="text-2xl">Real Results</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-emerald-600 mb-2">73%</div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    of users report improved task completion rates
                  </p>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-emerald-600 mb-2">85%</div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    feel more in control of their schedule
                  </p>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-emerald-600 mb-2">91%</div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    appreciate the mood-aware planning
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* CTA */}
          <div className="text-center">
            <h3 className="text-xl font-semibold mb-4">Ready to See if KAORI is Right for You?</h3>
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              Join thousands of users who have found their perfect productivity companion.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button className="bg-emerald-600 hover:bg-emerald-700" asChild>
                <Link href="/register">Start Your Journey</Link>
              </Button>
              <Button variant="outline" asChild>
                <Link href="/help/article/what-can-i-do">What Can I Do with KAORI?</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
