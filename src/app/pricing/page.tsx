'use client';

import React from 'react';
import Link from 'next/link';
import { CheckIcon, StarIcon, ShieldCheckIcon, SparklesIcon, CpuChipIcon } from '@heroicons/react/24/outline';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { PublicHeader } from '@/components/layout/public-header';

export default function PricingPage() {
  const plans = [
    {
      name: 'Kriyzen Free',
      price: '$0',
      period: 'forever',
      description: 'Perfect for getting started with productivity',
      features: [
        'Unlimited tasks, habits, and goals',
        'Basic mood tracking',
        'Streak visualizations',
        'Manual CRUD operations',
        'Basic insights dashboard',
        'Mobile app access'
      ],
      cta: 'Start for Free',
      ctaLink: '/register',
      popular: false,
      color: 'gray'
    },
    {
      name: 'Kriyzen Plus',
      price: '$9.99',
      period: 'per month',
      description: 'AI-powered productivity for serious achievers',
      features: [
        'Everything in Free',
        'Kaori AI chat (50 messages/month)',
        'Advanced mood analytics',
        'Smart task prioritization',
        'Habit streak insights',
        'Email support',
        'Priority feature requests'
      ],
      cta: 'Choose Plus',
      ctaLink: '/register?plan=plus',
      popular: true,
      color: 'emerald'
    },
    {
      name: 'Kriyzen Premium',
      price: '$19.99',
      period: 'per month',
      description: 'Complete AI coaching experience',
      features: [
        'Everything in Plus',
        'Unlimited AI conversations',
        'Full RAG-powered Kaori',
        'Context-aware memory system',
        'Advanced behavioral insights',
        'Voice agent access (coming soon)',
        'Priority support',
        'Custom integrations'
      ],
      cta: 'Go Premium',
      ctaLink: '/register?plan=premium',
      popular: false,
      color: 'blue'
    },
    {
      name: 'Kriyzen Ultimate',
      price: '$49.99',
      period: 'per month',
      description: 'The ultimate personalized AI coach',
      features: [
        'Everything in Premium',
        'Reinforcement learning engine',
        'On-device privacy mode',
        'Custom AI model training',
        'White-label options',
        'Dedicated account manager',
        'Custom development',
        'SLA guarantee'
      ],
      cta: 'Contact Sales',
      ctaLink: '/contact',
      popular: false,
      color: 'purple'
    }
  ];

  const testimonials = [
    {
      name: 'Sarah Chen',
      role: 'Product Manager',
      company: 'TechCorp',
      content: 'Kaori has transformed how I manage my daily tasks. The mood-aware planning is a game-changer.',
      rating: 5,
      avatar: 'SC'
    },
    {
      name: 'Marcus Rodriguez',
      role: 'Freelance Designer',
      company: 'Creative Studio',
      content: 'The AI coaching feels like having a personal productivity expert. Worth every penny.',
      rating: 5,
      avatar: 'MR'
    },
    {
      name: 'Emily Watson',
      role: 'Startup Founder',
      company: 'InnovateLab',
      content: 'Finally, an AI that actually understands my work patterns and adapts accordingly.',
      rating: 5,
      avatar: 'EW'
    }
  ];

  const faqs = [
    {
      question: 'Is there a free trial for paid plans?',
      answer: 'Yes! All paid plans come with a 14-day free trial. No credit card required to start.'
    },
    {
      question: 'Can I cancel my subscription at any time?',
      answer: 'Absolutely. You can cancel your subscription anytime from your account settings. No questions asked.'
    },
    {
      question: 'What payment methods do you accept?',
      answer: 'We accept all major credit cards (Visa, MasterCard, American Express) and PayPal.'
    },
    {
      question: 'How does the AI conversation limit work?',
      answer: 'Free users get 50 AI conversations per month. Paid plans include unlimited conversations with Kaori.'
    },
    {
      question: 'Is my data secure and private?',
      answer: 'Yes. We use enterprise-grade encryption and never share your personal data. Your privacy is our priority.'
    },
    {
      question: 'Can I upgrade or downgrade my plan?',
      answer: 'You can upgrade anytime for immediate access to new features. Downgrades take effect at your next billing cycle.'
    }
  ];

  const getPlanCardClasses = (plan: any) => {
    const baseClasses = 'relative transition-all duration-300 ease-in-out hover:shadow-xl';
    const popularClasses = plan.popular 
      ? 'ring-2 ring-emerald-500 shadow-lg transform scale-105' 
      : 'hover:shadow-lg hover:-translate-y-1';
    
    return `${baseClasses} ${popularClasses}`;
  };

  const getPlanButtonClasses = (plan: any) => {
    // All buttons use emerald green for consistency - no color change on hover
    return 'w-full !bg-emerald-600 hover:!bg-emerald-600 text-white py-3 rounded-xl font-semibold text-lg shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-300 ease-in-out';
  };

  return (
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
                A plan for every{' '}
                <span className="text-gradient">ambition</span>
              </h1>
              <p className="mt-6 text-lg leading-8 text-gray-600 dark:text-gray-300">
                Productivity that adapts to your mood, not the other way around. 
                Choose the perfect plan for your journey to peak performance.
              </p>
            </div>
          </div>
        </div>

        {/* Pricing Grid */}
        <div className="bg-white dark:bg-gray-900 py-24 sm:py-32">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {plans.map((plan, index) => (
              <Card key={index} className={`${getPlanCardClasses(plan)} flex flex-col h-full`}>
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <Badge className="bg-emerald-600 text-white px-4 py-1 text-sm font-semibold">
                      Most Popular
                    </Badge>
                  </div>
                )}
                
                <CardHeader className="text-center pb-4">
                  <CardTitle className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                    {plan.name}
                  </CardTitle>
                  <div className="mb-2">
                    <span className="text-4xl font-bold text-gray-900 dark:text-white">
                      {plan.price}
                    </span>
                    <span className="text-gray-600 dark:text-gray-400 ml-1">
                      {plan.period}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {plan.description}
                  </p>
                </CardHeader>

                <CardContent className="space-y-4">
                  {plan.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-start space-x-3">
                      <CheckIcon className="h-5 w-5 text-emerald-600 dark:text-emerald-400 flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-gray-700 dark:text-gray-300">
                        {feature}
                      </span>
                    </div>
                  ))}
                </CardContent>

                <CardFooter className="pt-6 mt-auto">
                  <Link href={plan.ctaLink} className="w-full">
                    <Button className={getPlanButtonClasses(plan)}>
                      {plan.cta}
                    </Button>
                  </Link>
                </CardFooter>
              </Card>
            ))}
            </div>
          </div>
        </div>

        {/* Social Proof Section */}
        <div className="bg-white dark:bg-gray-900 py-24 sm:py-32">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              Trusted by productivity enthusiasts worldwide
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400">
              Join thousands of users who've transformed their productivity with Kaori
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="bg-gray-50 dark:bg-gray-700 border-0">
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    <div className="flex space-x-1 mr-4">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <StarIcon key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                      ))}
                    </div>
                  </div>
                  <p className="text-gray-700 dark:text-gray-300 mb-4 italic">
                    "{testimonial.content}"
                  </p>
                  <div className="flex items-center">
                    <div className="w-10 h-10 bg-emerald-600 rounded-full flex items-center justify-center text-white font-semibold text-sm mr-3">
                      {testimonial.avatar}
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900 dark:text-white">
                        {testimonial.name}
                      </p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        {testimonial.role} at {testimonial.company}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>

        {/* FAQ Section */}
        <div className="bg-white dark:bg-gray-900 py-24 sm:py-32">
          <div className="mx-auto max-w-4xl px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400">
              Everything you need to know about Kriyzen plans
            </p>
          </div>

          <div className="space-y-6">
            {faqs.map((faq, index) => (
              <Card key={index} className="bg-white dark:bg-gray-800">
                <CardContent className="p-6">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                    {faq.question}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                    {faq.answer}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Help Center Link */}
          <div className="text-center mt-12">
            <div className="bg-emerald-50 dark:bg-emerald-900/20 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                Have more questions?
              </h3>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                Visit our comprehensive Help Center for detailed guides, troubleshooting tips, and feature explanations.
              </p>
              <Button className="!bg-emerald-600 hover:!bg-emerald-600" asChild>
                <a href="/help">
                  Visit our full Help Center
                </a>
              </Button>
            </div>
          </div>

        </div>
      </div>

        {/* Final CTA Section */}
        <div className="relative isolate overflow-hidden bg-gray-900 px-6 py-24 text-center shadow-2xl sm:rounded-3xl sm:px-16">
          <h2 className="mx-auto max-w-2xl text-3xl font-bold tracking-tight text-white sm:text-4xl">Still have questions?</h2>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-gray-300">Our support team is here to help you choose the perfect plan for your needs.</p>
          <div className="mt-10 flex items-center justify-center">
            <Button className="!bg-emerald-600 hover:!bg-emerald-600 text-white px-8 py-3 text-sm font-semibold shadow-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600" asChild>
              <a href="/contact">
                Contact Support
              </a>
            </Button>
          </div>
          
          <svg viewBox="0 0 1024 1024" className="absolute left-1/2 top-1/2 -z-10 h-[64rem] w-[64rem] -translate-x-1/2 [mask-image:radial-gradient(closest-side,white,transparent)]" aria-hidden="true">
            <circle cx="512" cy="512" r="512" fill="url(#8d958450-c69f-4251-94bc-4e091a323369)" fillOpacity="0.7" />
            <defs><radialGradient id="8d958450-c69f-4251-94bc-4e091a323369"><stop stopColor="#059669" /><stop offset="1" stopColor="#34d399" /></radialGradient></defs>
          </svg>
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
  );
}
