'use client';

import React, { useState, useEffect } from 'react';
import { OnboardingWrapper } from '@/components/onboarding/onboarding-wrapper';
import { PageWrapper } from '@/components/ui/page-wrapper';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { CheckIcon, LockClosedIcon, SparklesIcon, CpuChipIcon, ShieldCheckIcon } from '@heroicons/react/24/outline';
import { useAuth } from '@/lib/contexts/auth-context';
import { motion } from 'framer-motion';

export default function UpgradePage() {
  const { user } = useAuth();
  const [currentPlan, setCurrentPlan] = useState('free');
  const [usageStats, setUsageStats] = useState({
    aiMessages: 15,
    aiLimit: 50,
    moodEntries: 8,
    tasksCreated: 23
  });

  // Determine current plan from user data
  useEffect(() => {
    if (user) {
      // This would come from user subscription data in a real app
      setCurrentPlan('free'); // Default to free for now
    }
  }, [user]);

  const plans = [
    {
      name: 'Kriyzen Free',
      id: 'free',
      price: '$0',
      period: 'forever',
      description: 'Perfect for getting started',
      features: [
        { name: 'Unlimited tasks, habits, and goals', included: true, locked: false },
        { name: 'Basic mood tracking', included: true, locked: false },
        { name: 'Streak visualizations', included: true, locked: false },
        { name: 'Manual CRUD operations', included: true, locked: false },
        { name: 'Basic insights dashboard', included: true, locked: false },
        { name: 'Mobile app access', included: true, locked: false }
      ],
      cta: 'Current Plan',
      ctaLink: '#',
      isCurrent: true,
      color: 'gray'
    },
    {
      name: 'Kriyzen Plus',
      id: 'plus',
      price: '$9.99',
      period: 'per month',
      description: 'AI-powered productivity for serious achievers',
      features: [
        { name: 'Everything in Free', included: true, locked: false },
        { name: 'Kaori AI chat (50 messages/month)', included: true, locked: false },
        { name: 'Advanced mood analytics', included: true, locked: false },
        { name: 'Smart task prioritization', included: true, locked: false },
        { name: 'Habit streak insights', included: true, locked: false },
        { name: 'Email support', included: true, locked: false },
        { name: 'Priority feature requests', included: true, locked: false }
      ],
      cta: 'Upgrade to Plus',
      ctaLink: '/payment?plan=plus',
      isCurrent: false,
      color: 'emerald',
      popular: true
    },
    {
      name: 'Kriyzen Premium',
      id: 'premium',
      price: '$19.99',
      period: 'per month',
      description: 'Complete AI coaching experience',
      features: [
        { name: 'Everything in Plus', included: true, locked: false },
        { name: 'Unlimited AI conversations', included: true, locked: false },
        { name: 'Full RAG-powered Kaori', included: true, locked: false },
        { name: 'Context-aware memory system', included: true, locked: false },
        { name: 'Advanced behavioral insights', included: true, locked: false },
        { name: 'Voice agent access (coming soon)', included: true, locked: false },
        { name: 'Priority support', included: true, locked: false },
        { name: 'Custom integrations', included: true, locked: false }
      ],
      cta: 'Upgrade to Premium',
      ctaLink: '/payment?plan=premium',
      isCurrent: false,
      color: 'blue'
    },
    {
      name: 'Kriyzen Ultimate',
      id: 'ultimate',
      price: '$49.99',
      period: 'per month',
      description: 'The ultimate personalized AI coach',
      features: [
        { name: 'Everything in Premium', included: true, locked: false },
        { name: 'Reinforcement learning engine', included: true, locked: false },
        { name: 'On-device privacy mode', included: true, locked: false },
        { name: 'Custom AI model training', included: true, locked: false },
        { name: 'White-label options', included: true, locked: false },
        { name: 'Dedicated account manager', included: true, locked: false },
        { name: 'Custom development', included: true, locked: false },
        { name: 'SLA guarantee', included: true, locked: false }
      ],
      cta: 'Contact Sales',
      ctaLink: '/contact',
      isCurrent: false,
      color: 'purple'
    }
  ];

  const getPlanCardClasses = (plan: any) => {
    const baseClasses = 'relative transition-all duration-300 ease-in-out hover:shadow-lg';
    const currentClasses = plan.isCurrent 
      ? 'bg-accent-50 dark:bg-accent-900/20 border-2 border-accent-500 dark:border-accent-400' 
      : 'border-2 border-gray-200 dark:border-gray-700 hover:-translate-y-1 hover:border-accent-300 dark:hover:border-accent-600';
    const popularClasses = plan.popular && !plan.isCurrent
      ? 'shadow-lg border-2 border-accent-500 dark:border-accent-400' 
      : '';
    
    return `${baseClasses} ${currentClasses} ${popularClasses}`;
  };

  const getPlanButtonClasses = (plan: any) => {
    if (plan.isCurrent) {
      return 'w-full bg-gray-300 dark:bg-gray-600 text-gray-600 dark:text-gray-400 py-3 rounded-lg font-semibold text-lg cursor-not-allowed';
    }
    
    return 'w-full accent-bg hover:accent-bg-600 text-white py-3 rounded-lg font-semibold text-lg shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-300 ease-in-out';
  };

  const handleUpgrade = (planId: string) => {
    if (planId === 'free') return; // Can't upgrade to free
    
    // In a real app, this would redirect to payment processing
    // window.location.href = `/payment?plan=${planId}`;
  };

  return (
    <OnboardingWrapper>
      <PageWrapper>
        <div className="h-full bg-gray-50 dark:bg-gray-900">
          {/* Header */}
          <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 px-6 py-4">
            <div className="max-w-7xl mx-auto">
              <div className="flex items-center justify-between">
                <div>
                  <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                    Upgrade Your Plan
                  </h1>
                  <p className="text-gray-600 dark:text-gray-400 mt-1">
                    Unlock your full potential with Kaori
                  </p>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="text-right">
                    <p className="text-sm text-gray-500 dark:text-gray-400">Current Plan</p>
                    <p className="font-semibold text-gray-900 dark:text-white">Kriyzen Free</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Usage Stats */}
          <div className="px-6 py-6">
            <div className="max-w-7xl mx-auto">
              <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
                <CardHeader>
                  <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white">
                    Your Current Usage
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div className="text-center p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                      <div className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">
                        {usageStats.aiMessages}
                      </div>
                      <div className="text-sm text-gray-600 dark:text-gray-400">
                        AI Messages Used
                      </div>
                      <div className="text-xs text-gray-500 dark:text-gray-500 mt-1">
                        of {usageStats.aiLimit} this month
                      </div>
                    </div>
                    <div className="text-center p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                      <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                        {usageStats.moodEntries}
                      </div>
                      <div className="text-sm text-gray-600 dark:text-gray-400">
                        Mood Entries
                      </div>
                      <div className="text-xs text-gray-500 dark:text-gray-500 mt-1">
                        this month
                      </div>
                    </div>
                    <div className="text-center p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                      <div className="text-2xl font-bold text-purple-600 dark:text-purple-400">
                        {usageStats.tasksCreated}
                      </div>
                      <div className="text-sm text-gray-600 dark:text-gray-400">
                        Tasks Created
                      </div>
                      <div className="text-xs text-gray-500 dark:text-gray-500 mt-1">
                        this month
                      </div>
                    </div>
                    <div className="text-center p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                      <div className="text-2xl font-bold text-orange-600 dark:text-orange-400">
                        3
                      </div>
                      <div className="text-sm text-gray-600 dark:text-gray-400">
                        Active Habits
                      </div>
                      <div className="text-xs text-gray-500 dark:text-gray-500 mt-1">
                        current streak
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Plans Grid */}
          <div className="px-6 pb-6">
            <div className="max-w-7xl mx-auto">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {plans.map((plan, index) => (
                  <motion.div
                    key={plan.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Card className={`${getPlanCardClasses(plan)} flex flex-col h-full border-2`}>
                      {plan.popular && !plan.isCurrent && (
                        <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                          <Badge className="accent-bg text-white px-3 py-1 text-xs font-semibold">
                            Most Popular
                          </Badge>
                        </div>
                      )}
                      
                      {plan.isCurrent && (
                        <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                          <Badge className="bg-gray-600 text-white px-3 py-1 text-xs font-semibold">
                            Your Current Plan
                          </Badge>
                        </div>
                      )}

                      <CardHeader className="text-center pb-4">
                        <CardTitle className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                          {plan.name}
                        </CardTitle>
                        <div className="mb-2">
                          <span className="text-3xl font-bold text-gray-900 dark:text-white">
                            {plan.price}
                          </span>
                          <span className="text-gray-600 dark:text-gray-400 ml-1 text-sm">
                            {plan.period}
                          </span>
                        </div>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          {plan.description}
                        </p>
                      </CardHeader>

                      <CardContent className="space-y-3 flex-1">
                        {plan.features.map((feature, featureIndex) => (
                          <div key={featureIndex} className="flex items-start space-x-3">
                            {feature.included ? (
                              <CheckIcon className="h-4 w-4 accent-text flex-shrink-0 mt-0.5" />
                            ) : (
                              <LockClosedIcon className="h-4 w-4 text-gray-400 dark:text-gray-500 flex-shrink-0 mt-0.5" />
                            )}
                            <span className={`text-sm ${feature.included ? 'text-gray-700 dark:text-gray-300' : 'text-gray-500 dark:text-gray-500'}`}>
                              {feature.name}
                            </span>
                          </div>
                        ))}
                      </CardContent>

                      <div className="p-6 pt-4 mt-auto">
                        <Button 
                          className={getPlanButtonClasses(plan)}
                          onClick={() => handleUpgrade(plan.id)}
                          disabled={plan.isCurrent}
                        >
                          {plan.cta}
                        </Button>
                      </div>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          {/* Benefits Section */}
          <div className="px-6 pb-6">
            <div className="max-w-7xl mx-auto">
              <Card className="bg-gradient-to-r from-emerald-50 to-blue-50 dark:from-emerald-900/20 dark:to-blue-900/20 border-emerald-200 dark:border-emerald-700">
                <CardContent className="p-8">
                  <div className="text-center mb-8">
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                      Why Upgrade?
                    </h2>
                    <p className="text-gray-600 dark:text-gray-400">
                      Join thousands of users who've transformed their productivity with Kaori
                    </p>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="text-center">
                      <div className="w-12 h-12 accent-bg rounded-lg flex items-center justify-center mx-auto mb-4">
                        <CpuChipIcon className="h-6 w-6 text-white" />
                      </div>
                      <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                        AI-Powered Insights
                      </h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        Get personalized recommendations based on your patterns and mood
                      </p>
                    </div>
                    
                    <div className="text-center">
                      <div className="w-12 h-12 accent-bg rounded-lg flex items-center justify-center mx-auto mb-4">
                        <SparklesIcon className="h-6 w-6 text-white" />
                      </div>
                      <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                        Unlimited Conversations
                      </h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        Chat with Kaori as much as you need without limits
                      </p>
                    </div>
                    
                    <div className="text-center">
                      <div className="w-12 h-12 accent-bg rounded-lg flex items-center justify-center mx-auto mb-4">
                        <ShieldCheckIcon className="h-6 w-6 text-white" />
                      </div>
                      <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                        Priority Support
                      </h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        Get help when you need it with dedicated support channels
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </PageWrapper>
    </OnboardingWrapper>
  );
}
