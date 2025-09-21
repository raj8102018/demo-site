'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowLeftIcon, CheckIcon, SparklesIcon, ShieldCheckIcon, StarIcon } from '@heroicons/react/24/outline';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

export default function PricingPlansPage() {
  const plans = [
    {
      name: 'Free Tier',
      price: 'Free',
      description: 'Everything you need to get organized',
      features: [
        'Unlimited task and goal management',
        'Streak visualizations',
        'Progress tracking',
        'Basic mood tracking',
        'Cross-platform sync',
        'Community support'
      ],
      cta: 'Get Started',
      ctaLink: '/register',
      popular: false,
      color: 'gray'
    },
    {
      name: 'Smart Tier',
      price: '$9.99/month',
      description: 'AI-powered productivity with smart suggestions',
      features: [
        'Everything in Free tier',
        '50 AI coaching conversations per month',
        'Basic behavioral insights',
        '7-day conversation memory',
        'Smart suggestions and tips',
        'Priority support'
      ],
      cta: 'Upgrade to Smart',
      ctaLink: '/upgrade',
      popular: true,
      color: 'emerald'
    },
    {
      name: 'Pro Tier',
      price: '$19.99/month',
      description: 'Complete AI-powered productivity transformation',
      features: [
        'Everything in Smart tier',
        'Unlimited AI conversations',
        '30-day conversation memory',
        'Advanced behavioral analytics',
        'Custom productivity insights',
        'Premium support'
      ],
      cta: 'Upgrade to Pro',
      ctaLink: '/upgrade',
      popular: false,
      color: 'blue'
    },
    {
      name: 'Ultimate Privacy Tier',
      price: '$29.99/month',
      description: 'Maximum privacy with complete on-device processing',
      features: [
        'Everything in Pro tier',
        'Complete on-device processing',
        'Custom privacy compliance',
        'Zero data sharing',
        'Advanced security features',
        'Dedicated support'
      ],
      cta: 'Upgrade to Ultimate',
      ctaLink: '/upgrade',
      popular: false,
      color: 'purple'
    }
  ];

  const getColorClasses = (color: string) => {
    const colors = {
      gray: 'border-gray-200 dark:border-gray-700',
      emerald: 'border-emerald-200 dark:border-emerald-700',
      blue: 'border-blue-200 dark:border-blue-700',
      purple: 'border-purple-200 dark:border-purple-700'
    };
    return colors[color as keyof typeof colors] || colors.gray;
  };

  const getBadgeColor = (color: string) => {
    const colors = {
      gray: 'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200',
      emerald: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-800 dark:text-emerald-200',
      blue: 'bg-blue-100 text-blue-800 dark:bg-blue-800 dark:text-blue-200',
      purple: 'bg-purple-100 text-purple-800 dark:bg-purple-800 dark:text-purple-200'
    };
    return colors[color as keyof typeof colors] || colors.gray;
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white">
      <div className="container mx-auto px-4 py-8 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <Link href="/help" className="inline-flex items-center text-emerald-600 hover:text-emerald-500 mb-4">
            <ArrowLeftIcon className="h-4 w-4 mr-2" />
            Back to Help Center
          </Link>
          <h1 className="text-4xl font-bold mb-4">KAORI Pricing Plans</h1>
          <p className="text-lg text-gray-600 dark:text-gray-400">
            Choose the plan that fits your productivity needs and budget
          </p>
        </div>

        {/* Main Content */}
        <div className="max-w-6xl mx-auto">
          {/* Introduction */}
          <Card className="mb-8">
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold mb-6">Find Your Perfect Plan</h2>
              
              <p className="text-lg leading-relaxed mb-6">
                KAORI offers several plans to suit different needs, from getting organized for free 
                to complete AI-powered productivity transformation. All plans include our core features, 
                with advanced AI capabilities and privacy options available in higher tiers.
              </p>

              <div className="bg-emerald-50 dark:bg-emerald-900/20 rounded-lg p-6">
                <h3 className="text-xl font-semibold mb-3 text-emerald-800 dark:text-emerald-200">
                  Start Free, Upgrade When Ready
                </h3>
                <p className="text-emerald-700 dark:text-emerald-300">
                  Begin with our free tier to experience KAORI's core features. Upgrade anytime 
                  to unlock AI coaching conversations and advanced insights as your needs grow.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Pricing Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {plans.map((plan, index) => (
              <Card key={index} className={`relative ${getColorClasses(plan.color)} ${plan.popular ? 'ring-2 ring-emerald-500 dark:ring-emerald-400' : ''}`}>
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <Badge className="bg-emerald-600 text-white px-3 py-1 text-xs font-semibold">
                      Most Popular
                    </Badge>
                  </div>
                )}
                
                <CardHeader className="text-center pb-4">
                  <div className="flex justify-center mb-4">
                    {plan.color === 'gray' && <SparklesIcon className="h-8 w-8 text-gray-600 dark:text-gray-400" />}
                    {plan.color === 'emerald' && <StarIcon className="h-8 w-8 text-emerald-600 dark:text-emerald-400" />}
                    {plan.color === 'blue' && <StarIcon className="h-8 w-8 text-blue-600 dark:text-blue-400" />}
                    {plan.color === 'purple' && <ShieldCheckIcon className="h-8 w-8 text-purple-600 dark:text-purple-400" />}
                  </div>
                  <CardTitle className="text-xl">{plan.name}</CardTitle>
                  <div className="text-3xl font-bold text-gray-900 dark:text-white mt-2">
                    {plan.price}
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                    {plan.description}
                  </p>
                </CardHeader>
                
                <CardContent className="pt-0">
                  <ul className="space-y-3 mb-6">
                    {plan.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-start">
                        <CheckIcon className="h-5 w-5 text-emerald-600 flex-shrink-0 mt-0.5 mr-3" />
                        <span className="text-sm text-gray-600 dark:text-gray-400">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  
                  <Button 
                    className={`w-full ${plan.popular ? 'bg-emerald-600 hover:bg-emerald-700' : 'bg-gray-600 hover:bg-gray-700'} text-white`}
                    asChild
                  >
                    <Link href={plan.ctaLink}>{plan.cta}</Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Feature Comparison */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="text-2xl">Feature Comparison</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200 dark:border-gray-700">
                      <th className="text-left py-3 px-4 font-semibold">Feature</th>
                      <th className="text-center py-3 px-4 font-semibold">Free</th>
                      <th className="text-center py-3 px-4 font-semibold">Smart</th>
                      <th className="text-center py-3 px-4 font-semibold">Pro</th>
                      <th className="text-center py-3 px-4 font-semibold">Ultimate</th>
                    </tr>
                  </thead>
                  <tbody className="space-y-2">
                    <tr className="border-b border-gray-100 dark:border-gray-800">
                      <td className="py-3 px-4">Task & Goal Management</td>
                      <td className="text-center py-3 px-4">✅</td>
                      <td className="text-center py-3 px-4">✅</td>
                      <td className="text-center py-3 px-4">✅</td>
                      <td className="text-center py-3 px-4">✅</td>
                    </tr>
                    <tr className="border-b border-gray-100 dark:border-gray-800">
                      <td className="py-3 px-4">AI Conversations</td>
                      <td className="text-center py-3 px-4">❌</td>
                      <td className="text-center py-3 px-4">50/month</td>
                      <td className="text-center py-3 px-4">Unlimited</td>
                      <td className="text-center py-3 px-4">Unlimited</td>
                    </tr>
                    <tr className="border-b border-gray-100 dark:border-gray-800">
                      <td className="py-3 px-4">Behavioral Insights</td>
                      <td className="text-center py-3 px-4">Basic</td>
                      <td className="text-center py-3 px-4">Basic</td>
                      <td className="text-center py-3 px-4">Advanced</td>
                      <td className="text-center py-3 px-4">Advanced</td>
                    </tr>
                    <tr className="border-b border-gray-100 dark:border-gray-800">
                      <td className="py-3 px-4">Conversation Memory</td>
                      <td className="text-center py-3 px-4">❌</td>
                      <td className="text-center py-3 px-4">7 days</td>
                      <td className="text-center py-3 px-4">30 days</td>
                      <td className="text-center py-3 px-4">30 days</td>
                    </tr>
                    <tr className="border-b border-gray-100 dark:border-gray-800">
                      <td className="py-3 px-4">On-Device Processing</td>
                      <td className="text-center py-3 px-4">❌</td>
                      <td className="text-center py-3 px-4">❌</td>
                      <td className="text-center py-3 px-4">❌</td>
                      <td className="text-center py-3 px-4">✅</td>
                    </tr>
                    <tr>
                      <td className="py-3 px-4">Support</td>
                      <td className="text-center py-3 px-4">Community</td>
                      <td className="text-center py-3 px-4">Priority</td>
                      <td className="text-center py-3 px-4">Premium</td>
                      <td className="text-center py-3 px-4">Dedicated</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>

          {/* FAQ Section */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="text-2xl">Pricing FAQ</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div>
                  <h4 className="font-semibold mb-2">Can I change plans anytime?</h4>
                  <p className="text-gray-600 dark:text-gray-400">
                    Yes! You can upgrade or downgrade your plan at any time. Changes take effect 
                    immediately, and we'll prorate any billing differences.
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Is there a free trial for paid plans?</h4>
                  <p className="text-gray-600 dark:text-gray-400">
                    All paid plans come with a 14-day free trial. You can cancel anytime during 
                    the trial period without being charged.
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">What happens to my data if I downgrade?</h4>
                  <p className="text-gray-600 dark:text-gray-400">
                    Your data is always preserved. When downgrading, you'll retain access to all 
                    your tasks, goals, and habits, but some advanced features may be limited.
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Do you offer student discounts?</h4>
                  <p className="text-gray-600 dark:text-gray-400">
                    Yes! Students can get 50% off any paid plan with a valid student email address. 
                    Contact support to verify your student status.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* CTA */}
          <div className="text-center">
            <h3 className="text-xl font-semibold mb-4">Ready to Choose Your Plan?</h3>
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              Start with our free tier and upgrade when you're ready for more AI-powered features.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button className="bg-emerald-600 hover:bg-emerald-700" asChild>
                <Link href="/register">Start Free</Link>
              </Button>
              <Button variant="outline" asChild>
                <Link href="/pricing">View All Plans</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
